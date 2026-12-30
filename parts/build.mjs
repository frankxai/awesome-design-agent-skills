#!/usr/bin/env node
// Reads the licence file of every project in picks.json and writes parts.json and README.md.
//
//   node parts/build.mjs               read GitHub again and rewrite both files (needs `gh`, signed in)
//   node parts/build.mjs --self-test   check the licence reader and the picks, no network
//
// GitHub's own licence label is not enough: it calls "MIT + Commons Clause" simply "Other".
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const picks = JSON.parse(readFileSync(join(here, "picks.json"), "utf8"));
const FILES = ["LICENSE", "LICENSE.md", "LICENSE.txt", "LICENCE", "LICENCE.md", "license", "license.md", "License.md", "COPYING"];
const READMES = ["README.md", "readme.md", "Readme.md", "README"];

export function readLicence(text) {
  const s = (text || "").toLowerCase();
  if (!s) return { use: "read-first", licence: "no licence file at the root" };
  // Restrictions first. A Commons Clause file also contains the whole MIT text.
  if (s.includes("commons clause")) {
    // Some projects write a narrow clause: fine inside a finished product, no resale of the components.
    // The standard clause is broader, so a person has to read it.
    const narrow = s.replace(/[*_]/g, "").replace(/\s+/g, " ").includes("as part of an application, website, or product");
    return narrow ? { use: "no-resale", licence: "MIT + Commons Clause" } : { use: "read-first", licence: "Commons Clause, standard text" };
  }
  // MPL before GPL: the MPL text names the GPL as a secondary licence.
  if (s.includes("mozilla public license")) return { use: "sell-with-care", licence: "MPL-2.0" };
  if (s.includes("affero general public")) return { use: "share-alike", licence: "AGPL" };
  if (s.includes("gnu general public") || s.includes("gnu lesser general public")) return { use: "share-alike", licence: "GPL family" };
  if (s.includes("apache license") && s.includes("version 2.0")) return { use: "sell", licence: "Apache-2.0" };
  if (s.includes("permission is hereby granted, free of charge")) return { use: "sell", licence: "MIT" };
  if (s.includes("permission to use, copy, modify, and/or distribute")) return { use: "sell", licence: "ISC" };
  if (s.includes("redistribution and use in source and binary forms")) return { use: "sell", licence: "BSD" };
  if (s.includes("cc0")) return { use: "sell", licence: "CC0-1.0" };
  return { use: "read-first", licence: "own terms" };
}

// Fingerprint of what a person read: the licence file and the licence section of the README.
export function termsPrint(licence, readme) {
  const lines = (readme || "").split(/\r?\n/);
  const at = lines.findIndex((l) => /^#{1,6}\s.*licen[sc]/i.test(l));
  let section = "";
  if (at >= 0) {
    const level = lines[at].match(/^#+/)[0].length;
    const next = lines.findIndex((l, i) => i > at && /^#{1,6}\s/.test(l) && l.match(/^#+/)[0].length <= level);
    section = lines.slice(at, next < 0 ? undefined : next).join("\n");
  }
  const flat = [licence || "", section].map((t) => t.replace(/\s+/g, " ").trim()).join("\n--\n");
  return createHash("sha256").update(flat).digest("hex").slice(0, 16);
}

// A decision made by hand counts only for the text it was made on.
export function termsChanged(repo, hand, licence, readme) {
  const now = termsPrint(licence, readme);
  return hand.terms === now ? null : `${repo}: read by hand on ${hand.readOn || "an unknown day"}, terms were ${hand.terms || "not recorded"}, now ${now}`;
}

const USE = {
  sell: "Yes, keep the notice",
  "sell-with-care": "Yes, and offer the source of its files, changed or not",
  "no-resale": "In a finished site or app, yes. **In a kit or template, no**",
  "share-alike": "Only if yours is open too",
  "read-first": "Read its terms first",
};

const MEANING = {
  sell: "may go inside a kit, template or product you sell, with its notice. Apache-2.0 also asks you to mark the files you changed",
  "sell-with-care": "may go inside a product you sell. If you distribute that product, the project's own files stay under their licence, changed or not, and you tell people how to get their source",
  "no-resale": "may go inside a finished site or app, also a paid one or one for a client. Do not sell or pass on the components themselves, alone or in a bundle. We read a kit, a template and a component pack as a bundle",
  "share-alike": "your product has to be open under the same terms",
  "read-first": "own or mixed terms",
};

function selfTest() {
  const mit = "Permission is hereby granted, free of charge, to any person";
  const cases = [
    [mit, "sell"], ["MIT + Commons Clause License Condition v1.0 " + mit + " distribute the Software **as part of\nan application, website, or product**", "no-resale"],
    ["Commons Clause License Condition v1.0 ... does not grant to you the right to Sell the Software. " + mit, "read-first"],
    ["Mozilla Public License Version 2.0 ... GNU General Public License", "sell-with-care"],
    ["GNU AFFERO GENERAL PUBLIC LICENSE", "share-alike"], ["GNU GENERAL PUBLIC LICENSE", "share-alike"],
    ["Apache License Version 2.0, January 2004", "sell"], ["ln-dev UI License: you may use the Components", "read-first"], ["", "read-first"],
  ];
  const bad = cases.filter(([t, want]) => readLicence(t).use !== want).map(([t]) => t.slice(0, 40));
  const all = picks.jobs.flatMap((j) => j.items.map((i) => i[0]));
  const twice = all.filter((r, i) => all.indexOf(r) !== i);
  const noLead = picks.jobs.filter((j) => j.lead && !j.items.some((i) => i[0] === j.lead)).map((j) => j.id);
  const noNote = picks.jobs.flatMap((j) => j.items).filter((i) => !i[1]).map((i) => i[0]);
  const plate = { readOn: "2026-12-30", terms: termsPrint(mit, "# Plate\n## License\nMIT\n## Credits\nA") };
  const checks = [
    ["same terms pass", termsChanged("a/b", plate, mit, "# Plate\nnew intro\n## License\nMIT\n## Credits\nB") === null],
    ["a changed licence file stops the run", termsChanged("a/b", plate, "Commons Clause " + mit, "## License\nMIT") !== null],
    ["a changed README licence section stops the run", termsChanged("a/b", plate, mit, "## License\nCommercial") !== null],
    ["a new licence file stops the run", termsChanged("a/b", { terms: termsPrint("", "") }, mit, "") !== null],
    ["a decision without a record stops the run", termsChanged("a/b", {}, mit, "") !== null],
    ["every hand-read project is listed", Object.keys(picks.readByHand).every((r) => all.includes(r) || picks.stopped.some((p) => p[0] === r))],
    ["every hand-read project has a day and a record", Object.values(picks.readByHand).every((h) => h.readOn && h.terms)],
    ["every label has a meaning", Object.keys(USE).join() === Object.keys(MEANING).join()],
    ["the MPL label and meaning cover unchanged files", [USE, MEANING].every((t) => /source/.test(t["sell-with-care"]) && /changed or not/.test(t["sell-with-care"]))],
    ["no-resale allows a finished product, also a paid one", /finished site or app, yes/.test(USE["no-resale"]) && /also a paid one/.test(MEANING["no-resale"])],
  ];
  const problems = [...checks.filter(([, ok]) => !ok).map(([name]) => "failed: " + name), ...bad.map((b) => "licence: " + b), ...twice.map((t) => "twice: " + t), ...noLead.map((l) => "lead missing: " + l), ...noNote.map((n) => "no note: " + n)];
  console.log(problems.length ? problems.join("\n") : `ok: ${cases.length} licence cases, ${checks.length} checks on hand-read terms and labels, ${all.length} projects, no doubles`);
  process.exit(problems.length ? 1 : 0);
}

function ask(batch) {
  const q = "query{" + batch.map((repo, i) => {
    const [o, n] = repo.split("/");
    const blobs = FILES.map((f, j) => `l${j}:object(expression:"HEAD:${f}"){...on Blob{text}}`).join(" ");
    const readmes = picks.readByHand[repo] ? READMES.map((f, j) => `m${j}:object(expression:"HEAD:${f}"){...on Blob{text}}`).join(" ") : "";
    return `r${i}:repository(owner:"${o}",name:"${n}"){nameWithOwner stargazerCount isArchived defaultBranchRef{target{oid ... on Commit{committedDate}}} ${blobs} ${readmes}}`;
  }).join("\n") + "}";
  return new Promise((resolve, reject) => execFile("gh", ["api", "graphql", "-f", "query=" + q], { maxBuffer: 3e7, timeout: 45000 }, (e, out, err) => {
    try { resolve(JSON.parse(out).data); } catch { reject(new Error(String(err || e).slice(0, 300))); }
  }));
}

async function main() {
  const repos = [...picks.jobs.flatMap((j) => j.items.map((i) => i[0])), ...picks.stopped.map((s) => s[0])];
  const batches = [];
  for (let i = 0; i < repos.length; i += 14) batches.push(repos.slice(i, i + 14));
  const facts = {}, changed = [];
  (await Promise.all(batches.map(ask))).forEach((data, b) => batches[b].forEach((repo, i) => {
    const d = data["r" + i];
    if (!d) throw new Error(repo + " was not found on GitHub");
    const text = FILES.map((_, j) => d["l" + j]?.text).find(Boolean);
    const hand = picks.readByHand[repo];
    if (hand) changed.push(termsChanged(repo, hand, text, READMES.map((_, j) => d["m" + j]?.text).find(Boolean)));
    facts[repo] = {
      ...(hand ? { use: hand.use, licence: hand.licence, readFrom: hand.from, readByHandOn: hand.readOn } : { ...readLicence(text), readFrom: "licence file" }),
      stars: d.stargazerCount, lastChange: d.defaultBranchRef.target.committedDate.slice(0, 10), commit: d.defaultBranchRef.target.oid.slice(0, 9),
      archived: d.isArchived, movedTo: d.nameWithOwner.toLowerCase() === repo.toLowerCase() ? undefined : d.nameWithOwner,
    };
  }));
  const readAgain = changed.filter(Boolean);
  if (readAgain.length) throw new Error("Nothing was written. Read these terms again, then update use, licence, readOn and terms in picks.json:\n" + readAgain.join("\n"));
  const newlyStopped = picks.jobs.flatMap((j) => j.items.map((i) => i[0])).filter((r) => facts[r].archived);
  if (newlyStopped.length) throw new Error("archived since the last run, move to stopped: " + newlyStopped.join(", "));

  const day = new Date().toISOString().slice(0, 10);
  const jobs = picks.jobs.map((j) => ({ id: j.id, name: j.name, when: j.when, startWith: j.lead, why: j.why, projects: j.items.map(([repo, note]) => ({ repo, url: "https://github.com/" + repo, for: note, ...facts[repo] })) }));
  const total = jobs.reduce((n, j) => n + j.projects.length, 0);
  writeFileSync(join(here, "parts.json"), JSON.stringify({ readOn: day, total, meaningOfUse: MEANING, jobs, stopped: picks.stopped.map(([repo, note]) => ({ repo, for: note, ...facts[repo] })) }, null, 1) + "\n");

  const k = (n) => (n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + "k" : String(n));
  const count = (use) => jobs.flatMap((j) => j.projects).filter((p) => p.use === use).length;
  const named = (use) => jobs.flatMap((j) => j.projects).filter((p) => p.use === use).map((p) => `[${p.repo}](${p.url})`).join(", ");
  const md = [
    "# Free interface parts, with the licence read", "",
    `${total} free projects for building websites, apps and AI products, sorted by the job you have. For each one we read the licence itself, so you know whether it may go inside something you sell.`, "",
    `Read on ${day}:`, "",
    `- **${count("sell")}** may go inside anything you sell, kits and templates included. Keep the notice.`,
    `- **${count("no-resale")}** may go inside a finished site or app, also a paid one or one for a client: ${named("no-resale")}. Their licences forbid selling or passing on the components themselves, alone or in a bundle. Keep them out of kits, templates and component packs.`,
    `- **${count("sell-with-care")}** may go inside if you also tell people how to get the source of its files, changed or not: ${named("sell-with-care")}.`,
    `- **${count("read-first")}** have own or mixed terms, to read before you sell anything with them inside: ${named("read-first")}.`, "",
    "## Start here", "", "| Your job | Start with | Why |", "|---|---|---|",
    ...jobs.filter((j) => j.startWith).map((j) => `| [${j.name}](#${j.name.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/ /g, "-")}) | [${j.startWith}](https://github.com/${j.startWith}) | ${j.why} |`), "",
    "The picks are an editor's choice based on licence, upkeep, scope and fit. We have not tested the projects against each other.", "",
    "## For coding agents", "", "Read [`parts.json`](./parts.json). Filter on `use` before you copy code into a product that will be sold. `meaningOfUse` says what each value allows and asks for. Copy the project's notice with the code.", "",
    ...jobs.flatMap((j) => [`## ${j.name}`, "", j.when, "", "| Project | Good for | Inside something you sell? | Licence | Stars | Last change |", "|---|---|---|---|---|---|",
      ...j.projects.map((p) => `| [${p.repo}](${p.url}) | ${p.for} | ${USE[p.use]} | ${p.licence} | ${k(p.stars)} | ${p.lastChange} |`), ""]),
    "## Stopped", "", "Archived by their owners. The code still works, nobody maintains it.", "", ...picks.stopped.map(([repo, note]) => `- [${repo}](https://github.com/${repo}): ${note}`), "",
    "## What changed in 2026", "",
    "- [Tailwind Plus is closed to new customers](https://tailwindcss.com/blog/tailwind-is-joining-shopify) since Tailwind Labs joined Shopify on 9 September. Tailwind CSS stays free.",
    "- [Cult Pro stopped selling on 30 September](https://pro.cult-ui.com) and made its 58 paid components free.",
    "- shadcn/ui moved its default base from Radix to [Base UI](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default) in July.", "",
    "## Keep it current", "", "`node parts/build.mjs` reads every licence file again and rewrites this page. It stops when a project has been archived. It also stops when the terms of a project we read by hand have changed, so an old decision never gets a new date. GSAP keeps its terms on its own website, which the script does not read. Add a project in [`picks.json`](./picks.json) with one line on what it is good for.", "",
    "This is a reading of public licence files and no legal advice. We read the licence at the root of each project. Where there was none, we read its README and say so in `parts.json`. Single folders, fonts and pictures can have other terms, and licences change, so check before you ship.", "",
  ].join("\n");
  writeFileSync(join(here, "README.md"), md);
  console.log(`${total} projects:`, Object.keys(USE).map((u) => `${u} ${count(u)}`).join(", "), "| moved:", Object.entries(facts).filter(([, f]) => f.movedTo).map(([r, f]) => `${r} -> ${f.movedTo}`).join(", ") || "none");
}

if (process.argv.includes("--self-test")) selfTest(); else await main();
