// Säkerhetskopia av adminverktygets databas (D1) till en SQL-fil på den här datorn.
//
//   npm run backup:db              kopierar den riktiga databasen (kräver « wrangler login »)
//   npm run backup:db -- --local   kopierar den lokala utvecklingsdatabasen
//
// Filen hamnar i backups/ (ignoreras av Git : den innehåller era egna uppgifter och ska aldrig checkas in).
// Förvara kopian på ett säkert ställe. Läs tillbaka med :
//   npx wrangler d1 execute DB --remote --file backups/<fil>.sql
// (till en tom databas : kör först migreringarna). D1 har dessutom « Time Travel » för återställning
// bakåt i tiden : npx wrangler d1 time-travel info DB
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const local = process.argv.includes("--local");
const dir = "backups";
mkdirSync(dir, { recursive: true });

const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const file = join(dir, `inslemoine-admin-${local ? "lokal" : "produktion"}-${stamp}.sql`);

const windows = process.platform === "win32";
const result = spawnSync(windows ? "npx.cmd" : "npx", ["wrangler", "d1", "export", "DB", local ? "--local" : "--remote", "--output", file, "--skip-confirmation"], {
  stdio: "inherit",
  shell: windows,
  env: { ...process.env, CI: "1" },
});

if (result.status !== 0 || !existsSync(file)) {
  console.error("\nSäkerhetskopian misslyckades. Kontrollera att du är inloggad (npx wrangler login) och att databasen finns.");
  process.exit(1);
}

const sql = readFileSync(file, "utf8");
const tables = [...sql.matchAll(/CREATE TABLE (?:IF NOT EXISTS )?[`"']?(\w+)/gi)]
  .map((m) => m[1])
  .filter((t) => !t.startsWith("sqlite_") && !t.startsWith("_cf_"));
const rows = (sql.match(/^INSERT INTO /gim) ?? []).length;
if (tables.length === 0) {
  console.error("\nFilen innehåller inga tabeller : kopian verkar vara tom eller skadad.");
  process.exit(1);
}
console.log(`\nKlar: ${file} (${(statSync(file).size / 1024).toFixed(1)} kB, ${tables.length} tabeller, ${rows} rader)`);
console.log(`Tabeller: ${tables.join(", ")}`);
