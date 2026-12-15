import { describe, expect, it, vi } from "vitest";
import { isLiveOccurrence } from "../src/domain/delete-guard";
import { resetConfigCache } from "../src/domain/config";
import plugin from "../src/plugin";

describe("isLiveOccurrence", () => {
  it("treats undated events as live", () => {
    expect(isLiveOccurrence("")).toBe(true);
  });

  it("treats future dates as live", () => {
    const now = Date.now();
    const future = new Date(now + 24 * 3_600_000).toISOString();
    expect(isLiveOccurrence(future, now)).toBe(true);
  });

  it("treats occurrences within 12 hours past as live", () => {
    const now = Date.now();
    const recent = new Date(now - 6 * 3_600_000).toISOString();
    expect(isLiveOccurrence(recent, now)).toBe(true);
  });

  it("treats occurrences older than 12 hours as not live", () => {
    const now = Date.now();
    const old = new Date(now - 13 * 3_600_000).toISOString();
    expect(isLiveOccurrence(old, now)).toBe(false);
  });
});

describe("plugin logging hooks", () => {
  it("logs actorId when content:beforeDelete blocks a delete with an actor", async () => {
    const warn = vi.fn();
    const future = new Date(Date.now() + 86_400_000).toISOString();
    const hook = plugin.hooks!["content:beforeDelete"] as Function;
    const res = await hook(
      { id: "evt-1", collection: "events", permanent: false, actor: { id: "user-42", role: 100 } },
      {
        kv: { getVersioned: async () => null },
        storage: {
          attendees: {
            query: async () => ({ items: [{ id: "att-1", data: { eventId: "evt-1", status: "going", startsAt: future } }] }),
          },
        },
        log: { warn },
      },
    );
    expect(res).toBe(false);
    expect(warn).toHaveBeenCalledWith("Delete blocked: the event has live registrations", { id: "evt-1", actorId: "user-42" });
  });

  it("logs site-config Turnstile errors without logging visitor token rejections", async () => {
    resetConfigCache();
    const error = vi.fn();
    const route = plugin.routes!.rsvp as { handler: Function };
    const ctx = (fetchImpl: unknown) => ({
      kv: {
        getVersioned: async (k: string) =>
          k === "config:v1"
            ? {
                value: {
                  eventCollection: "events",
                  turnstileSiteKey: "1x00000000000000000000AA",
                  turnstileSecretKey: "1x0000000000000000000000000000000AA",
                },
                revision: "1",
              }
            : { value: "a".repeat(64), revision: "1" },
      },
      http: fetchImpl ? { fetch: fetchImpl } : undefined,
      log: { error },
    });
    const baseInput = {
      eventId: "evt-1",
      email: "a@example.test",
      displayName: "Alice",
      quantity: 1,
      formTimestamp: Date.now() - 5000,
      turnstileToken: "XXXX.DUMMY.TOKEN.XXXX",
    };

    const rejected = await route.handler(
      { input: baseInput, request: { url: "https://example.test/_emdash/api/plugins/eventual-attendance/rsvp", method: "POST", headers: {} } },
      ctx(async () => new Response(JSON.stringify({ success: false, "error-codes": ["invalid-input-response"] }), { status: 200 })),
    );
    expect(rejected).toMatchObject({ ok: false, error: "CHALLENGE_FAILED" });
    expect(error).not.toHaveBeenCalled();

    const misconfigured = await route.handler(
      { input: baseInput, request: { url: "https://example.test/_emdash/api/plugins/eventual-attendance/rsvp", method: "POST", headers: {} } },
      ctx(async () => new Response(JSON.stringify({ success: false, "error-codes": ["invalid-input-secret"] }), { status: 200 })),
    );
    expect(misconfigured).toMatchObject({ ok: false, error: "CHALLENGE_FAILED" });
    expect(error).toHaveBeenCalledWith("Turnstile rejected due to site configuration", { eventId: "evt-1", reason: "invalid-input-secret" });
  });
});
