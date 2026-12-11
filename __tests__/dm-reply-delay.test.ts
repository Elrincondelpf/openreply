import { afterEach, describe, expect, it, vi } from "vitest";
import { getDmReplyDelayMs } from "@/lib/queue/dm-reply-delay";

describe("getDmReplyDelayMs", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("defaults to a random delay between 60 and 120 seconds", () => {
    vi.stubEnv("DM_REPLY_DELAY_MIN_SECONDS", "");
    vi.stubEnv("DM_REPLY_DELAY_MAX_SECONDS", "");
    expect(getDmReplyDelayMs(() => 0)).toBe(60_000);
    expect(getDmReplyDelayMs(() => 0.5)).toBe(90_000);
    expect(getDmReplyDelayMs(() => 1)).toBe(120_000);
  });

  it("reads the range from the environment", () => {
    vi.stubEnv("DM_REPLY_DELAY_MIN_SECONDS", "10");
    vi.stubEnv("DM_REPLY_DELAY_MAX_SECONDS", "20");
    expect(getDmReplyDelayMs(() => 0)).toBe(10_000);
    expect(getDmReplyDelayMs(() => 1)).toBe(20_000);
  });

  it("replies straight away when both are 0", () => {
    vi.stubEnv("DM_REPLY_DELAY_MIN_SECONDS", "0");
    vi.stubEnv("DM_REPLY_DELAY_MAX_SECONDS", "0");
    expect(getDmReplyDelayMs(() => 0.7)).toBe(0);
  });

  it("ignores invalid values and a maximum below the minimum", () => {
    vi.stubEnv("DM_REPLY_DELAY_MIN_SECONDS", "abc");
    vi.stubEnv("DM_REPLY_DELAY_MAX_SECONDS", "5");
    expect(getDmReplyDelayMs(() => 1)).toBe(60_000);
  });
});
