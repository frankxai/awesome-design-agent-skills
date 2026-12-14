# Best agentic funnel architecture skills

This ranking covers skills for designing technical growth, authority, diagnostic, waitlist, commerce, and autonomous operating funnels where developers and AI agents verify real value prior to conversion.

## Install command

All five funnel architecture skills ship in [`frankxai/claude-skills-library`](https://github.com/frankxai/claude-skills-library) with `references/checklist.md` checklists and `evals/` test cases:

```bash
npx skills add frankxai/claude-skills-library --skill aeo-geo-entity-authority
npx skills add frankxai/claude-skills-library --skill agentic-diagnostic-lead-magnets
npx skills add frankxai/claude-skills-library --skill demand-signal-waitlist-funnels
npx skills add frankxai/claude-skills-library --skill polar-whop-human-gated-commerce
npx skills add frankxai/claude-skills-library --skill autonomous-brand-org-ops
```

## Funnel sequence: discovery to autonomous operations

| Funnel stage | Skill | Concrete buyer or agent artifact |
|---|---|---|
| 1. Earned citation | `aeo-geo-entity-authority` | Canonical JSON-LD `@id` graph + 40-75 word SSR answer blocks |
| 2. Diagnostic proof | `agentic-diagnostic-lead-magnets` | Ungated 0-100 readiness scorecard + downloadable `AGENT-READY-KIT` |
| 3. Demand validation | `demand-signal-waitlist-funnels` | Two-step progressive `DemandSignal` record + 30-day build/kill threshold |
| 4. Self-serve commerce | `polar-whop-human-gated-commerce` | SHA-256 `RELEASE_MANIFEST.json` + staged Polar/Whop BYOK fulfillment |
| 5. Brand operations | `autonomous-brand-org-ops` | Lean `AGENTS.md` + risk-gated worktree PRs + live edge canary probes |

## Ranked suite

### 1. `agentic-diagnostic-lead-magnets`

**Path:** `free-skills/agentic-diagnostic-lead-magnets` in [`frankxai/claude-skills-library`](https://github.com/frankxai/claude-skills-library)

**Best for:** replacing email-gated PDFs with interactive technical scanners inspired by Ora and `isitagentready`.

- Delivers the complete 6-pillar readiness score and a tailored `AGENT-READY-KIT` remediation bundle upfront without payment or email gating before offering optional email sign-up for drift alerts or CI workflows.
- Hardens edge URL probers against SSRF (blocking private CIDRs, loopback, cloud IMDS `169.254.169.254`, and unvalidated redirects) while supporting a zero-backend client-side header-paste fallback.

### 2. `aeo-geo-entity-authority`

**Path:** `free-skills/aeo-geo-entity-authority` in [`frankxai/claude-skills-library`](https://github.com/frankxai/claude-skills-library)

**Best for:** earning accurate technical citations in Perplexity, ChatGPT Search, Claude Search, and Google AI Overviews.

- Connects `Organization`, `WebSite`, and `SoftwareApplication` nodes through stable JSON-LD `@id` URIs and verified `sameAs` repositories.
- Keeps self-contained answer blocks, dated metrics, and objective comparison tables inside the initial 32 KB React Server Component HTML budget.

### 3. `demand-signal-waitlist-funnels`

**Path:** `free-skills/demand-signal-waitlist-funnels` in [`frankxai/claude-skills-library`](https://github.com/frankxai/claude-skills-library)

**Best for:** testing willingness-to-pay for upcoming packs, templates, or cohorts without fabricated urgency.

- Persists `email` and `intentSlug` immediately in Step 1 (`HTTP 201`), followed by three skippable Step-2 questions (`buyerRole`, `primaryUseCase`, `statedPriceBand`).
- Bans fake countdown timers, seeded waitlist numbers, and coerced intake walls, pairing every waitlist with a 30-day numeric build-or-kill rule.

### 4. `polar-whop-human-gated-commerce`

**Path:** `free-skills/polar-whop-human-gated-commerce` in [`frankxai/claude-skills-library`](https://github.com/frankxai/claude-skills-library)

**Best for:** packaging BYOK digital products across Polar (one-time CLI and registry packs backed by verified release-manifest SKUs and buyer-stated price bands) and Whop (free starter companion and community tiers).

- Compiles deterministic per-file SHA-256 `RELEASE_MANIFEST.json` proofs and raw-body HMAC Standard Webhooks handlers with 300-second replay protection.
- Enforces fail-closed human governance: agents stage SKU manifests and tests, while a named human operator activates live pricing, coupons, or refunds.

### 5. `autonomous-brand-org-ops`

**Path:** `free-skills/autonomous-brand-org-ops` in [`frankxai/claude-skills-library`](https://github.com/frankxai/claude-skills-library)

**Best for:** running multi-harness agent engineering and content operations across a brand repository safely.

- Keeps Turn-0 `AGENTS.md` instructions under 150 lines, cold-loads domain depth from `.agents/skills/`, isolates parallel sessions in git worktrees, holds `FRANK_PATHS` (workflows, lockfiles, auth, billing, DNS) for human approval, enforces cross-provider `maker != checker` review at exact `headRefOid` SHAs, and verifies live production routes post-deploy.

## Related rubrics

- [Agent readiness 2026 rubric](../rubrics/agent-readiness-2026-rubric.md)
- [AI UI quality rubric](../rubrics/ai-ui-quality-rubric.md)
