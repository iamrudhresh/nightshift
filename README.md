# Night Shift · Shared CI failures

[![CI](https://github.com/iamrudhresh/nightshift/actions/workflows/ci.yml/badge.svg)](https://github.com/iamrudhresh/nightshift/actions/workflows/ci.yml)
[![Quality gate](https://sonarcloud.io/api/project_badges/measure?project=iamrudhresh_nightshift&metric=alert_status)](https://sonarcloud.io/project/overview?id=iamrudhresh_nightshift)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Find the pull requests that are failing for a reason that is not their fault: the same check, file and line already fail on their base branch.

**[Demo video](https://youtu.be/oIrw5GHRc3o)** · **[Demo video](https://youtu.be/oIrw5GHRc3o)** · **[Live morning review](https://nightshift-review-two.vercel.app)** · [Full report](runs/morning.md) · [Run log](runs/collection.jsonl) · [SonarQube Cloud](https://sonarcloud.io/project/overview?id=iamrudhresh_nightshift)

## What it found

On 23 December 2026, against ten open pull requests on `future-agi/omega`, the collector reported eight shared failure candidates across pull requests #368, #839 and #824, each also failing on the base branch. A candidate is not a proven cause: reproduce it before changing code.

## How it works

~~~mermaid
flowchart LR
  A[Open pull requests] --> B[collect_checks<br/>head and base check runs]
  B --> C[review_checks<br/>fingerprint and match]
  C --> D[runs/morning.md]
  D --> E[Static page on Vercel]
  B <-.-> S[(.state checkpoints)]
~~~

Two Omega tool steps run in a checkpointed workflow. A failure matches when the base commit, check application, check name, file, line and diagnostic are all equal. Generic "exit code 1" messages are never matched. The `docs-outputs` adapter also reads Markdown output mismatches from Actions logs.

It is read-only: it calls the GitHub API through `gh`, performs no remote writes and never runs contributor code.

## Run it

Needs Node.js 22.18 or newer and an authenticated GitHub CLI.

~~~sh
npm ci
npm start            # one cycle
npm run watch        # repeats every 15 minutes (WATCH_HOURS, default 6)
npm run build:site   # refresh web/data.json for the page
~~~

The default target is `future-agi/omega`. To change it, copy `.env.example` to `.env` and set `TARGET_REPO=owner/repository`. Run one process per checkout.

## Pull the plug

Kill the process mid-cycle, then start the same command from the same checkout. The active batch and Omega checkpoint are loaded from `.state/`, finished pull requests are not fetched again, and `runs/collection.jsonl` records a `resume` event. Reads that were interrupted may repeat, and Omega warns that it has no durable tool journal. That is safe here because every step only reads.

## Tests and quality gate

~~~sh
npm test
npm run test:coverage
~~~

GitHub Actions runs the tests on pushes to `main` and on pull requests. SonarQube Cloud Automatic Analysis supplies the quality gate. It does not import coverage, so coverage is measured locally.

## Limits

- Samples ten recently updated open pull requests, 100 check runs per commit, five failed jobs per commit and 30 annotations per job.
- Missing annotations, unavailable logs and checks on synthetic merge commits can hide failures.
- There are no language model agents and no automatic repairs. The planned investigator and reviewer agents were not built.
- The committed run log covers 52 minutes (4 cycles, no errors) on 23 December, not the six hours the hackathon asks for.
- `runs/smoke-2026-12-19.jsonl` is an earlier development check.
- `runs/pull-the-plug.jsonl` is a real kill and restart on 23 December: killed with `kill -9` after three pull requests, then resumed and completed the other seven.

## Tools used

Omega (workflow runtime) and SonarQube Cloud. AI assistance: OpenAI Codex (research and the initial collector) and Claude Code (tests, CI and SonarQube setup, documentation and the report page).

Built for the WeMakeDevs [Night Shift](https://www.wemakedevs.org/hackathons/nightshift) hackathon. [Proposal](research/PROPOSAL.md) · [MIT license](LICENSE)
