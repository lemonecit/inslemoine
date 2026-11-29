import assert from "node:assert/strict";
import { test } from "node:test";
import { DEFAULT_DAILY_LIMIT, getAiUsage, parseDailyLimit, reserveAiCall, utcDay } from "./usage";

// Låtsas-D1 som efterliknar den atomära upsert-satsen : höj bara om räknaren ligger under gränsen.
function fakeDb() {
  const days = new Map<string, number>();
  const db = {
    prepare(sql: string) {
      return {
        bind(...args: unknown[]) {
          return {
            async first<T>() {
              if (sql.includes("INSERT INTO ai_usage")) {
                const [day, limit] = args as [string, number];
                const current = days.get(day);
                if (current === undefined) {
                  days.set(day, 1);
                  return { calls: 1 } as T;
                }
                if (current < limit) {
                  days.set(day, current + 1);
                  return { calls: current + 1 } as T;
                }
                return null;
              }
              const calls = days.get(args[0] as string);
              return (calls === undefined ? null : { calls }) as T | null;
            },
          };
        },
      };
    },
  } as unknown as D1Database;
  return { db, days };
}

test("gränsen läses från konfigurationen och ogiltiga värden ger standardgränsen", () => {
  assert.equal(parseDailyLimit(undefined), DEFAULT_DAILY_LIMIT);
  assert.equal(parseDailyLimit(""), DEFAULT_DAILY_LIMIT);
  assert.equal(parseDailyLimit("25"), 25);
  assert.equal(parseDailyLimit("0"), 0);
  assert.equal(parseDailyLimit("abc"), DEFAULT_DAILY_LIMIT);
  assert.equal(parseDailyLimit("-5"), DEFAULT_DAILY_LIMIT);
  assert.equal(parseDailyLimit("2.5"), DEFAULT_DAILY_LIMIT);
  assert.equal(parseDailyLimit("99999999"), DEFAULT_DAILY_LIMIT);
});

test("dagen räknas i UTC", () => {
  assert.equal(utcDay(new Date("2026-11-29T23:59:59Z")), "2026-11-29");
  assert.equal(utcDay(new Date("2026-11-30T00:00:00Z")), "2026-11-30");
});

test("anrop släpps igenom upp till gränsen och nekas sedan med 429", async () => {
  const { db } = fakeDb();
  const now = new Date("2026-11-29T10:00:00Z");
  for (let i = 0; i < 3; i++) await reserveAiCall(db, 3, now);
  await assert.rejects(reserveAiCall(db, 3, now), (error: { status?: number; message?: string }) => {
    assert.equal(error.status, 429);
    assert.match(error.message ?? "", /gräns/);
    return true;
  });
  assert.deepEqual(await getAiUsage(db, 3, now), { used: 3, limit: 3 });
});

test("nästa dag börjar om och gränsen 0 blockerar allt", async () => {
  const { db } = fakeDb();
  await reserveAiCall(db, 1, new Date("2026-11-29T10:00:00Z"));
  await assert.rejects(reserveAiCall(db, 1, new Date("2026-11-29T23:00:00Z")));
  await reserveAiCall(db, 1, new Date("2026-11-30T00:01:00Z"));
  await assert.rejects(reserveAiCall(db, 0, new Date("2026-12-01T10:00:00Z")), (e: { status?: number }) => e.status === 429);
  assert.deepEqual(await getAiUsage(db, 5, new Date("2026-12-01T10:00:00Z")), { used: 0, limit: 5 });
});
