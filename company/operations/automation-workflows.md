# Redbud Systems — AI Agent SOPs & Automation Workflows

These are the standard operating procedures the AI agents follow end-to-end. The human operator reviews and approves at decision gates; AI agents do the drafting, building, and routine execution.

---

## Operating principle

**Human = judge and approver. AI agent = researcher, writer, coder, operator.**

No step requires the human to know how to code or run a business. The AI holds the knowledge; the human supplies intent and sign-off.

---

## Workflow A — Lead intake to booked call

Trigger: Website contact form submission

1. **Acknowledge** — AI agent sends auto-reply email within 5 minutes:
   - Thanks the lead
   - Confirms receipt of project details
   - Shares Calendly link for a 30-minute discovery call
2. **Qualify** — AI agent scores the lead (1–5) based on:
   - Company size, industry, budget signal, service interest, timeline
3. **Route** — If score ≥ 3, AI agent flags for operator. If score < 3, AI agent sends nurture email series.
4. **Book** — Operator picks a time (or Calendly auto-confirms).
5. **Prep** — AI agent sends calendar invite + pre-call brief + NDA template.

**Decision gate:** Operator approves the discovery call. AI handles everything else.

---

## Workflow B — Discovery call to signed SOW

Trigger: Completed discovery call (operator or AI transcribes/summarizes)

1. **Summarize** — AI agent writes call summary: pain points, goals, service interest, budget, timeline, security requirements.
2. **Scope** — AI agent selects the matching productized package (AI Agent Software / In-Editor Projects / Vibe-Coded Delivery) or drafts custom scope.
3. **Price** — AI agent applies pricing from `revenue-model.md` and generates a quote.
4. **Draft SOW** — AI agent writes Statement of Work: deliverables, timeline, price, payment terms (50% deposit / 50% on delivery), security addendum.
5. **Review** — Operator reviews SOW (10–15 minutes), edits if needed, approves.
6. **Send** — AI agent emails SOW + invoice (deposit) + e-signature link.
7. **Sign** — Client signs; deposit paid. Project is active.

**Decision gate:** Operator approves scope, price, and SOW before it goes to the client.

---

## Workflow C — Project delivery (the core build)

Trigger: Signed SOW + deposit

### Phase C1 — Requirements & threat model
1. AI agent converts SOW into a technical spec (features, data flows, integrations, security requirements).
2. AI agent runs threat modeling: identifies threats, least-privilege tool scopes, input validation needs, audit-log requirements.
3. Operator reviews spec + threat model (approve or request changes).

### Phase C2 — Build (AI agent writes code)
1. AI agent sets up repository (private GitHub org, branch protection).
2. AI agent writes code in small PRs, each with tests.
3. AI agent runs lint, type-check, test suite.
4. AI agent self-reviews for security: prompt-injection resistance, secret handling, dependency check.

### Phase C3 — Verify
1. AI agent runs full test suite and eval harness.
2. Operator (or security-focused reviewer) reviews code + security findings.
3. Operator approves or requests fixes.

### Phase C4 — Deliver
1. AI agent deploys to staging, then production (CI/CD).
2. AI agent writes handoff documentation (README, runbook, security notes).
3. AI agent schedules demo/walkthrough with client.
4. Operator joins demo (optional) or reviews recording.

### Phase C5 — Close
1. AI agent sends final invoice (50%).
2. AI agent asks for testimonial + permission to publish case study.
3. Operator approves case study draft before publishing.

**Decision gates:** Operator approves spec/threat model, code review, and final delivery. AI does the build.

---

## Workflow D — Retainer & ongoing support

Trigger: Client on monthly retainer

1. **Monthly invoice** — 1st of month: AI agent generates and sends invoice via Stripe.
2. **Health check** — Weekly: AI agent runs agent/eval monitoring, checks for errors, security anomalies, dependency updates.
3. **Summary report** — Weekly: AI agent emails client a one-page health summary.
4. **Quarterly optimization** — AI agent proposes improvements (new prompts, model upgrades, new editor commands).
5. **Operator review** — Operator reviews quarterly proposals; approves or declines.

---

## Workflow E — Operations (back office)

| Task | AI agent action | Human action |
|------|----------------|--------------|
| Invoices | Generate + send via Stripe | Approve unusual charges |
| Expenses | Categorize + log | Monthly review |
| Taxes | Prepare estimates + forms | File with CPA (quarterly/yearly) |
| Contracts | Draft SOWs, NDAs, MSAs | Review + sign |
| Customer support | Draft replies to common questions | Escalate complex issues |
| Content | Draft blog posts, LinkedIn updates | Review + publish |
| Ads | Draft copy, suggest optimizations | Approve campaign changes |

---

## Tools used by AI agents

- **Code/build:** GitHub + CI/CD (GitHub Actions), AI coding agents
- **Writing:** AI model for copy, proposals, emails, blog posts
- **Scheduling:** Calendly
- **Payments/invoicing:** Stripe
- **E-signature:** DocuSign / HelloSign
- **CRM/notes:** Notion or HubSpot
- **Email:** Google Workspace (AI drafts, operator sends)
- **Monitoring:** App logs + error tracking (Sentry or similar)

---

## Decision gates (where the human must act)

1. Approve discovery call booking
2. Approve SOW scope and price before sending to client
3. Approve technical spec + threat model
4. Approve code review / security findings before delivery
5. Approve final delivery and case study
6. Approve quarterly retainer proposals
7. Approve ad spend changes and major expenses

Everything else runs through AI agents.

---

## Implementation checklist

- [ ] Set up private GitHub org with branch protection
- [ ] Configure CI/CD pipeline (lint, test, deploy)
- [ ] Set up Calendly booking page
- [ ] Set up Stripe + invoicing templates
- [ ] Set up DocuSign/HelloSign for e-signatures
- [ ] AI agent loads this SOP document and can execute Workflows A–E
- [ ] Operator reviews and approves each decision gate as it arises
- [ ] Run one design partner through the full workflow to validate
