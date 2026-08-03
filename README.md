# NeoFlo Trace

NeoFlo Trace is a consent-first Chrome extension and operations dashboard that learns from a finance specialist resolving an AP/AR exception. It produces an ordered evidence trace, editable SOP, decision record, and human-approved automation assessment without recording keystrokes, form values, continuous video, or activity outside approved origins.

This repository contains a complete synthetic assignment demo. It runs without cloud credentials using an in-process data store and deterministic structured analyzer; Supabase and OpenAI integration seams are included for a deployed environment.

## What is implemented

- Manifest V3 WXT/React extension with disclosure, affirmative consent, per-session domain allowlist, Start/Pause/Resume/Stop, visible `REC` badge, restart-safe capture-off default, blocked-origin state, and offline queue count.
- Sanitized navigation, tab focus, click, scroll milestone, and form-change events. Schemas structurally forbid values and unknown fields.
- Ordered, idempotent offline event batches with origin-policy validation.
- Sparse screenshot path with a two-second minimum, sensitive DOM masking, WebP downscaling, and fail-closed skip for uncertain iframe masking. Raw images are never persisted.
- Next.js operations dashboard with session list, synthetic wrong-PO workflow, evidence timeline, confidence text, editable procedure, approval, Markdown/JSON export, and immediate deletion.
- Schema-constrained OpenAI Responses API adapter with prompt-injection isolation and a deterministic local fallback.
- Supabase schema for organizations, memberships, policies, sessions, events, private artifacts, analyses, steps, pairing codes, and audit logs; tenant RLS, five-minute upload authorization, retention helpers, and single-use pairing consumption.
- Type checks, privacy/security unit tests, production builds, and CI dependency auditing.

## Local setup

Requirements: Node.js 22+, npm 10+, Chrome 116+.

```bash
git clone https://github.com/marsh15/neoflo-trace-.git
cd neoflo-trace-
npm ci
npm run dev
```

Open [http://localhost:3000/demo/ap-exception](http://localhost:3000/demo/ap-exception). The web-only demo contains its own consent/capture panel so reviewers can complete the narrative without installing the extension.

To build and load the Chrome extension:

```bash
npm run build -w @neoflo/extension
```

Then open `chrome://extensions`, enable Developer mode, choose **Load unpacked**, and select `apps/extension/.output/chrome-mv3`. The onboarding page requests localhost access only; optional HTTPS access is requested at runtime for explicitly approved origins.

## Demo flow

1. Open the synthetic AP exception and affirm the disclosure.
2. Start recording. Observe the red `REC` indicator.
3. Compare the invoice and ERP data; vendor and amount match while the PO differs.
4. Pause and interact once to demonstrate that paused actions do not increment the event count; resume.
5. Choose the invoice PO, submit for approval, then stop.
6. Review the evidence-linked process timeline and generated SOP.
7. Edit a step, approve it, export Markdown/JSON, then delete the session.

All names, invoice references, monetary values, and account fragments in the demo are synthetic.

## Verification

```bash
npm run typecheck
npm test
npm run build
npm audit --audit-level=high
```

The current suite covers URL stripping, form-value exclusion, sensitive selectors, lifecycle transitions, ordered/deduplicated retry, cross-origin mask uncertainty, origin-policy rejection, inert prompt-injection evidence, and immediate deletion.

## Architecture

```text
Consented webpage
  -> sanitized semantic events -> MV3 service worker -> local ordered queue
  -> sparse screenshot -> offscreen redaction -> private artifact upload
  -> Next API -> Supabase RLS/storage -> structured analysis
  -> reviewer timeline/SOP -> approve, export, or delete
```

Trust boundaries and safe defaults:

- Capture is off before consent, after restart, and outside the allowlist.
- Content scripts never receive API credentials.
- URL queries/fragments and form values never enter an event.
- Cross-origin iframe uncertainty retains the event but drops the image.
- Webpage text and model output are untrusted data; neither can invoke tools, render HTML, generate SQL, or mutate finance systems.
- Organization/user identity is server-derived in the production data model; every tenant table has RLS.
- Redacted artifacts default to 7 days, unapproved traces to 30 days, and pairing codes to 10 minutes.

## Cloud configuration

Copy `.env.example` to `.env.local`. With `OPENAI_API_KEY`, the analyzer can use `gpt-5-mini` and strict `WorkflowAnalysisV1` output. Apply migrations in `supabase/migrations` to a Supabase project and configure a private `trace-evidence` bucket. Never expose `SUPABASE_SERVICE_ROLE_KEY` to browser code.

## Repository history

Development is intentionally preserved as focused feature commits and `--no-ff` merge commits. Reviewers can inspect the architecture progressing from shared privacy contracts, through dashboard and capture branches, to the secure backend and verification. Do not squash merge pull requests or force-push/rebase submitted history.

## Scope boundary

This is an unpacked-extension prototype using synthetic finance data. It does not support incognito mode, OS monitoring, continuous media, productivity scoring, silent capture, autonomous browser actions, live copilot guidance, or real financial records.
