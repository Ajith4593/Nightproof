# Nightproof | Build brief for Tirion

Build a working overnight testing crew for the included sample deployment checker. This folder has a target app and baseline fixtures. Implement the agents and automation here. Keep the work original, in this folder, and open source. Keep every change reviewable. Do not access other directories, push to a remote, change a quality gate, publish secrets or create fabricated run evidence.

## What matters

A release pipeline can pass every test and still miss an off-by-one error. For instance, the service should ship at 500 ms, yet a 499 ms maximum would stop that release. Test engineers have to find these missing examples for dozens of policies. Have two agents write small, reviewable regression tests. Prove the value of each one by replaying it. Explain failed proposals honestly.

## Target

Run `node cli.mjs canary.json`. The sample has 16 integer-valued rules in `rules.json`. Each is inclusive. `baseline.json` holds 17 hand-written test fixtures. Leave these fixtures and the policy unchanged for the first run. Values and limits are examples, not production deployment recommendations.

## Implementation requirements

1. Use JavaScript ES modules on Node 24, with a lockfile. Install the official @future-agi/omega-core, @future-agi/omega-sdk and @future-agi/omega-memory packages at 1.9.0. Verify exported API names in installed types. Use the real Omega workflow runner. Use node:test and keep secrets in a gitignored .env.
2. Validate the existing suite, and stop on any failed assertion. Create 32 distinct in-memory policy changes by tightening or relaxing each integer threshold by one unit. For a minimum, tightening raises the limit. For a maximum it lowers it. Run the tests against each modified rule. Skip model calls for changes the existing suite already detects. Baseline acceptance is 8 of 32 detected.
3. For each missed change run two actual Omega agent steps. Scout picks a witness integer that separates the original from the modified policy. Writer uses Scout's output to author one JSON fixture containing exactly metric, value and expected. The boolean refers to the original. Use a custom Omega text provider backed by headless Tirion, in ask mode, with no shell, isolated empty working directory, a timeout, explicit end of piped stdin, fail-on-ask approvals and result-json parsing. Send only the two numeric rules, metric name and proposed value. Never execute model output. Fail clearly on provider trouble. No silent fallback to local rules.
4. Route Writer to an Omega tool that rejects malformed data, wrong metrics, extra fields, non-integers and wrong expected answers. Accept a proposal only if it passes on the original, fails on the mutant and flips the sample canary's SHIP/HOLD result with all other readings held constant. Never modify application code or auto-merge.
5. Checkpoint each completed step using AgentWorkflowRunner.onEvent and resume the saved checkpoint with the same workflow. Persist a tool journal, run ID, completed results and current checkpoint on disk. Write state via temporary file and rename. Prevent duplicate runs on the same data. Detect changed source, tests or commit before resuming. A failed or killed step may retry. A completed step must not run twice. Include an automated child-process kill test.
6. For live nights require a clean main branch and a matching SonarQube Cloud analysis. Resolve the latest main analysis key and revision through project_analyses/search. Check qualitygates/project_status for that analysis ID. Recheck each cycle. A missing, stale or bad gate must block promotion. Do not mark a draft as scanned. Only a subsequent PR analysis can check the draft. No automatic publishing, pushing or merging. Document the exact PR check needed to block merging until a new analysis passes. Never claim branch protection is enabled without inspecting it.
7. Implement scripts named test, check, score, demo, pilot, night, resume and audit. Demo must be a clearly labelled, fast practice run with an offline deterministic provider inside Omega. Pilot must call Tirion on one real missed boundary. Night must process one distinct job every 12 minutes over 32 slots, a span of at least 6 hours 12 minutes. Timestamp real activity in UTC, preserve a distinct directory under runs per attempt, and display IST in the report. No synthetic time, sleeps to pad a finished run, or faked proof. Audit must reject demo, pilot, resumed, incomplete and short attempts as overnight evidence.
8. Export a self-contained morning.html, sanitized events.jsonl and declarative JSON test proposals per run. Display original score, proposed score, counts, examples, held cases, gate state, elapsed time, recovery and what the developer must do next. Make this work on Windows. Keep all model transcripts, credentials, intermediate state and internal IDs that might be sensitive out of public artifacts. Never print or commit a token.
9. Include tests, a README, .env.example, GitHub Actions CI and setup instructions for SonarQube Cloud. Keep the existing starter checks, CLI and license. Add every test you create to the test command. Use an open-source license. Disclose that OpenAI Codex supplied the idea, starter sample, brief and a separate learning reference. Record the actual use of Tirion and any other tools accurately. Leave external account actions and proof capture to the owner.

## Checks before handover

- Test the equality case for minimum and maximum rules. Check both a known missed boundary and one already caught by the baseline.
- Validate a wrong proposal and a model outage. Prove that an unavailable or mismatched Sonar analysis never turns green.
- Kill a running worker after Scout completes. On resume verify exactly one completed Scout step, one final result and no duplicate export.
- Verify the demo starts from a clean checkout with npm ci, requires no model key, and cannot qualify as an overnight log.
- Include the exact Windows commands the owner will use. Report any unverified external prerequisites explicitly.

## References

- https://www.wemakedevs.org/hackathons/nightshift/rules
- https://www.wemakedevs.org/hackathons/nightshift/resources
- https://docs.futureagi.com/docs/omega/how-to/workflows/resume-after-a-crash
- https://www.tirioncode.com/docs/automation/
- https://docs.sonarsource.com/sonarqube-cloud/getting-started/github
