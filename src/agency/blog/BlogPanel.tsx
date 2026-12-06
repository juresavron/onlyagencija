import { useEffect, useRef, useState } from "react";
import { Field } from "@/components/admin/form-primitives";
import { adminJson, isAborted } from "../admin/client";
import { agencyMarkets } from "../markets";
import { loadAgencyEditorial } from "../editorial";
import { agencyEditorialHref } from "../editorial/paths";
import { globalEditorialHref } from "../editorial/global-paths";
import type { AgencyEditorial } from "../editorial/types";
import {
  BLOG_MARKETS,
  SOURCE_GUIDE_COUNT,
  blogMarketSchema,
  emptyBlogDocument,
  publishProblem,
  type BlogAdminPost,
  type BlogDocument,
  type BlogList,
  type BlogMarket,
} from "./contracts";
import { BlogArticleBody } from "./BlogPages";
import { blogCanonical } from "./paths";
import "./blog-admin.css";

const marketLabel = (market: string) =>
  market === "global"
    ? "International · English"
    : (agencyMarkets.find((item) => item.id === market)?.label ?? market);
const payload = (body: unknown) => ({
  headers: { "content-type": "application/json" },
  body: JSON.stringify(body),
});
export default function BlogPanel({
  market,
  onAccessProblem,
  onDirtyChange,
}: {
  market?: string;
  onAccessProblem?: (error: unknown) => boolean;
  onDirtyChange?: (dirty: boolean) => void;
}) {
  const [list, setList] = useState<BlogList | null>(null);
  const [page, setPage] = useState(1);
  const [refresh, setRefresh] = useState(0);
  const [post, setPost] = useState<BlogAdminPost | null>(null);
  const [document, setDocument] = useState<BlogDocument | null>(null);
  const [pending, setPending] = useState(false);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [catalog, setCatalog] = useState<AgencyEditorial | null>(null);
  const [sourceMarket, setSourceMarket] = useState<BlogMarket>("global");
  const [source, setSource] = useState<AgencyEditorial | null>(null);
  const [sourceError, setSourceError] = useState(false);
  const action = useRef<AbortController | null>(null);
  const lock = useRef(false);
  const selection = blogMarketSchema.safeParse(market);
  const filter = selection.success ? selection.data : undefined;
  const editingMarket = document?.market;
  const dirty =
    document !== null &&
    JSON.stringify(document) !==
      JSON.stringify(post?.draft ?? emptyBlogDocument(document.market));
  useEffect(() => {
    onDirtyChange?.(dirty || pending);
  }, [dirty, pending, onDirtyChange]);
  useEffect(
    () => () => {
      onDirtyChange?.(false);
    },
    [onDirtyChange],
  );
  useEffect(() => {
    setPage(1);
  }, [market]);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    const query = new URLSearchParams({
      page: String(page),
      ...(filter ? { market: filter } : {}),
    });
    adminJson<BlogList>(`/content?${query}`, { signal: controller.signal })
      .then(setList)
      .catch((failure) => {
        if (!isAborted(failure) && !onAccessProblem?.(failure))
          setError(
            failure instanceof Error
              ? failure.message
              : "Could not load articles.",
          );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [filter, page, refresh, onAccessProblem]);
  useEffect(() => {
    let active = true;
    setCatalog(null);
    if (editingMarket)
      loadAgencyEditorial(
        editingMarket === "global" ? "united-kingdom" : editingMarket,
      )
        .then((value) => {
          if (active) setCatalog(value);
        })
        .catch(() => {
          if (active) setError("Could not load related guides.");
        });
    return () => {
      active = false;
    };
  }, [editingMarket]);
  useEffect(() => {
    let active = true;
    setSource(null);
    setSourceError(false);
    loadAgencyEditorial(
      sourceMarket === "global" ? "united-kingdom" : sourceMarket,
    )
      .then((value) => {
        if (active) setSource(value);
      })
      .catch(() => {
        if (active) setSourceError(true);
      });
    return () => {
      active = false;
    };
  }, [sourceMarket]);
  useEffect(() => {
    const beforeUnload = (event: BeforeUnloadEvent) => {
      if (dirty || pending) {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", beforeUnload);
    return () => window.removeEventListener("beforeunload", beforeUnload);
  }, [dirty, pending]);
  useEffect(() => () => action.current?.abort(), []);
  const discard = () =>
    !dirty || window.confirm("Discard your unsaved article changes?");
  function show(next: BlogAdminPost | null, draft?: BlogDocument) {
    setPost(next);
    setDocument(draft ?? next?.draft ?? null);
    setPreview(false);
    setError("");
    setNotice("");
  }
  function create() {
    if (discard()) show(null, emptyBlogDocument(filter ?? "global"));
  }
  async function open(id: string) {
    if (!discard() || lock.current) return;
    lock.current = true;
    setPending(true);
    setError("");
    const controller = new AbortController();
    action.current = controller;
    try {
      const result = await adminJson<{ post: BlogAdminPost }>(
        `/content/${id}`,
        { signal: controller.signal },
      );
      show(result.post);
    } catch (failure) {
      if (!isAborted(failure) && !onAccessProblem?.(failure))
        setError(
          failure instanceof Error
            ? failure.message
            : "Could not open this article.",
        );
    } finally {
      lock.current = false;
      if (!controller.signal.aborted) setPending(false);
    }
  }
  async function save(kind: "save" | "publish" | "unpublish") {
    if (!document || lock.current) return;
    if (kind !== "save" && (!post || dirty)) {
      setError("Save your changes before publishing or unpublishing.");
      return;
    }
    if (kind === "publish") {
      const problem = publishProblem(document);
      if (problem) {
        setError(problem);
        return;
      }
    }
    if (
      kind === "unpublish" &&
      !window.confirm(
        "Remove this article from the public websites? The private draft will remain.",
      )
    )
      return;
    lock.current = true;
    setPending(true);
    setError("");
    setNotice("");
    const controller = new AbortController();
    action.current = controller;
    const path = post
      ? `/content/${post.id}${kind === "save" ? "" : "/" + kind}`
      : "/content";
    const body =
      kind === "save"
        ? { ...(post ? { expectedRevision: post.revision } : {}), document }
        : { expectedRevision: post!.revision };
    try {
      const result = await adminJson<{ post: BlogAdminPost }>(path, {
        method: kind === "save" && post ? "PUT" : "POST",
        ...payload(body),
        signal: controller.signal,
      });
      setPost(result.post);
      setDocument(result.post.draft);
      setRefresh((value) => value + 1);
      setNotice(
        kind === "publish"
          ? "Article published. Its public page and sitemap now use this saved version."
          : kind === "unpublish"
            ? "Article unpublished. The draft stays private."
            : "Draft saved. The live article has not changed.",
      );
    } catch (failure) {
      if (!isAborted(failure) && !onAccessProblem?.(failure))
        setError(
          failure instanceof Error
            ? failure.message
            : "The article could not be saved.",
        );
    } finally {
      lock.current = false;
      if (!controller.signal.aborted) setPending(false);
    }
  }
  const update = (patch: Partial<BlogDocument>) =>
    setDocument((current) => (current ? { ...current, ...patch } : current));
  function sectionChange(
    index: number,
    patch: Partial<BlogDocument["sections"][number]>,
  ) {
    if (document)
      update({
        sections: document.sections.map((section, at) =>
          at === index ? { ...section, ...patch } : section,
        ),
      });
  }
  const toggle = (
    kind: "relatedGuides" | "relatedServices",
    id: string,
    checked: boolean,
  ) => {
    if (document)
      update({
        [kind]: checked
          ? [...document[kind], id]
          : document[kind].filter((value) => value !== id),
      } as Partial<BlogDocument>);
  };
  return (
    <div className="agency-blog-admin">
      <header className="agency-blog-admin-top">
        <div>
          <h1 className="h2">Blog</h1>
          <p className="copy">
            Write useful articles, review the private draft, then publish the
            version readers should see.
          </p>
        </div>
        <button className="btn btn-primary" onClick={create} disabled={pending}>
          New article
        </button>
      </header>
      {error && (
        <div className="card-base agency-blog-admin-message" role="alert">
          <p>{error}</p>
          <button
            className="btn btn-secondary"
            onClick={() =>
              document && post
                ? open(post.id)
                : setRefresh((value) => value + 1)
            }
            disabled={pending}
          >
            Reload saved version
          </button>
          <p className="caption">
            Unsaved text stays here until you choose to discard it.
          </p>
        </div>
      )}
      {notice && (
        <p className="agency-blog-admin-message" role="status">
          {notice}
        </p>
      )}
      {document ? (
        <section
          className="card-base agency-blog-editor"
          aria-label="Article editor"
        >
          <header className="agency-blog-editor-actions">
            <button
              className="btn btn-secondary"
              disabled={pending}
              onClick={() => {
                if (discard()) show(null);
              }}
            >
              Back to articles
            </button>
            <span className="caption">
              {post?.published ? "Published" : "Private draft"}
              {dirty ? " · Unsaved changes" : ""}
            </span>
          </header>
          <div
            className="agency-blog-editor-actions"
            role="group"
            aria-label="Article view"
          >
            <button
              type="button"
              className="btn btn-secondary"
              aria-pressed={!preview}
              onClick={() => setPreview(false)}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              aria-pressed={preview}
              onClick={() => setPreview(true)}
            >
              Private preview
            </button>
          </div>
          {preview ? (
            <article
              className="agency-blog-draft-preview"
              aria-label="Private draft preview"
            >
              <p className="caption">Private preview · not a public URL</p>
              <h2 className="h2">{document.title || "Untitled article"}</h2>
              <p className="lead">{document.excerpt}</p>
              <BlogArticleBody document={document} preview />
            </article>
          ) : (
            <fieldset disabled={pending}>
              <div className="agency-blog-editor-grid">
                <Field label="Market">
                  <select
                    className="select"
                    value={document.market}
                    disabled={!!post}
                    onChange={(event) =>
                      update({ market: event.target.value as BlogMarket })
                    }
                  >
                    {BLOG_MARKETS.map((value) => (
                      <option value={value} key={value}>
                        {marketLabel(value)}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field
                  label="URL slug"
                  hint="Lowercase words separated by hyphens. The market and URL are fixed after the first save."
                >
                  <input
                    className="input"
                    value={document.slug}
                    maxLength={100}
                    disabled={!!post}
                    onChange={(event) => update({ slug: event.target.value })}
                  />
                </Field>
              </div>
              <Field label="Article title">
                <input
                  className="input"
                  value={document.title}
                  maxLength={160}
                  onChange={(event) => update({ title: event.target.value })}
                />
              </Field>
              <Field
                label="Search description"
                hint={`${document.description.length}/320 characters. Write a useful description of the article.`}
              >
                <textarea
                  className="input"
                  rows={3}
                  value={document.description}
                  maxLength={320}
                  onChange={(event) =>
                    update({ description: event.target.value })
                  }
                />
              </Field>
              <Field label="Introduction">
                <textarea
                  className="input"
                  rows={4}
                  value={document.excerpt}
                  maxLength={2000}
                  onChange={(event) => update({ excerpt: event.target.value })}
                />
              </Field>
              <Field
                label="Translation group (optional)"
                hint="Use the same short key only for genuine translations of the same article. This connects published country equivalents."
              >
                <input
                  className="input"
                  value={document.translationKey ?? ""}
                  maxLength={80}
                  onChange={(event) =>
                    update({ translationKey: event.target.value || null })
                  }
                />
              </Field>
              {document.sections.map((section, index) => (
                <section className="agency-blog-section-editor" key={index}>
                  <header>
                    <h2 className="h3">Section {index + 1}</h2>
                    <button
                      className="btn btn-ghost"
                      type="button"
                      onClick={() =>
                        update({
                          sections: document.sections.filter(
                            (_, at) => at !== index,
                          ),
                        })
                      }
                    >
                      Remove section
                    </button>
                  </header>
                  <Field label="Section heading">
                    <input
                      className="input"
                      value={section.heading}
                      maxLength={180}
                      onChange={(event) =>
                        sectionChange(index, { heading: event.target.value })
                      }
                    />
                  </Field>
                  {section.paragraphs.map((paragraph, at) => (
                    <div key={at}>
                      <Field label={`Paragraph ${at + 1}`}>
                        <textarea
                          className="input"
                          rows={5}
                          value={paragraph}
                          maxLength={5000}
                          onChange={(event) =>
                            sectionChange(index, {
                              paragraphs: section.paragraphs.map(
                                (value, position) =>
                                  position === at ? event.target.value : value,
                              ),
                            })
                          }
                        />
                      </Field>
                      <button
                        className="btn btn-ghost"
                        type="button"
                        onClick={() =>
                          sectionChange(index, {
                            paragraphs: section.paragraphs.filter(
                              (_, position) => position !== at,
                            ),
                          })
                        }
                      >
                        Remove paragraph
                      </button>
                    </div>
                  ))}
                  <button
                    className="btn btn-secondary"
                    type="button"
                    disabled={section.paragraphs.length >= 12}
                    onClick={() =>
                      sectionChange(index, {
                        paragraphs: [...section.paragraphs, ""],
                      })
                    }
                  >
                    Add paragraph
                  </button>
                  <Field
                    label="Bullet points (optional)"
                    hint="One point per line; plain text only."
                  >
                    <textarea
                      className="input"
                      rows={3}
                      value={(section.bullets ?? []).join("\n")}
                      onChange={(event) =>
                        sectionChange(index, {
                          bullets: event.target.value.split("\n"),
                        })
                      }
                    />
                  </Field>
                </section>
              ))}
              <button
                className="btn btn-secondary"
                type="button"
                disabled={document.sections.length >= 12}
                onClick={() =>
                  update({
                    sections: [
                      ...document.sections,
                      { heading: "", paragraphs: [""] },
                    ],
                  })
                }
              >
                Add section
              </button>
              {catalog && (
                <div className="agency-blog-editor-grid">
                  <fieldset>
                    <legend className="field-label">Related guides</legend>
                    {catalog.guides.map((guide) => (
                      <label className="agency-blog-check" key={guide.id}>
                        <input
                          type="checkbox"
                          checked={document.relatedGuides.includes(guide.id)}
                          onChange={(event) =>
                            toggle(
                              "relatedGuides",
                              guide.id,
                              event.target.checked,
                            )
                          }
                        />
                        {guide.title}
                      </label>
                    ))}
                  </fieldset>
                  <fieldset>
                    <legend className="field-label">Related services</legend>
                    {catalog.servicePages.map((service) => (
                      <label className="agency-blog-check" key={service.id}>
                        <input
                          type="checkbox"
                          checked={document.relatedServices.includes(
                            service.id,
                          )}
                          onChange={(event) =>
                            toggle(
                              "relatedServices",
                              service.id,
                              event.target.checked,
                            )
                          }
                        />
                        {service.title}
                      </label>
                    ))}
                  </fieldset>
                </div>
              )}
            </fieldset>
          )}
          <footer className="agency-blog-editor-actions">
            <button
              className="btn btn-primary"
              disabled={pending}
              onClick={() => save("save")}
            >
              {pending ? "Saving…" : "Save draft"}
            </button>
            <button
              className="btn btn-secondary"
              disabled={pending || dirty || !post}
              onClick={() => save("publish")}
            >
              Publish saved article
            </button>
            {post?.published && (
              <>
                <button
                  className="btn btn-secondary"
                  disabled={pending || dirty}
                  onClick={() => save("unpublish")}
                >
                  Unpublish
                </button>
                <a
                  className="btn btn-ghost"
                  href={blogCanonical(post.market, post.slug)}
                  target="_blank"
                  rel="noreferrer"
                >
                  View live article
                </a>
              </>
            )}
          </footer>
          <p className="caption">
            Publication requires at least two developed sections and 250 words.
            Save a draft at any point. Keep fees, outcomes and personal claims
            factual.
          </p>
        </section>
      ) : (
        <section aria-label="Articles">
          {loading ? (
            <p role="status">Loading articles…</p>
          ) : (
            list && (
              <>
                <div className="agency-blog-admin-list">
                  {list.items.length ? (
                    list.items.map((item) => (
                      <button
                        className="card-base agency-blog-admin-row"
                        key={item.id}
                        onClick={() => open(item.id)}
                        disabled={pending}
                      >
                        <span>
                          <strong>{item.title || "Untitled article"}</strong>
                          <span className="caption">
                            {marketLabel(item.market)} · /insights/{item.slug}
                          </span>
                        </span>
                        <span className="caption">
                          {item.isPublished
                            ? item.hasUnpublishedChanges
                              ? "Published · draft changes"
                              : "Published"
                            : "Private draft"}
                        </span>
                      </button>
                    ))
                  ) : (
                    <p className="copy">
                      No articles in this selection. Create a draft to start.
                    </p>
                  )}
                </div>
                <nav
                  className="agency-blog-editor-actions"
                  aria-label="Article pages"
                >
                  <button
                    className="btn btn-secondary"
                    disabled={page === 1 || pending}
                    onClick={() => setPage((value) => value - 1)}
                  >
                    Previous
                  </button>
                  <span>Page {page}</span>
                  <button
                    className="btn btn-secondary"
                    disabled={!list.hasMore || pending}
                    onClick={() => setPage((value) => value + 1)}
                  >
                    Next
                  </button>
                </nav>
              </>
            )
          )}
        </section>
      )}
      <details className="card-base agency-blog-source-library">
        <summary>
          Existing guide library · {SOURCE_GUIDE_COUNT} native guides and the
          shared English collection
        </summary>
        <p className="copy">
          These established guides keep their current URLs and are maintained in
          the site source. New CMS articles link to them; editing a new article
          does not rewrite a guide.
        </p>
        <Field label="Guide market">
          <select
            className="select"
            value={sourceMarket}
            onChange={(event) =>
              setSourceMarket(event.target.value as BlogMarket)
            }
          >
            {BLOG_MARKETS.map((value) => (
              <option value={value} key={value}>
                {marketLabel(value)}
              </option>
            ))}
          </select>
        </Field>
        {sourceError ? (
          <p role="alert">Could not load this guide collection.</p>
        ) : source ? (
          <ul>
            {source.guides.map((guide) => (
              <li key={guide.id}>
                <a
                  href={
                    sourceMarket === "global"
                      ? globalEditorialHref("article", guide.id)
                      : agencyEditorialHref(
                          sourceMarket,
                          "article",
                          guide.id,
                          false,
                        )
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  {guide.title}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p role="status">Loading guide library…</p>
        )}
      </details>
    </div>
  );
}
