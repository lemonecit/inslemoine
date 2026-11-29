import { HttpError } from "./http";

export const DEFAULT_DAILY_LIMIT = 100;

// Gränsen kommer från AI_DAILY_LIMIT. Ogiltiga eller saknade värden ger standardgränsen, så att ett
// skrivfel i konfigurationen aldrig stänger av spärren. 0 är giltigt och blockerar alla anrop.
export function parseDailyLimit(value: string | undefined): number {
  if (value === undefined || value.trim() === "") return DEFAULT_DAILY_LIMIT;
  const n = Number(value);
  return Number.isInteger(n) && n >= 0 && n <= 100_000 ? n : DEFAULT_DAILY_LIMIT;
}

export const utcDay = (now: Date = new Date()) => now.toISOString().slice(0, 10);

// Reserverar ett anrop atomärt : räknaren höjs bara om den ligger under gränsen, så två samtidiga anrop
// kan inte båda slinka förbi. Misslyckade anrop räknas också, vilket är försiktigt men enkelt.
export async function reserveAiCall(db: D1Database, limit: number, now: Date = new Date()): Promise<void> {
  if (limit <= 0) throw tooMany(limit);
  const row = await db
    .prepare(
      `INSERT INTO ai_usage (day, calls) VALUES (?1, 1)
       ON CONFLICT (day) DO UPDATE SET calls = calls + 1 WHERE calls < ?2
       RETURNING calls`,
    )
    .bind(utcDay(now), limit)
    .first<{ calls: number }>();
  if (!row) throw tooMany(limit);
}

export async function getAiUsage(db: D1Database, limit: number, now: Date = new Date()): Promise<{ used: number; limit: number }> {
  const row = await db.prepare("SELECT calls FROM ai_usage WHERE day = ?").bind(utcDay(now)).first<{ calls: number }>();
  return { used: row?.calls ?? 0, limit };
}

function tooMany(limit: number): HttpError {
  return new HttpError(
    429,
    `Dagens gräns för AI-anrop (${limit}) är nådd. Gränsen nollställs vid midnatt UTC. Den kan höjas med AI_DAILY_LIMIT i wrangler.jsonc.`,
  );
}
