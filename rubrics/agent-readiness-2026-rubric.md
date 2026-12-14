# Agent readiness 2026 rubric (0-100)

Use this six-pillar scorecard to evaluate whether a public website or web application is discoverable, negotiable, operable, and safe for autonomous agents and answer engines. Every point requires an inspectable HTTP header, status code, or rendered DOM artifact.

## Pillar weights (100 points total)

| Pillar | Max points | Primary artifact | Pass condition |
|---|---:|---|---|
| 1. Markdown index (`llms.txt`) | 20 | `GET /llms.txt` | HTTP `200`, `text/markdown`, canonical public links that all resolve `200` |
| 2. Content negotiation | 20 | `Accept: text/markdown` | Returns clean Markdown twin plus `Vary: Accept` to prevent CDN cache poisoning |
| 3. RFC 9727 API catalog | 15 | `GET /.well-known/api-catalog` | HTTP `200`, `application/linkset+json`, plus `Link: <...>; rel="api-catalog"` |
| 4. A2A and MCP discovery cards | 15 | `/.well-known/agent.json` and `/.well-known/mcp.json` | Valid JSON capability manifests (zero soft-200 SPA HTML fallbacks) |
| 5. Canonical entity graph and crawl policy | 15 | JSON-LD `@graph` + `/robots.txt` | Server-rendered Schema.org `@id` graph plus explicit search vs training bot rules |
| 6. Guarded in-page agent operability | 15 | Headless UI bridge or WebMCP | Typed state or `navigator.modelContext` tools with fail-closed spend/secret gates |

## Detailed scoring rules

### 1. Markdown index (0-20 points)

- **20 points:** `/llms.txt` returns `200` with `Content-Type: text/markdown; charset=utf-8`, opens with a clear `# Title` and `>` summary, groups canonical public docs/APIs, and contains zero broken or private URLs.
- **10 points:** `/llms.txt` exists (`200`) with plain text content, though links drift from `sitemap.xml` or lack concise descriptions.
- **0 points:** `404`, soft-200 HTML shell, or exposes staging/private repository links.

### 2. Content negotiation (0-20 points)

- **20 points:** Requests carrying `Accept: text/markdown` (without `text/html`) receive clean Markdown body content AND every shared URL emits `Vary: Accept`.
- **8 points:** Dedicated `.md` suffix URLs work (`/docs/intro.md`), while header negotiation on canonical URLs is absent.
- **0 points:** `Accept: text/markdown` returns raw HTML, or omits `Vary: Accept` and risks serving cached Markdown to human browsers.

### 3. RFC 9727 API catalog and HTTP Link headers (0-15 points)

- **15 points:** `/.well-known/api-catalog` returns `application/linkset+json` listing `service-desc` (OpenAPI), `service-doc`, and `status` targets, advertised via root HTTP `Link` headers.
- **7 points:** OpenAPI JSON exists at a documented URL without RFC 9727 `.well-known` discovery.
- **0 points:** No machine-readable API catalog or Link relation headers.

### 4. A2A agent card and MCP server card (0-15 points)

- **15 points:** Live endpoints publish accurate `/.well-known/agent.json` or `/.well-known/mcp.json` manifests with pinned protocol version (`2026-07-28`), live transport URLs, and honest capability flags, while unimplemented `.well-known` routes return clean `404` status codes.
- **7 points:** Partial JSON card lacking explicit authentication or version fields.
- **0 points:** Catch-all SPA routing returns `200 text/html` on `.well-known/*.json` paths, or manifests advertise dead endpoints.

### 5. Canonical entity graph and AI crawler governance (0-15 points)

- **15 points:** Initial SSR HTML includes `<script type="application/ld+json">` with stable `@id` URIs (`#organization`, `#software`), self-contained 40-75 word verifiable answer blocks under H2 headings, and `/robots.txt` rules distinguishing search citation bots (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`) from bulk training crawlers.
- **7 points:** Basic meta tags and default `robots.txt` without entity `@id` disambiguation.
- **0 points:** Primary facts require client-side JS hydration to appear, or JSON-LD contains fabricated ratings.

### 6. Guarded in-page agent operability (0-15 points)

- **15 points:** Interactive views decouple state through a headless `createAgent({ state, snapshot, act, query, allow })` bridge or `navigator.modelContext` WebMCP tools, enforcing strict Zod/JSON Schema validation, secret redaction, and fail-closed human confirmation on checkout or destructive mutations.
- **7 points:** Clean semantic ARIA landmarks and deterministic form controls without dedicated WebMCP or headless state hooks.
- **0 points:** Unlabeled div click handlers, canvas-trapped controls, or unguarded browser tools that allow autonomous checkout execution or storage exfiltration.

## Interpreting total scores

- **85-100 (Production agent-ready):** Machine-verifiable across discovery, negotiation, entity authority, and fail-closed operability.
- **65-84 (Discovery-ready):** Crawlers and coding agents can read docs and schemas reliably; interactive client operability remains human-only.
- **40-64 (Partial baseline):** Human HTML works, while `.well-known` manifests or `Vary: Accept` negotiation headers are incomplete.
- **0-39 (Opaque to agents):** Client-hydrated walls, soft-200 HTML traps, or missing machine contracts force brittle DOM scraping.
