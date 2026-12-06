import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Inbox,
  Loader2,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
} from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Field } from "@/components/admin/form-primitives";
import { agencyMarkets, getMarket } from "../markets";
import { PUBLIC_APPLICATIONS_OPEN } from "../application-release";
import {
  APPLICATION_STATUSES,
  type AdminApplicationDetail,
  type AdminApplicationList,
  type AgencyAdminUser,
} from "./contracts";
import {
  activateAdmin,
  AdminApiError,
  getAdminApplication,
  getAdminApplications,
  getAdminSession,
  isAborted,
  signInAdmin,
  signOutAdmin,
} from "./client";
import {
  adminDate,
  adminIntakeCopy,
  adminViewHref,
  parseActivationLink,
  readAdminView,
  STATUS_LABELS,
  type AdminView,
} from "./view";
import CredentialForm from "./CredentialForm";
import ApplicationDetail, { StatusBadge } from "./AdminApplicationDetail";
import "../onlyworld.css";
import "./admin.css";

type AuthState =
  | "checking"
  | "signed-out"
  | "signed-in"
  | "activate"
  | "invalid-invite"
  | "forbidden"
  | "error"
  | "signing-out"
  | "logout-error";
function Loading({ children }: { children: ReactNode }) {
  return (
    <p className="agency-admin-loading" role="status">
      <Loader2 className="agency-admin-spin" size={20} aria-hidden />
      {children}
    </p>
  );
}
function Problem({
  title,
  children,
  onRetry,
}: {
  title: string;
  children?: ReactNode;
  onRetry?: () => void;
}) {
  return (
    <section
      className="card-base agency-admin-section agency-admin-problem"
      role="alert"
    >
      <h2 className="h3">{title}</h2>
      {children && <div className="copy">{children}</div>}
      {onRetry && (
        <button className="btn btn-secondary" type="button" onClick={onRetry}>
          <RefreshCw size={16} aria-hidden />
          Try again
        </button>
      )}
    </section>
  );
}

export default function AgencyAdminPage() {
  const [auth, setAuth] = useState<AuthState>("checking");
  const [user, setUser] = useState<AgencyAdminUser | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [check, setCheck] = useState(0);
  const initialized = useRef(false);
  const activationEntry = useRef(false);
  const invite = useRef<string | null>(null);
  const authRequest = useRef<AbortController | null>(null);
  const accessProblem = useCallback((failure: unknown) => {
    if (
      !(failure instanceof AdminApiError) ||
      ![401, 403].includes(failure.status)
    )
      return false;
    setUser(null);
    setError("");
    invite.current = null;
    setNotice(
      failure.status === 401
        ? "Your session expired. Sign in again to continue."
        : "",
    );
    setAuth(failure.status === 401 ? "signed-out" : "forbidden");
    return true;
  }, []);
  useEffect(() => {
    // Scrub invitation credentials before any session request or private view.
    if (!initialized.current) {
      initialized.current = true;
      const link = parseActivationLink(window.location.href);
      window.history.replaceState(window.history.state, "", link.cleanHref);
      if (link.kind !== "none") {
        activationEntry.current = true;
        invite.current = link.tokenHash;
        setAuth(link.kind === "invite" ? "activate" : "invalid-invite");
        return;
      }
    } else if (activationEntry.current) return;
    const controller = new AbortController();
    authRequest.current = controller;
    setAuth("checking");
    setError("");
    getAdminSession(controller.signal)
      .then(({ user: account }) => {
        if (!controller.signal.aborted) {
          setUser(account);
          setAuth("signed-in");
        }
      })
      .catch((failure) => {
        if (controller.signal.aborted || isAborted(failure)) return;
        if (failure instanceof AdminApiError && failure.status === 401)
          setAuth("signed-out");
        else if (failure instanceof AdminApiError && failure.status === 403)
          setAuth("forbidden");
        else {
          setError(
            failure instanceof Error
              ? failure.message
              : "Could not check your session.",
          );
          setAuth("error");
        }
      });
    return () => controller.abort();
  }, [check]);
  useEffect(
    () => () => {
      authRequest.current?.abort();
    },
    [],
  );
  useEffect(() => {
    if (auth !== "signed-in") return;
    let controller: AbortController | null = null;
    let lastCheck = 0;
    const recheck = () => {
      if (
        document.visibilityState === "hidden" ||
        controller ||
        Date.now() - lastCheck < 500
      )
        return;
      lastCheck = Date.now();
      const current = new AbortController();
      controller = current;
      getAdminSession(current.signal)
        .then(({ user: account }) => {
          if (!current.signal.aborted) setUser(account);
        })
        .catch((failure) => {
          if (!current.signal.aborted && !isAborted(failure))
            accessProblem(failure);
        })
        .finally(() => {
          if (controller === current) controller = null;
        });
    };
    window.addEventListener("focus", recheck);
    document.addEventListener("visibilitychange", recheck);
    return () => {
      controller?.abort();
      window.removeEventListener("focus", recheck);
      document.removeEventListener("visibilitychange", recheck);
    };
  }, [auth, accessProblem]);
  async function credentials(email: string, password: string) {
    if (pending) return;
    const controller = new AbortController();
    authRequest.current = controller;
    setPending(true);
    setError("");
    try {
      const result =
        auth === "activate" && invite.current
          ? await activateAdmin(invite.current, password, controller.signal)
          : await signInAdmin(email, password, controller.signal);
      if (controller.signal.aborted) return;
      invite.current = null;
      setUser(result.user);
      setNotice("");
      setAuth("signed-in");
    } catch (failure) {
      if (controller.signal.aborted || isAborted(failure)) return;
      if (
        failure instanceof AdminApiError &&
        failure.code === "invalid_invite"
      ) {
        invite.current = null;
        setAuth("invalid-invite");
      } else if (failure instanceof AdminApiError && failure.status === 403) {
        invite.current = null;
        setAuth("forbidden");
      } else
        setError(
          failure instanceof Error
            ? failure.message
            : "Could not sign in. Please try again.",
        );
    } finally {
      if (!controller.signal.aborted) setPending(false);
    }
  }
  async function logout() {
    authRequest.current?.abort();
    invite.current = null;
    setUser(null);
    setError("");
    setNotice("");
    setAuth("signing-out");
    try {
      await signOutAdmin();
      setAuth("signed-out");
      setNotice("You have signed out.");
    } catch (failure) {
      setError(
        failure instanceof Error
          ? failure.message
          : "Could not confirm sign-out.",
      );
      setAuth("logout-error");
    }
  }
  const authContent =
    auth === "checking" ? (
      <Loading>Checking your session…</Loading>
    ) : auth === "signing-out" ? (
      <Loading>Signing out…</Loading>
    ) : auth === "signed-out" || auth === "activate" ? (
      <CredentialForm
        key={auth}
        mode={auth === "activate" ? "activate" : "sign-in"}
        pending={pending}
        error={error}
        notice={notice}
        onSubmit={credentials}
        onCancel={
          auth === "activate"
            ? () => {
                invite.current = null;
                setError("");
                setAuth("signed-out");
              }
            : undefined
        }
      />
    ) : auth === "invalid-invite" ? (
      <Problem title="This activation link cannot be used">
        <>
          Request a new activation link from the person setting up the agency
          workspace. Invitation links must contain their verification code after
          the # in the address, and can expire or be used only once.
        </>
        <button
          className="btn btn-secondary"
          type="button"
          onClick={() => {
            setError("");
            setAuth("signed-out");
          }}
        >
          Use an existing account
        </button>
      </Problem>
    ) : auth === "forbidden" ? (
      <Problem title="This account has no agency admin access">
        Sign in with an authorised agency account. If this account should have
        access, ask the person managing the workspace to check its permissions.
        <button className="btn btn-secondary" type="button" onClick={logout}>
          Sign out
        </button>
      </Problem>
    ) : auth === "logout-error" ? (
      <Problem title="Sign-out could not be confirmed" onRetry={logout}>
        The workspace has been cleared from this screen. {error} Please retry to
        end the session.
      </Problem>
    ) : (
      <Problem
        title="Could not check your session"
        onRetry={() => setCheck((value) => value + 1)}
      >
        {error}
      </Problem>
    );
  return (
    <div className="onlyworld-agency agency-admin">
      <a className="agency-admin-skip" href="#agency-admin-main">
        Skip to workspace
      </a>
      {auth === "signed-in" && user ? (
        <Workspace
          key={user.id}
          user={user}
          onLogout={logout}
          onAccessProblem={accessProblem}
        />
      ) : (
        <main id="agency-admin-main" className="agency-admin-auth">
          <a className="agency-admin-brand" href="/">
            Onlytop Agency<span>Private workspace</span>
          </a>
          {authContent}
        </main>
      )}
    </div>
  );
}

function Workspace({
  user,
  onLogout,
  onAccessProblem,
}: {
  user: AgencyAdminUser;
  onLogout(): void;
  onAccessProblem(error: unknown): boolean;
}) {
  const [view, setView] = useState<AdminView>(() =>
    readAdminView(window.location.search),
  );
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [list, setList] = useState<AdminApplicationList | null>(null);
  const [detail, setDetail] = useState<AdminApplicationDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(
    () => window.matchMedia("(min-width: 768px)").matches,
  );
  const heading = useRef<HTMLDivElement>(null);
  const focusedApplication = useRef<string | undefined>(undefined);
  const intake = adminIntakeCopy(PUBLIC_APPLICATIONS_OPEN);
  const move = useCallback((next: AdminView, replace = false) => {
    window.history[replace ? "replaceState" : "pushState"](
      window.history.state,
      "",
      adminViewHref(next),
    );
    setView(next);
  }, []);
  useEffect(() => {
    const pop = () => setView(readAdminView(window.location.search));
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, []);
  useEffect(() => {
    if (!view.application) {
      focusedApplication.current = undefined;
      heading.current?.focus();
    } else if (
      detail?.id === view.application &&
      focusedApplication.current !== detail.id
    ) {
      focusedApplication.current = detail.id;
      heading.current?.focus();
    }
  }, [view.application, detail?.id]);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    setNotFound(false);
    setDetail(null);
    setList(null);
    const task = view.application
      ? getAdminApplication(view.application, controller.signal).then(
          (value) => {
            if (!controller.signal.aborted) setDetail(value);
          },
        )
      : getAdminApplications({ ...view, q: query }, controller.signal).then(
          (value) => {
            if (controller.signal.aborted) return;
            const last = Math.max(1, Math.ceil(value.total / value.pageSize));
            if (view.page > last) {
              move({ ...view, page: last }, true);
              return;
            }
            setList(value);
          },
        );
    task
      .catch((failure) => {
        if (
          controller.signal.aborted ||
          isAborted(failure) ||
          onAccessProblem(failure)
        )
          return;
        setNotFound(failure instanceof AdminApiError && failure.status === 404);
        setError(
          failure instanceof Error
            ? failure.message
            : "Could not load applications.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [view, query, refresh, move, onAccessProblem]);
  function submitSearch(event: FormEvent) {
    event.preventDefault();
    setQuery(search.trim());
    move({ ...view, page: 1, application: undefined });
  }
  const filtered = !!(view.status || view.market || query);
  const pageCount = list
    ? Math.max(1, Math.ceil(list.total / list.pageSize))
    : 1;
  function open(id: string) {
    move({ ...view, application: id });
  }
  const back = () => move({ ...view, application: undefined });
  const retry = () => setRefresh((value) => value + 1);
  return (
    <div className="agency-admin-layout">
      <aside className="agency-admin-sidebar">
        <a className="agency-admin-brand" href="/agency-admin">
          Onlytop Agency<span>Private workspace</span>
        </a>
        <nav aria-label="Admin navigation">
          <a
            href={adminViewHref({ ...view, application: undefined })}
            className="agency-admin-nav-active"
            aria-current="page"
            onClick={(event) => {
              event.preventDefault();
              back();
            }}
          >
            <Inbox size={18} aria-hidden />
            Applications
          </a>
        </nav>
        <div className="agency-admin-account">
          <ShieldCheck size={18} aria-hidden />
          <p className="caption">Authorised agency workspace</p>
          <p className="caption agency-admin-account-email">
            {user.email || "Agency account"}
          </p>
          <button
            className="btn btn-secondary"
            type="button"
            onClick={onLogout}
          >
            <LogOut size={16} aria-hidden />
            Sign out
          </button>
        </div>
      </aside>
      <div className="agency-admin-workspace">
        <header className="agency-admin-topbar">
          <a
            className="agency-admin-brand agency-admin-mobile-brand"
            href="/agency-admin"
          >
            Onlytop Agency<span>Private workspace</span>
          </a>
          <span className="microlabel">Application review</span>
          <button className="btn btn-ghost" type="button" onClick={onLogout}>
            <LogOut size={16} aria-hidden />
            Sign out
          </button>
        </header>
        <main id="agency-admin-main" className="agency-admin-main">
          <div
            ref={heading}
            tabIndex={-1}
            className="agency-admin-page-heading"
          >
            {view.application && (
              <button
                type="button"
                className="btn btn-ghost agency-admin-back"
                onClick={back}
              >
                <ArrowLeft size={16} aria-hidden />
                Back to applications
              </button>
            )}
            <PageHeader
              title={
                view.application
                  ? detail?.name || "Application details"
                  : "Applications"
              }
              eyebrow={view.application ? "Applicant" : undefined}
              description={
                view.application
                  ? "Review the submitted information and private attachments."
                  : "Review incoming applications and track their status."
              }
              actions={
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={retry}
                  disabled={loading}
                >
                  <RefreshCw
                    className={loading ? "agency-admin-spin" : undefined}
                    size={16}
                    aria-hidden
                  />
                  Refresh
                </button>
              }
            />
            <p className="agency-admin-intake">
              <span>{intake.label}</span>
              <span>Private applications and portfolio photos</span>
            </p>
          </div>
          {!view.application && (
            <section
              className="card-base agency-admin-filters"
              aria-label="Filter applications"
            >
              <div className="agency-admin-filter-heading">
                <button
                  className="agency-admin-filter-toggle"
                  type="button"
                  aria-expanded={filtersOpen}
                  aria-controls="agency-admin-filter-fields"
                  onClick={() => setFiltersOpen((current) => !current)}
                >
                  Filters and search
                  {filtered && <span className="caption">Active</span>}
                  <ChevronDown size={17} aria-hidden />
                </button>
                <p className="caption" role="status">
                  {loading
                    ? "Checking applications…"
                    : list
                      ? `${list.total} application${list.total === 1 ? "" : "s"}${filtered ? " found" : ""}`
                      : ""}
                </p>
              </div>
              <div
                id="agency-admin-filter-fields"
                className="agency-admin-filter-controls"
                hidden={!filtersOpen}
              >
                <Field label="Status">
                  <select
                    className="select"
                    value={view.status || ""}
                    onChange={(event) =>
                      move({
                        ...view,
                        status: (event.target.value ||
                          undefined) as AdminView["status"],
                        page: 1,
                      })
                    }
                  >
                    <option value="">All statuses</option>
                    {APPLICATION_STATUSES.map((value) => (
                      <option key={value} value={value}>
                        {STATUS_LABELS[value]}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Market">
                  <select
                    className="select"
                    value={view.market || ""}
                    onChange={(event) =>
                      move({
                        ...view,
                        market: event.target.value || undefined,
                        page: 1,
                      })
                    }
                  >
                    <option value="">All markets</option>
                    {agencyMarkets.map((market) => (
                      <option key={market.id} value={market.id}>
                        {market.label}
                      </option>
                    ))}
                  </select>
                </Field>
                <form
                  onSubmit={submitSearch}
                  role="search"
                  className="agency-admin-search"
                >
                  <Field label="Name, email or reference">
                    <input
                      className="input"
                      type="search"
                      value={search}
                      maxLength={100}
                      onChange={(event) => setSearch(event.target.value)}
                      autoComplete="off"
                      placeholder="Search applications"
                    />
                  </Field>
                  <button type="submit" className="btn btn-secondary">
                    <Search size={16} aria-hidden />
                    Search
                  </button>
                </form>
              </div>
              {filtered && (
                <div className="agency-admin-filter-summary">
                  <p className="caption">
                    {[
                      view.status ? STATUS_LABELS[view.status] : undefined,
                      view.market ? getMarket(view.market)?.label : undefined,
                      query ? `Search: ${query}` : undefined,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => {
                      setSearch("");
                      setQuery("");
                      move({ page: 1 });
                    }}
                  >
                    Clear filters and search
                  </button>
                </div>
              )}
            </section>
          )}
          {loading ? (
            <Loading>
              {view.application
                ? "Loading application…"
                : "Loading applications…"}
            </Loading>
          ) : error ? (
            <Problem
              title={
                notFound
                  ? "Application not found"
                  : view.application
                    ? "Could not load this application"
                    : "Could not load applications"
              }
              onRetry={notFound ? undefined : retry}
            >
              {notFound
                ? "This application is no longer available or the link is incorrect. Return to the inbox to continue."
                : error}
            </Problem>
          ) : view.application && detail ? (
            <ApplicationDetail
              key={detail.id}
              application={detail}
              onAccessProblem={onAccessProblem}
              onSaved={setDetail}
              onReload={retry}
            />
          ) : list && !list.items.length ? (
            <section className="card-base agency-admin-empty">
              <Inbox size={28} aria-hidden />
              <h2 className="h3">
                {filtered ? "No matching applications" : "No applications yet"}
              </h2>
              <p className="copy">
                {filtered
                  ? "Try a different search, status or market."
                  : intake.empty}
              </p>
              {filtered && (
                <button
                  className="btn btn-secondary"
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setQuery("");
                    move({ page: 1 });
                  }}
                >
                  Clear filters and search
                </button>
              )}
            </section>
          ) : (
            list && (
              <>
                <div className="card-base agency-admin-table-wrap">
                  <table className="agency-admin-table">
                    <caption className="sr-only">Received applications</caption>
                    <thead>
                      <tr>
                        <th scope="col">Applicant</th>
                        <th scope="col">Market</th>
                        <th scope="col">Received</th>
                        <th scope="col">Photos</th>
                        <th scope="col">Status</th>
                        <th scope="col">
                          <span className="sr-only">Review</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {list.items.map((item) => (
                        <tr key={item.id}>
                          <th scope="row">
                            <strong>{item.name}</strong>
                            <span>{item.email}</span>
                            <small>{item.reference}</small>
                          </th>
                          <td>
                            {getMarket(item.market)?.label ?? "Unknown market"}
                          </td>
                          <td>{adminDate(item.createdAt)}</td>
                          <td>{item.photoCount}</td>
                          <td>
                            <StatusBadge status={item.status} />
                          </td>
                          <td>
                            <a
                              className="btn btn-secondary btn-sm"
                              href={adminViewHref({
                                ...view,
                                application: item.id,
                              })}
                              onClick={(event) => {
                                event.preventDefault();
                                open(item.id);
                              }}
                              aria-label={`Review application from ${item.name}`}
                            >
                              Review
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <ul className="agency-admin-mobile-list">
                  {list.items.map((item) => (
                    <li
                      className="card-base agency-admin-mobile-record"
                      key={item.id}
                    >
                      <div className="agency-admin-section-heading">
                        <h2 className="h3">{item.name}</h2>
                        <StatusBadge status={item.status} />
                      </div>
                      <p>{item.email}</p>
                      <p className="caption">
                        {item.reference} ·{" "}
                        {getMarket(item.market)?.label ?? "Unknown market"}
                      </p>
                      <p className="caption">
                        {adminDate(item.createdAt)} · {item.photoCount} photo
                        {item.photoCount === 1 ? "" : "s"}
                      </p>
                      <a
                        className="btn btn-secondary"
                        href={adminViewHref({ ...view, application: item.id })}
                        onClick={(event) => {
                          event.preventDefault();
                          open(item.id);
                        }}
                        aria-label={`Review application from ${item.name}`}
                      >
                        Review application
                      </a>
                    </li>
                  ))}
                </ul>
                <nav
                  aria-label="Application pages"
                  className="agency-admin-pagination"
                >
                  <p className="caption">
                    Page {view.page} of {pageCount}
                  </p>
                  <div>
                    <button
                      className="btn btn-secondary"
                      type="button"
                      disabled={view.page <= 1}
                      onClick={() => move({ ...view, page: view.page - 1 })}
                    >
                      <ChevronLeft size={16} aria-hidden />
                      Previous
                    </button>
                    <button
                      className="btn btn-secondary"
                      type="button"
                      disabled={view.page >= pageCount}
                      onClick={() => move({ ...view, page: view.page + 1 })}
                    >
                      Next
                      <ChevronRight size={16} aria-hidden />
                    </button>
                  </div>
                </nav>
              </>
            )
          )}
        </main>
      </div>
    </div>
  );
}
