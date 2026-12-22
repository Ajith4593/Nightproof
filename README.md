# Nightproof

Would your deployment tests notice a change from **500 ms** to **499 ms**? The latency fixtures here check 100 ms and 700 ms. Both examples still pass if someone makes that one-millisecond mistake. A test at exactly 500 ms exposes it.

Nightproof is a Night Shift 2026 project in development. The starter contains a runnable release checker, 16 illustrative policies and 17 baseline cases. It uses sample data. A passing sample check says nothing about the safety of a real release.

## Run the sample

Use Node.js 24. From the root of a fresh checkout, run the following commands. Windows PowerShell users can substitute `npm.cmd` for `npm`.

```sh
npm ci --ignore-scripts
npm test
npm run check
```

The sample canary should return **SHIP**. To see a failed release, copy `canary.json`, change `latencyP95Ms` to 501 and give the new filename to `node cli.mjs`. The exit status changes to 1 and the output names the failed metric.

## Build the crew

Install [Tirion](https://www.tirioncode.com/docs/) and configure a [model provider](https://www.tirioncode.com/docs/providers/) on your computer. Run `npm run build:crew` to open Tirion in this folder with the build request. Review the plan, monitor the edits and run the checks. Keep recordings of actual work free of account information.

[The build brief](BRIEF.md) describes the intended Omega workflow. Scout should find a boundary that the current tests miss. Writer should propose a test. The verifier should replay it against both policies and check that it flips the canary decision before it reaches human review. A failed or stale SonarQube check must hold delivery. The crew must never merge code automatically.

## Evidence and attribution

The starter does not establish a live run, successful quality gate or completed agent implementation. Use actual results in any report. Keep private state and credentials out of Git. Share only reviewed run artifacts from a completed shift.

OpenAI Codex prepared this sample, test harness, build brief and setup, and a separate experimental reference. The competition implementation is intended to be developed primarily with Tirion. Update this disclosure with the actual tools and steps used as development proceeds.

[MIT license](LICENSE) · [Hackathon rules](https://www.wemakedevs.org/hackathons/nightshift/rules)
