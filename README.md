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

## Competition status

Codex assisted with research and implemented this collection workflow. It uses Omega tool steps. The planned Tirion-built AI agents, repair verification and qualifying unattended agent run remain outstanding. Collection logs alone do not demonstrate those requirements.

[Proposal](research/PROPOSAL.md) · [Event](https://www.wemakedevs.org/hackathons/nightshift) · [SonarQube Cloud](https://sonarcloud.io/dashboard?id=iamrudhresh_nightshift) · [MIT license](LICENSE)
