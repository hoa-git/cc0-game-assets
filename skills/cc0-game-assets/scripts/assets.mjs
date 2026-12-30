#!/usr/bin/env node
// Find and copy free CC0 game assets. Node 18 or newer, no dependencies. Run with --help.
import { readFileSync, existsSync, mkdirSync, copyFileSync, writeFileSync } from "node:fs";
import { dirname, join, basename } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(here, "../catalog.json"), "utf8"));
const repo = join(here, "../../..");
const args = process.argv.slice(2);
const opt = (name, otherwise) => { const i = args.indexOf(name); return i < 0 ? otherwise : args.splice(i, 2)[1]; };
const flag = (name) => { const i = args.indexOf(name); return i >= 0 && !!args.splice(i, 1); };
const HELP = `Usage:
  assets.mjs find <words...> [--kind K] [--pack P] [--limit 12] [--json]   search; all words count, best match first
  assets.mjs get <name...> [--to assets]                                   copy the files of these assets into a folder
  assets.mjs info <name>                                                   everything the catalog knows about one asset
  assets.mjs packs                                                         the packs, their kinds and how many assets each has
Kinds: ${[...new Set(data.assets.map((a) => a.kind))].join(", ")}`;

// words people use for things the files call something else
const SAME = { gold: "coin", money: "coin", button: "click", gun: "shoot", shot: "shoot", bullet: "shoot", heal: "health", hp: "heart", life: "heart", enemy: "monster", zombie: "patient", dog: "hound",
  magic: "spell", boom: "explosion", blast: "explosion", grass: "meadow", floor: "tile", bag: "inventory", settings: "gear", options: "gear", sky: "background", scary: "horror", win: "victory", lose: "defeat" };

function find(words, kind, pack) {
  const want = words.flatMap((w) => w.toLowerCase().split(/[^a-z0-9]+/)).filter(Boolean);
  return data.assets.filter((a) => (!kind || a.kind === kind) && (!pack || a.pack === pack)).map((a) => {
    const name = a.name.toLowerCase().split("_"), text = `${a.text} ${a.kind} ${a.pack}`.toLowerCase().split(/[^a-z0-9]+/);
    let score = 0, hits = 0;
    for (const w of want) {
      const one = (x) => { const s = x.replace(/s$/, ""); return Math.max(...name.map((n) => (n === x || n === s ? 5 : s.length > 2 && n.startsWith(s) ? 3 : 0)), ...text.map((t) => (t === x || t === s ? 3 : s.length > 2 && t.startsWith(s) ? 2 : 0))); };
      const p = Math.max(one(w), SAME[w] ? one(SAME[w]) - 1 : 0);
      score += p; hits += p > 0;
    }
    return { a, score: score + (hits === want.length ? 10 : 0) - name.length * 0.1 };
  }).filter((x) => x.score > 1).sort((x, y) => y.score - x.score).map((x) => x.a);
}

const facts = (a) => [a.kind, a.seconds && `${a.seconds} s`, a.loop && "loops", a.width && `${a.width}x${a.height}`, a.frame_size && `${a.frames} frames of ${a.frame_size} px at ${a.fps} fps`,
  a.triangles && `${a.triangles} triangles`, a.size_m && `${a.size_m.join(" x ")} m`, a.animations && `clips: ${Object.keys(a.animations).join(", ")}`].filter(Boolean).join(", ");
const need = (name) => data.assets.find((a) => a.name === name) || (console.error(`No asset is called "${name}". Close: ${find([name.replaceAll("_", " ")]).slice(0, 4).map((a) => a.name).join(", ") || "none"}`), process.exit(1));

const kind = opt("--kind"), pack = opt("--pack"), limit = +opt("--limit", 12), to = opt("--to", "assets"), json = flag("--json"), help = flag("--help") || flag("-h");
const [cmd, ...rest] = args;
if (help || !cmd) console.log(HELP);
else if (cmd === "packs") for (const p of data.packs) console.log(`${p.pack.padEnd(22)} ${String(p.free).padStart(4)} ${p.kind.padEnd(12)} (${p.full} in the full pack: ${p.url})`);
else if (cmd === "find" && rest.length) {
  const all = find(rest, kind, pack);
  if (json) console.log(JSON.stringify(all.slice(0, limit), null, 1));
  else { for (const a of all.slice(0, limit)) console.log(`${a.name}\n    ${a.text}\n    ${facts(a)}  [${a.pack}]`); console.log(all.length ? `${Math.min(limit, all.length)} of ${all.length}. Copy with: get <name> --to <folder>` : "Nothing. Try fewer or other words, or: packs"); }
  process.exitCode = all.length ? 0 : 1;
} else if (cmd === "info" && rest[0]) console.log(JSON.stringify(need(rest[0]), null, 1));
else if (cmd === "get" && rest.length) {
  const wanted = rest.map(need); // a wrong name stops everything before the first file is written
  for (const a of wanted) for (const f of a.files) {
    const out = join(to, a.pack, f.split("/").slice(2).join("/"));
    mkdirSync(dirname(out), { recursive: true });
    if (existsSync(join(repo, f))) copyFileSync(join(repo, f), out);
    else {
      const r = await fetch(data.base + f);
      if (!r.ok) { console.error(`${basename(f)}: the download failed (${r.status})`); process.exit(1); }
      writeFileSync(out, Buffer.from(await r.arrayBuffer()));
    }
    console.log(out);
  }
} else { console.error(HELP); process.exit(1); }
