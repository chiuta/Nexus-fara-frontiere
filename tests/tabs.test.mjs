// Rulează din directorul aplicației: node tests/tabs.test.mjs  (PW_ROOT / CHROMIUM_PATH opționale). Rețeaua e blocată.
import {createRequire} from "module"; import {fileURLToPath} from "url"; import path from "path";
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require("playwright");
const URL_ = "file://" + path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../index.html");
let fail = 0; const ok = (c, m) => { console.log((c ? "  ok  " : "FAIL  ") + m); if (!c) fail++; };
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--no-sandbox"]});
const ctx = await browser.newContext({locale: "ro-RO"}); await ctx.route(/^https?:/, r => r.abort()); const errs = [];
const open = async () => { const p = await ctx.newPage(); p.on("pageerror", e => errs.push(e.message)); await p.goto(URL_); await p.waitForTimeout(500); return p; };
const A = await open();
await A.evaluate(() => { localStorage.setItem("nexus:settings", JSON.stringify({providers: {anthropic: {apiKey: "sk-ant-VECHE-123456"}}})); });
await A.reload(); await A.waitForTimeout(500);
ok(await A.evaluate(() => !localStorage["nexus:settings"].includes("VECHE") && localStorage["nexus:apikeys"].includes("VECHE")), "cheia veche e migrată");
const B = await open();
const add = async p => { await p.getByRole("button", {name: "+ Conversație nouă"}).first().click(); return p.evaluate(() => JSON.parse(localStorage["nexus:conversations"]).map(c => c.id)).then(l => l); };
const la = await add(A); await A.waitForTimeout(200); const lb = await add(B); await B.waitForTimeout(200);
ok(la.length === 1 && lb.length === 2 && lb.includes(la[0]), "două file: ambele conversații se păstrează");
ok(errs.length === 0, "fără erori de pagină " + errs.join("; "));
await browser.close(); console.log(fail ? "EȘEC: " + fail : "TOATE OK"); process.exit(fail ? 1 : 0);
