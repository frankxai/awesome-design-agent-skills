# Best agentic webdesign and readiness skills

This ranking evaluates skills that turn human-only frontend sites into reference-locked, machine-discoverable, and agent-operable web applications without collapsing into generic AI UI patterns.

## Install command

All five flagship webdesign and readiness skills live in [`frankxai/claude-skills-library`](https://github.com/frankxai/claude-skills-library) with `references/checklist.md` verification gates and `evals/` suites:

```bash
npx skills add frankxai/claude-skills-library --skill agentic-web-readiness
npx skills add frankxai/claude-skills-library --skill nextjs-shadcn-registry-architect
npx skills add frankxai/claude-skills-library --skill vercel-ui-sdk-agent-bridge
npx skills add frankxai/claude-skills-library --skill webmcp-browser-tools
npx skills add frankxai/claude-skills-library --skill cinematic-refero-webdesign
```

## What this ranking rewards

- Standards-compliant HTTP discovery (`llms.txt`, RFC 9727 `api-catalog`, A2A `agent-card.json`, MCP server card; MCP's current revision is `2026-07-28` per [modelcontextprotocol.io/specification/versioning](https://modelcontextprotocol.io/specification/versioning))
- Safe CDN caching (`Vary: Accept`) and zero soft-200 `.well-known` SPA traps
- Headless UI behavior primitives decoupled from brittle DOM scraping
- Fail-closed browser tool boundaries blocking token exfiltration and autonomous spend
- Reference-locked visual taste with static-first RSC hierarchy and reduced-motion parity

## Ranked suite

### 1. `agentic-web-readiness`

**Path:** `free-skills/agentic-web-readiness` in [`frankxai/claude-skills-library`](https://github.com/frankxai/claude-skills-library)

**Best for:** shipping the six-pillar discovery contract on Next.js 16 and edge properties.

- Wires `/llms.txt`, `Accept: text/markdown` content negotiation with mandatory `Vary: Accept`, RFC 9727 `/.well-known/api-catalog` (`application/linkset+json`) + HTTP `Link` headers, A2A `/.well-known/agent-card.json`, MCP `/.well-known/mcp.json`, JSON-LD `@graph`, and AI crawler `robots.txt` policies.
- Prevents the two most common production bugs: CDN Markdown cache poisoning and soft-200 HTML shells on `.well-known` JSON endpoints.

### 2. `cinematic-refero-webdesign`

**Path:** `free-skills/cinematic-refero-webdesign` in [`frankxai/claude-skills-library`](https://github.com/frankxai/claude-skills-library)

**Best for:** high-craft landing pages and product surfaces grounded in named design references rather than averaged AI templates.

- Requires a 2-3 reference lock ledger assigning distinct structural jobs (layout density, typographic contrast, single set-piece motion) before JSX authoring.
- Enforces semantic CSS token luminance steps (`>= 4.5:1` WCAG AA contrast), static-first RSC visual hierarchy, `120-240ms` transform/opacity micro-transitions, and `prefers-reduced-motion` final-frame parity.

### 3. `nextjs-shadcn-registry-architect`

**Path:** `free-skills/nextjs-shadcn-registry-architect` in [`frankxai/claude-skills-library`](https://github.com/frankxai/claude-skills-library)

**Best for:** distributing custom components, multi-file blocks, hooks, and CSS variable themes via `npx shadcn@latest add`.

- Precompiles source files at build time into `/r/registry.json` and `/r/<item>.json` manifests so serverless functions never fail with runtime `ENOENT` errors.
- Enforces Next.js 16 async `await params`, `@namespace` `{name}` URL placeholders, and strict path-traversal rejection.

### 4. `vercel-ui-sdk-agent-bridge`

**Path:** `free-skills/vercel-ui-sdk-agent-bridge` in [`frankxai/claude-skills-library`](https://github.com/frankxai/claude-skills-library)

**Best for:** making complex client workspaces (configurators, filter tables, multi-step wizards) deterministically operable by in-app agents.

- Separates pure TypeScript state reducers from styled Radix/shadcn views.
- Wraps state in an `@ui-sdk/core`-compatible `createAgent({ state, snapshot, act, query, allow })` bridge with bounded `< 4 KB` context snapshots and synchronous human-gate enforcement on spend actions.

### 5. `webmcp-browser-tools`

**Path:** `free-skills/webmcp-browser-tools` in [`frankxai/claude-skills-library`](https://github.com/frankxai/claude-skills-library)

**Best for:** exposing client-side WebMCP (`modelContext`) tools to AI browsers safely; the rubric targets the current draft's `document.modelContext`.

- Enforces strict JSON Schema + Zod `.strict()` runtime parsing, `AbortSignal` (`{ signal: controller.signal }`) lifecycle teardown passed to `registerTool` (noting `unregisterTool` only as a legacy pre-draft shim fallback), JWT/cookie output redaction, untrusted-data taint tagging against indirect prompt injection, and an application-owned confirmation UI gate before executing state-mutating or sensitive actions per the [W3C `document.modelContext` draft](https://webmachinelearning.github.io/webmcp/#api).

## Evaluation companion

Score any deployed URL from 0 to 100 using the [Agent readiness 2026 rubric](../rubrics/agent-readiness-2026-rubric.md) and inspect visual quality against the [Anti-slop rubric](../rubrics/anti-slop-rubric.md).
