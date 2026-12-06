import { describe, expect, it } from "vitest";
import {
  APPLICATION_DRAFT_KEY,
  APPLICATION_DRAFT_MAX_AGE,
  APPLICATION_RECEIPT_KEY,
  APPLICATION_RECEIPT_MAX_AGE,
  applicationDraftContext,
  clearActiveApplicationDraft,
  clearApplicationDraft,
  clearApplicationReceipt,
  readActiveApplicationDraft,
  readApplicationDraft,
  readApplicationReceipt,
  saveActiveApplicationDraft,
  saveApplicationDraft,
  saveApplicationReceipt,
} from "./application-draft";

function storage() {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, value);
    },
    removeItem: (key: string) => {
      values.delete(key);
    },
  };
}
const draft = {
  name: "Audit test",
  email: "test@example.invalid",
  market: "greece",
  profileUrl: "",
  message: "My own message, unchanged.",
};

describe("same-tab application drafts", () => {
  it("restores exact authored fields but never persists or restores consent", () => {
    const local = storage();
    const context = applicationDraftContext(
      new URLSearchParams("service=content&market=greece"),
    );
    saveApplicationDraft(
      local,
      context,
      { ...draft, consent: true } as typeof draft,
      1000,
    );
    expect(readApplicationDraft(local, context, 2000)).toEqual(draft);
    expect(local.getItem(APPLICATION_DRAFT_KEY)).not.toContain("consent");
  });
  it("restores international progress without choosing or inventing a country", () => {
    const local = storage();
    const context = applicationDraftContext(new URLSearchParams());
    saveActiveApplicationDraft(
      local,
      context,
      { ...draft, market: "global" },
      { step: 1, hadPhotos: true },
      1000,
    );
    expect(readActiveApplicationDraft(local, 1500)).toEqual({
      context,
      values: { ...draft, market: "global" },
      step: 1,
      hadPhotos: true,
    });
    expect(JSON.parse(context).market).toBe("");
    expect(local.getItem(APPLICATION_DRAFT_KEY)).not.toContain(
      "united-kingdom",
    );
  });

  it("normalizes a legacy blank global context without losing authored answers", () => {
    const local = storage();
    const context = applicationDraftContext(new URLSearchParams());
    saveApplicationDraft(local, context, { ...draft, market: "" }, 1000);
    expect(readActiveApplicationDraft(local, 1500)?.values).toEqual({
      ...draft,
      market: "global",
    });
  });

  it("keeps explicit market, service, stage, and intent enquiries separate", () => {
    const local = storage();
    const context = applicationDraftContext(
      new URLSearchParams("service=content&market=greece"),
    );
    saveApplicationDraft(local, context, draft, 1000);
    for (const search of [
      "service=strategy&market=greece",
      "service=content&market=spain",
      "service=content&market=greece&intent=directory",
      "service=content&market=greece&stage=building",
    ]) {
      expect(
        readApplicationDraft(
          local,
          applicationDraftContext(new URLSearchParams(search)),
          2000,
        ),
      ).toBeNull();
    }
    expect(readApplicationDraft(local, context, 2000)?.message).toBe(
      draft.message,
    );
  });
  it("normalizes equivalent single- and multi-service links", () => {
    expect(
      applicationDraftContext(new URLSearchParams("service=content")),
    ).toBe(applicationDraftContext(new URLSearchParams("services=content")));
    expect(
      applicationDraftContext(
        new URLSearchParams("services=content,operations"),
      ),
    ).toBe(
      applicationDraftContext(
        new URLSearchParams("services=operations,content"),
      ),
    );
  });
  it("ignores unsupported context and tracking parameters when comparing enquiries", () => {
    expect(
      applicationDraftContext(
        new URLSearchParams(
          "services=content,content,unknown&market=germany&stage=unknown&intent=unknown&utm_source=test",
        ),
      ),
    ).toBe(applicationDraftContext(new URLSearchParams("service=content")));
  });
  it("expires drafts after two hours and rejects future or malformed records", () => {
    const local = storage();
    saveApplicationDraft(local, "context", draft, 1000);
    expect(
      readApplicationDraft(local, "context", 1000 + APPLICATION_DRAFT_MAX_AGE),
    ).toBeNull();
    expect(local.getItem(APPLICATION_DRAFT_KEY)).toBeNull();
    saveApplicationDraft(local, "context", draft, 1000);
    expect(readApplicationDraft(local, "context", 999)).toBeNull();
    local.setItem(APPLICATION_DRAFT_KEY, "broken JSON");
    expect(readApplicationDraft(local, "context", 2000)).toBeNull();
    expect(clearApplicationDraft(local, "context", 2000)).toBe(true);
    expect(local.getItem(APPLICATION_DRAFT_KEY)).toBeNull();
  });
  it("clears the submitted enquiry without erasing a different unfinished enquiry", () => {
    const local = storage();
    saveApplicationDraft(local, "first", draft, 1000);
    saveApplicationDraft(
      local,
      "second",
      { ...draft, message: "Another enquiry" },
      1100,
    );
    expect(clearApplicationDraft(local, "first", 1200)).toBe(true);
    expect(readApplicationDraft(local, "first", 1200)).toBeNull();
    expect(readApplicationDraft(local, "second", 1200)?.message).toBe(
      "Another enquiry",
    );
  });
  it("storage restrictions never throw into the application UI", () => {
    const restricted = {
      getItem() {
        throw new Error("Unavailable");
      },
      setItem() {
        throw new Error("Unavailable");
      },
      removeItem() {
        throw new Error("Unavailable");
      },
    };
    expect(readApplicationDraft(restricted, "context")).toBeNull();
    expect(saveApplicationDraft(restricted, "context", draft)).toBe(false);
    expect(clearApplicationDraft(restricted, "context")).toBe(false);
  });
});

describe("one active application draft", () => {
  it("reconciles an already-persisted contradictory market without overwriting authored answers", () => {
    const local = storage();
    const argentina = applicationDraftContext(
      new URLSearchParams("market=argentina&service=content"),
    );
    const portugal = applicationDraftContext(
      new URLSearchParams("market=portugal&service=content"),
    );
    local.setItem(
      APPLICATION_DRAFT_KEY,
      JSON.stringify([
        {
          context: argentina,
          savedAt: 1000,
          values: { ...draft, market: "portugal" },
          step: 1,
          hadPhotos: true,
        },
      ]),
    );
    const restored = readActiveApplicationDraft(local, 1500);
    expect(restored).toEqual({
      context: portugal,
      values: { ...draft, market: "portugal" },
      step: 1,
      hadPhotos: true,
    });
    // The Argentina entry can now present an explicit conflict rather than
    // displaying Portugal and silently submitting Argentina.
    expect(restored?.context).not.toBe(argentina);
    expect(JSON.parse(local.getItem(APPLICATION_DRAFT_KEY)!)[0].savedAt).toBe(
      1000,
    );
  });

  it("keeps newly saved context and authored market consistent", () => {
    const local = storage();
    const argentina = applicationDraftContext(
      new URLSearchParams("market=argentina"),
    );
    const portugal = applicationDraftContext(
      new URLSearchParams("market=portugal"),
    );
    saveActiveApplicationDraft(
      local,
      argentina,
      { ...draft, market: "portugal" },
      { step: 0, hadPhotos: false },
      1000,
    );
    expect(readActiveApplicationDraft(local, 1500)?.context).toBe(portugal);
    expect(readActiveApplicationDraft(local, 1500)?.values.market).toBe(
      "portugal",
    );
  });

  it("infers a missing market from valid context without replacing an authored one", () => {
    const local = storage();
    const argentina = applicationDraftContext(
      new URLSearchParams("market=argentina"),
    );
    saveActiveApplicationDraft(
      local,
      argentina,
      { ...draft, market: "" },
      { step: 0, hadPhotos: false },
      1000,
    );
    expect(readActiveApplicationDraft(local, 1500)?.values.market).toBe(
      "argentina",
    );
  });

  it("discovers the latest legacy enquiry across URLs and preserves its authored context", () => {
    const local = storage();
    saveApplicationDraft(local, "earlier", draft, 1000);
    saveApplicationDraft(
      local,
      "latest",
      { ...draft, message: "Keep the latest authored enquiry." },
      1200,
    );
    // Old array order need not match timestamp order after a migration.
    const raw = JSON.parse(local.getItem(APPLICATION_DRAFT_KEY)!);
    local.setItem(APPLICATION_DRAFT_KEY, JSON.stringify(raw.reverse()));
    expect(readActiveApplicationDraft(local, 1500)).toEqual({
      context: "latest",
      values: { ...draft, message: "Keep the latest authored enquiry." },
      step: 0,
      hadPhotos: false,
    });
    expect(JSON.parse(local.getItem(APPLICATION_DRAFT_KEY)!)).toHaveLength(1);
  });

  it.each([false, true])(
    "preserves review progress but resumes Photos without storing files or consent (hadPhotos=%s)",
    (hadPhotos) => {
      const local = storage();
      const unsafe = {
        ...draft,
        consent: true,
        photos: [{ name: "private-photo.jpg", bytes: "private bytes" }],
        files: ["private file data"],
        arbitrary: "not a draft field",
      };
      expect(
        saveActiveApplicationDraft(
          local,
          "saved context",
          unsafe,
          { step: 2, hadPhotos },
          1000,
        ),
      ).toBe(true);
      expect(JSON.parse(local.getItem(APPLICATION_DRAFT_KEY)!)[0].step).toBe(2);
      expect(readActiveApplicationDraft(local, 1500)).toEqual({
        context: "saved context",
        values: draft,
        step: 1,
        hadPhotos,
      });
      const raw = local.getItem(APPLICATION_DRAFT_KEY)!;
      expect(JSON.parse(raw)).toEqual([
        {
          context: "saved context",
          savedAt: 1000,
          values: draft,
          step: 2,
          hadPhotos,
        },
      ]);
      expect(raw).not.toContain("consent");
      expect(raw).not.toContain("private-photo");
      expect(raw).not.toContain("private bytes");
      expect(raw).not.toContain("private file data");
      expect(raw).not.toContain("arbitrary");
    },
  );

  it("resumes a legacy review draft at Photos even without an attachment-loss hint", () => {
    const local = storage();
    local.setItem(
      APPLICATION_DRAFT_KEY,
      JSON.stringify([
        {
          context: "legacy context",
          savedAt: 1000,
          values: draft,
          step: 1,
          hadPhotos: false,
        },
      ]),
    );

    expect(readActiveApplicationDraft(local, 1500)).toEqual({
      context: "legacy context",
      values: draft,
      step: 1,
      hadPhotos: false,
    });
  });

  it.each([undefined, null, -1, 3, "2"])(
    "defaults unsupported stored step %s to the application screen",
    (step) => {
      const local = storage();
      local.setItem(
        APPLICATION_DRAFT_KEY,
        JSON.stringify([
          { context: "context", savedAt: 1000, values: draft, step },
        ]),
      );

      expect(readActiveApplicationDraft(local, 1500)?.step).toBe(0);
      expect(JSON.parse(local.getItem(APPLICATION_DRAFT_KEY)!)[0].step).toBe(0);
    },
  );

  it("replaces draft islands deliberately and clears the whole active draft", () => {
    const local = storage();
    saveApplicationDraft(local, "legacy one", draft, 1000);
    saveApplicationDraft(local, "legacy two", draft, 1100);
    saveActiveApplicationDraft(
      local,
      "chosen enquiry",
      draft,
      { step: 0, hadPhotos: false },
      1200,
    );
    expect(JSON.parse(local.getItem(APPLICATION_DRAFT_KEY)!)).toHaveLength(1);
    expect(readActiveApplicationDraft(local, 1500)?.context).toBe(
      "chosen enquiry",
    );
    expect(clearActiveApplicationDraft(local)).toBe(true);
    expect(readActiveApplicationDraft(local, 1500)).toBeNull();
  });

  it("expires personal details and does not restore malformed or future drafts", () => {
    const local = storage();
    saveActiveApplicationDraft(
      local,
      "context",
      draft,
      { step: 1, hadPhotos: true },
      1000,
    );
    expect(
      readActiveApplicationDraft(local, 1000 + APPLICATION_DRAFT_MAX_AGE),
    ).toBeNull();
    expect(local.getItem(APPLICATION_DRAFT_KEY)).toBeNull();
    local.setItem(APPLICATION_DRAFT_KEY, "broken JSON");
    expect(readActiveApplicationDraft(local, 1500)).toBeNull();
    local.setItem(
      APPLICATION_DRAFT_KEY,
      JSON.stringify([{ context: "context", savedAt: 2000, values: draft }]),
    );
    expect(readActiveApplicationDraft(local, 1500)).toBeNull();
  });

  it("sanitizes extra fields already present in an old stored record", () => {
    const local = storage();
    local.setItem(
      APPLICATION_DRAFT_KEY,
      JSON.stringify([
        {
          context: "context",
          savedAt: 1000,
          values: { ...draft, consent: true, photos: ["private bytes"] },
          files: ["also private"],
        },
      ]),
    );
    expect(readActiveApplicationDraft(local, 1500)?.values).toEqual(draft);
    expect(local.getItem(APPLICATION_DRAFT_KEY)).not.toContain("private");
    expect(local.getItem(APPLICATION_DRAFT_KEY)).not.toContain("consent");
  });
});

describe("same-tab confirmed receipt", () => {
  const receipt = {
    reference: "OA-TEST-REFERENCE",
    createdAt: 1000,
    photoCount: 2,
  };

  it("stores and restores only minimal confirmed metadata across reload", () => {
    const local = storage();
    const unsafeReceipt = {
      ...receipt,
      ...draft,
      consent: true,
      photos: ["private bytes"],
    };
    expect(saveApplicationReceipt(local, unsafeReceipt, 1500)).toBe(true);
    expect(readApplicationReceipt(local, 2000)).toEqual(receipt);
    expect(JSON.parse(local.getItem(APPLICATION_RECEIPT_KEY)!)).toEqual(
      receipt,
    );
    expect(local.getItem(APPLICATION_RECEIPT_KEY)).not.toContain("email");
    expect(local.getItem(APPLICATION_RECEIPT_KEY)).not.toContain("consent");
    expect(local.getItem(APPLICATION_RECEIPT_KEY)).not.toContain("photos");
    expect(clearApplicationReceipt(local)).toBe(true);
    expect(readApplicationReceipt(local, 2000)).toBeNull();
  });

  it("expires the receipt and rejects malformed or future confirmations", () => {
    const local = storage();
    saveApplicationReceipt(local, receipt, 1500);
    expect(
      readApplicationReceipt(local, 1000 + APPLICATION_RECEIPT_MAX_AGE),
    ).toBeNull();
    expect(local.getItem(APPLICATION_RECEIPT_KEY)).toBeNull();
    for (const invalid of [
      { ...receipt, createdAt: 3000 },
      { ...receipt, createdAt: "1000" },
      { ...receipt, reference: "" },
      { ...receipt, reference: "x".repeat(201) },
      { ...receipt, photoCount: 4 },
      { ...receipt, photoCount: -1 },
      { ...receipt, photoCount: 1.5 },
      null,
      [],
    ]) {
      local.setItem(APPLICATION_RECEIPT_KEY, JSON.stringify(invalid));
      expect(readApplicationReceipt(local, 2000)).toBeNull();
      expect(local.getItem(APPLICATION_RECEIPT_KEY)).toBeNull();
    }
    local.setItem(APPLICATION_RECEIPT_KEY, "broken JSON");
    expect(readApplicationReceipt(local, 2000)).toBeNull();
    expect(
      saveApplicationReceipt(local, { ...receipt, photoCount: 4 }, 1500),
    ).toBe(false);
  });

  it("sanitizes extra stored receipt fields and remains usable with read-only storage", () => {
    const local = storage();
    local.setItem(
      APPLICATION_RECEIPT_KEY,
      JSON.stringify({ ...receipt, email: "remove@example.invalid" }),
    );
    expect(readApplicationReceipt(local, 1500)).toEqual(receipt);
    expect(local.getItem(APPLICATION_RECEIPT_KEY)).not.toContain("email");
    const readonly = {
      getItem: () => JSON.stringify(receipt),
      setItem() {
        throw new Error("Unavailable");
      },
      removeItem() {
        throw new Error("Unavailable");
      },
    };
    expect(readApplicationReceipt(readonly, 1500)).toEqual(receipt);
    expect(saveApplicationReceipt(readonly, receipt, 1500)).toBe(false);
    expect(clearApplicationReceipt(readonly)).toBe(false);
  });
});

describe("draft and receipt storage restrictions", () => {
  it("never throws into the application UI", () => {
    const restricted = {
      getItem() {
        throw new Error("Unavailable");
      },
      setItem() {
        throw new Error("Unavailable");
      },
      removeItem() {
        throw new Error("Unavailable");
      },
    };
    expect(readActiveApplicationDraft(restricted)).toBeNull();
    expect(
      saveActiveApplicationDraft(restricted, "context", draft, {
        step: 0,
        hadPhotos: false,
      }),
    ).toBe(false);
    expect(clearActiveApplicationDraft(restricted)).toBe(false);
    expect(readApplicationReceipt(restricted)).toBeNull();
    expect(
      saveApplicationReceipt(restricted, {
        reference: "OA-TEST-REFERENCE",
        createdAt: Date.now(),
        photoCount: 0,
      }),
    ).toBe(false);
    expect(clearApplicationReceipt(restricted)).toBe(false);
  });
});
