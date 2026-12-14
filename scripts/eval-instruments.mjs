#!/usr/bin/env node
// Standing eval for slop-scan + registry starBasis. Exit 1 on any miss.
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import { readinessLabel } from "./readiness-label.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const scan = join(here, "slop-scan.mjs");
const failFix = join(here, "fixtures", "slop-fail.txt");
const passFix = join(here, "fixtures", "slop-pass.txt");
const page = join(here, "..", "docs", "site", "index.html");
const registryPath = join(here, "..", "registry", "registry.json");

function run(file) {
  const r = spawnSync(process.execPath, [scan, file], { encoding: "utf8" });
  let report;
  try { report = JSON.parse(r.stdout); } catch { report = { verdict: "PARSE_ERROR", stdout: r.stdout, stderr: r.stderr }; }
  return { code: r.status, report };
}

const fail = run(failFix);
const pass = run(passFix);
const site = run(page);
const errors = [];

if (fail.code !== 1 || fail.report.verdict !== "FAIL") {
  errors.push(`slop-fail fixture must FAIL, got ${fail.report.verdict} exit ${fail.code}`);
}
if (pass.code !== 0 || pass.report.verdict === "FAIL") {
  errors.push(`slop-pass fixture must not FAIL, got ${pass.report.verdict} exit ${pass.code}`);
}
if (site.report.verdict === "FAIL") {
  errors.push(`shipped page hard-failed slop-scan: ${JSON.stringify(site.report.hardFails)}`);
}

const registry = JSON.parse(readFileSync(registryPath, "utf8"));
const BASIS = new Set(["this-repo", "parent-repo", "unmeasured"]);
let parentOnScale = 0;
for (const e of registry.entries) {
  if (!BASIS.has(e.starBasis)) errors.push(`${e.name}: invalid starBasis ${e.starBasis}`);
  if (e.starBasis === "this-repo" && e.stars != null && !e.starRepo) errors.push(`${e.name}: this-repo missing starRepo`);
  if (e.starBasis === "parent-repo") {
    parentOnScale++;
    if (!e.starRepo) errors.push(`${e.name}: parent-repo missing starRepo`);
  }
}
if (parentOnScale < 1) errors.push("expected at least one parent-repo entry");

const thisRepoStars = registry.entries.filter((e) => e.starBasis === "this-repo" && e.stars != null).map((e) => e.stars);
const parentStars = registry.entries.filter((e) => e.starBasis === "parent-repo" && e.stars != null).map((e) => e.stars);
const maxThis = Math.max(...thisRepoStars);
const maxParent = Math.max(...parentStars);
if (maxParent <= maxThis) {
  // not required, but frontend-design should exceed gstack if still a parent pack
}
if (registry.entries.some((e) => e.name === "frontend-design" && e.starBasis !== "parent-repo")) {
  errors.push("frontend-design must be starBasis=parent-repo (anthropics/skills)");
}

const html = readFileSync(page, "utf8");
if (!html.includes("<!-- mplate:auto:start -->") || !html.includes("<!-- mcaption:auto:start -->")) {
  errors.push("mobile plate/caption auto markers missing");
}
if (/1 frontend-design/.test(html)) {
  errors.push("mobile rank still treats frontend-design as this-repo #1");
}
const og = readFileSync(join(here, "..", "docs", "site", "og.png"));
if (og[0] !== 0x89 || og.toString("ascii", 1, 4) !== "PNG") errors.push("og.png is not a PNG");
const ogW = og.readUInt32BE(16), ogH = og.readUInt32BE(20);
if (ogW !== 1200 || ogH !== 630) errors.push(`og.png must be 1200x630, got ${ogW}x${ogH}`);

// Agent readiness rubric: hard safety gate + A2A path (agent-card.json).
const gateCases = [
  { name: "Site A: perfect discovery, pillar 6 = 0", s: { p1: 20, p2: 20, p3: 15, p4: 15, p5: 15, p6: 0 }, total: 85, label: "Discovery-ready", gated: true },
  { name: "unsafe surface despite pillar 6 = 15", s: { p1: 20, p2: 20, p3: 15, p4: 15, p5: 15, p6: 15, unsafeSurface: true }, total: 100, label: "Discovery-ready", gated: true },
  { name: "Site B: pillar 6 = 7 clears the gate", s: { p1: 20, p2: 20, p3: 15, p4: 15, p5: 15, p6: 7 }, total: 92, label: "Production agent-ready", gated: false },
  { name: "Site C: pillar 6 = 15", s: { p1: 20, p2: 20, p3: 15, p4: 15, p5: 15, p6: 15 }, total: 100, label: "Production agent-ready", gated: false },
  { name: "low total stays low", s: { p1: 0, p2: 0, p3: 0, p4: 0, p5: 0, p6: 0 }, total: 0, label: "Opaque to agents", gated: false },
];
for (const c of gateCases) {
  const got = readinessLabel(c.s);
  if (got.total !== c.total || got.label !== c.label || got.gated !== c.gated) {
    errors.push("readiness gate case '" + c.name + "': expected " + JSON.stringify({ total: c.total, label: c.label, gated: c.gated }) + ", got " + JSON.stringify(got));
  }
}
const rubric = readFileSync(join(here, "..", "rubrics", "agent-readiness-2026-rubric.md"), "utf8");
if (!rubric.includes("/.well-known/agent-card.json")) errors.push("rubric must check /.well-known/agent-card.json");
if (/`\/\.well-known\/agent\.json` or/.test(rubric)) errors.push("rubric must not require agent.json");
if (/navigator\.modelContext/.test(rubric)) errors.push("rubric must use document.modelContext (WebMCP draft)");
if (!/Safety gate/.test(rubric)) errors.push("rubric must keep the safety gate section");

if (errors.length) {
  console.error(JSON.stringify({ verdict: "FAIL", errors }, null, 2));
  process.exit(1);
}
console.log(JSON.stringify({
  verdict: "PASS",
  slop: { fail: fail.report.verdict, pass: pass.report.verdict, site: site.report.verdict },
  registry: { entries: registry.entries.length, maxThisRepoStars: maxThis, parentRepoEntries: parentOnScale },
}, null, 2));
