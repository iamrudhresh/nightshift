# Night Shift · Shared CI failures

Find pull requests blocked by the same failing check on their target branch. The morning review links reviewers to the original checks so they can investigate one possible upstream defect before assigning duplicate work.

## Run

Install Node.js 22.18 or newer and the GitHub CLI. Authenticate gh with read access to the target repository, checks and Actions logs. From the repository root run the following commands.

~~~sh
npm ci
npm start
~~~

The default target is future-agi/omega. To choose a repository, copy .env.example to .env and set TARGET_REPO to owner/repository. Run one process per checkout. Use npm run watch for approximately six hours of collection with fifteen minutes between cycles.

## Reading the results

Open runs/morning.md. Each group links to a failing base check and one or more PR checks. Match candidates share the base commit, check application, check name, file, line and diagnostic. Generic exits are excluded from matching. The docs-outputs adapter also reads Markdown output mismatches from accessible GitHub Actions logs. A match needs reproduction before assigning a cause.

The workflow samples ten recently updated open PRs, up to 100 check runs per commit, five failed jobs per commit and 30 annotations per job. It excludes changed or closed PRs at review time. Missing annotations, unavailable logs and checks on synthetic merge commits can hide failures. This is a read-only collector. It does not execute contributor code.

## Resume

Restart npm start from the same checkout after interruption. Omega checkpoints and per-PR results live under .state/ by repository. The active batch loads completed records from disk. Interrupted reads may repeat. The runner can warn about a missing tool journal. It performs no remote writes. Inspect runs/collection.jsonl for timestamps, pinned commits, progress and resume events. A new watch invocation starts a new time window.

## Test, quality gate and CI

~~~sh
npm test              # unit tests
npm run test:coverage # test coverage, written to coverage/lcov.info
~~~

GitHub Actions (.github/workflows/ci.yml) runs the tests on every push to main and every pull request. SonarQube Cloud analyses the repository with Automatic Analysis, which supplies the quality gate. Automatic Analysis does not import test coverage, so coverage is checked locally with npm run test:coverage.

## Unattended run and pull-the-plug test

1. Copy .env.example to .env, authenticate gh, then run scripts/long-run.sh. It records a long-run-start line and runs npm run watch for 6.5 hours (WATCH_HOURS overrides this). Do not type into the session while it runs.
2. The log is runs/collection.jsonl. A separate interruption test is recorded in the same file: kill the process mid-cycle (taskkill or kill -9), start npm run watch again from the same checkout, and look for a resume event followed by complete.
3. Commit runs/collection.jsonl and runs/morning.md after the run. runs/smoke-2026-12-19.jsonl is a short development check, not the qualifying run.

## Competition status

AI tools used besides Tirion: OpenAI Codex (research and the initial collection workflow) and Claude Code (unit tests, CI and SonarQube configuration, documentation). The investigator and reviewer agents, built with Tirion, and the qualifying six-hour log are tracked in the submission checklist below and are not claimed until they exist.

- [x] Public repository, MIT license, README
- [x] Unit tests and CI workflow
- [x] SonarQube Cloud quality gate passing on main
- [ ] Tirion-built agents running on Omega
- [ ] Six-hour unattended log committed
- [ ] Pull-the-plug recovery recorded
- [ ] Demo video

[Proposal](research/PROPOSAL.md) · [Event](https://www.wemakedevs.org/hackathons/nightshift) · [SonarQube Cloud](https://sonarcloud.io/dashboard?id=iamrudhresh_nightshift) · [MIT license](LICENSE)
