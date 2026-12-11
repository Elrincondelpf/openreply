const DEFAULT_DM_REPLY_DELAY_MIN_SECONDS = 60;
const DEFAULT_DM_REPLY_DELAY_MAX_SECONDS = 120;

function readSeconds(name: string, fallback: number): number {
  const raw = process.env[name];
  if (raw === undefined || raw.trim() === "") return fallback;
  const value = Number(raw);
  return Number.isFinite(value) && value >= 0 ? value : fallback;
}

/**
 * How long to hold a keyword-triggered DM reply, so it doesn't arrive the
 * instant someone writes. A random value between DM_REPLY_DELAY_MIN_SECONDS
 * and DM_REPLY_DELAY_MAX_SECONDS (default 60–120 s). Set both to 0 to reply
 * straight away.
 */
export function getDmReplyDelayMs(random: () => number = Math.random): number {
  const min = readSeconds(
    "DM_REPLY_DELAY_MIN_SECONDS",
    DEFAULT_DM_REPLY_DELAY_MIN_SECONDS
  );
  const max = Math.max(
    min,
    readSeconds("DM_REPLY_DELAY_MAX_SECONDS", DEFAULT_DM_REPLY_DELAY_MAX_SECONDS)
  );
  return Math.round((min + random() * (max - min)) * 1000);
}
