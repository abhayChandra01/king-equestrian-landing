// Reads the "Kings Equestrian website settings" Google Sheet and saves it to
// src/lib/sheet-data.json, which the site uses at build time. If the sheet
// can't be read, the last saved copy is kept so the site never breaks.
// The sheet must be shared as "Anyone with the link can view".
import { readFile, writeFile } from "node:fs/promises";

const ID = process.env.SHEET_ID || "1h7YismIqfljgfckm1sPvZ4EapbW8SvNN9-sNKP-_o5c";
const OUT = new URL("../src/lib/sheet-data.json", import.meta.url);
const TABS = { contact: "Contact", programmes: "Programmes & fees", services: "Services" };

function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else if (c !== "\r") cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.map((r) => r.map((x) => x.trim()));
}

async function tab(name) {
  const url = `https://docs.google.com/spreadsheets/d/${ID}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(name)}`;
  const res = await fetch(url, { redirect: "follow" });
  const type = res.headers.get("content-type") || "";
  if (!res.ok || !type.includes("csv")) throw new Error(`${name}: ${res.status} ${type} (is the sheet shared with "Anyone with the link"?)`);
  const [, ...rows] = parseCsv(await res.text());
  // Skip empty rows and the grey example row.
  return rows.filter((r) => r[0] && !/^example\b/i.test(r[0]));
}

const yes = (v) => !/^no$/i.test((v || "").trim());
const num = (v) => { const d = (v || "").replace(/[^\d]/g, ""); return d ? Number(d) : undefined; };

try {
  const [contact, programmes, services] = await Promise.all(Object.values(TABS).map(tab));
  const data = {
    fetchedAt: new Date().toISOString(),
    contact: Object.fromEntries(contact.filter((r) => r[1]).map((r) => [r[0], r[1]])),
    programmes: programmes.map((r) => ({ name: r[0], price: num(r[1]), per: r[2] || "", who: r[3] || "", about: r[4] || "", show: yes(r[5]) })),
    services: services.map((r) => ({ name: r[0], about: r[1] || "", show: yes(r[2]) })),
  };
  if (!data.programmes.length) throw new Error("Programmes tab came back empty");
  const prev = await readFile(OUT, "utf8").catch(() => "");
  const strip = (s) => s.replace(/"fetchedAt":\s*"[^"]*",?/, "");
  const next = JSON.stringify(data, null, 2) + "\n";
  if (strip(prev) === strip(next)) console.log("Sheet unchanged.");
  else { await writeFile(OUT, next); console.log("Sheet changed: saved new settings."); }
} catch (e) {
  console.warn(`Could not read the settings sheet, keeping the last saved copy. ${e.message}`);
}
