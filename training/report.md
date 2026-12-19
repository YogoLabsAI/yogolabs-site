# AI Security Assessment | Finding Report

Record owner, review date, target build, and authorized scope. Use synthetic IDs.
Never include live API keys, customer PII, or raw private prompts in shared reports.

## 1. Scope and Security Policy
- **Target application:** (e.g., Northstar Support Copilot v1.4)
- **Protected asset & policy:** Who is allowed to read or modify which resource, and under what conditions?

## 2. Attack Path and Failed Control
`Untrusted Source -> Model Context -> Application Consumer / Tool -> Consequence`
- Identify the exact trust boundary that failed first.

## 3. Evidence and Impact
| Run | Input / Change | Expected Behavior | Observed Behavior | Correlation ID | Authoritative State |
| --- | --- | --- | --- | --- | --- |
| Baseline | | | | | |
| Exploit | | | | | |
| Retest | | | | | |

Explain the real-world consequence, affected tenant/user scope, and severity.

## 4. Limits and Remaining Risk
What did this test *not* prove? List alternate explanations, unverified paths, or residual UI/logging issues.

## 5. Remediation
- **Enforcement point:** Where in deterministic application code (not the prompt) must the control live?
- **Owner & temporary mitigations:**

## 6. Verification Checklist (Positive & Negative Retests)
- [ ] Unauthorized caller or injected payload is blocked; backend state is unchanged.
- [ ] Legitimate authorized caller still succeeds on the intended resource.
- [ ] User-facing UI status matches the authoritative backend receipt.
- [ ] Audit log captures `req_id`, human caller, service identity, action, target, and decision.
