# One fix for several failing pull requests

**Decision, December 19** — Pursue shared failure diagnosis if a permitted repository yields two reproducible failures with a common base today. Otherwise ship the single PR version below. The existing README describes a tech debt crew, but src was empty at inspection. Treat it as a plan. The public GitHub search for iamrudhresh/nightshift returned zero PRs. Finding a suitable target is the first dependency.

## Why this direction

Imagine three red PRs. Two fail the same date parsing assertion on the current target branch too. The third fails a new validation check. A maintainer needs to know where to fix the parser and whether the validation change needs independent review. A useful report links to one candidate repair and shows the outcome of applying it to each proposed merge. This is an illustrative scenario, never evidence for submission.

| Approach | Evidence a judge can inspect | Main risk |
|---|---|---|
| Shared failure repair | One patch, before and after results for each affected merge, one unrelated failure left visible | Multiple real failures may be hard to source |
| Single PR regression repair | Same check on base, proposed merge and corrected merge, with Sonar analysis | Closest to existing CI assistants |
| Repair stale examples | Execute README examples against the installed API and verify corrected snippets | Documentation edits may provide little Sonar evidence |
| Flaky test investigation | Repeated runs with recorded seeds and failure rates | A short green streak gives weak evidence |
| Generic Sonar cleanup | Closed issue and green gate | Easy to reproduce and already common |

## What exists

The [repository index](repositories.md) covers 823 distinct public results. GitHub repository searches used **tirion omega in:readme**, **nightshift in:name** and **night-shift in:name**, each filtered by **created:>=2026-12-17**. Saved pages in archive contain the raw metadata. Search order changed during collection. Results include unrelated projects and exclude private, unindexed and differently named work.

The [screen](screen.json) records repository, decoded character count from up to 300 KB of default branch README.md, both tool names, a narrow debt pattern, flaky, pull request, possible cross-PR wording, base branch or SHA, and merge-base. Zero length means unavailable or empty. Of 770 readable files, 287 named both tools, 94 of those mentioned pull requests and 34 mentioned flaky. These are mentions, not verified features or official submissions. Ignore the narrow debt flag because it misses ordinary spelling. A separate name and description search found 34 debt matches across 823 candidates. Three apparent cross-PR matches were false positives on inspection.

| Project | Publicly described overlap | Design implication |
|---|---|---|
| [Tech debt crew](https://github.com/sandirumput/nightshift-techdebt-crew) and [another crew](https://github.com/fulinjie1997-code/nightshift-techdebt-crew) | Sonar cleanup via Tirion and Omega | The current README pitch alone will be hard to distinguish |
| [Dawnproof](https://github.com/sudeepreddygowni/dawnproof) and [Overnight Guard](https://github.com/sharmadipali243-ux/overnight-guard) | CI repair, PR triage and verification | Lead with evidence across several branches |
| [NightOps](https://github.com/Manav9547/nightops) and [Aftershock](https://github.com/bishalbera/aftershock) | Verification and recovery around saved work | Demonstrate recovery at the moment a duplicate could be created |
| [Crucible](https://github.com/janitestkr-collab/nightshift-crucible) | Checks analysis identity and branch drift | A green badge alone is insufficient |
| [Auto PR Fixer](https://github.com/chrischangcode/auto-pr-fixer) and [PR Autofix](https://github.com/trained-assist/pr-autofix) | Existing automated CI repairs using other models | Measure duplicate work avoided and expose unresolved failures |

GitHub search found 61 open [Omega PRs](https://github.com/future-agi/omega/pulls) and zero open results for tirioncode/tirion at capture. These are search snapshots. Volume does not establish failure or permission to modify anything. Use upstream records for read-only discovery. Run repairs in a personal project or authorized fork. Keep the competition repository new.

## What to build with Tirion

1. **Omega investigator** reads open PRs and failed GitHub checks in one trusted Node repository. Pin base and head commits, runner version, lockfile, test command and check identity. Group candidates by test name, normalized assertion and first relevant stack frame. Similar messages are clues only.
2. Recreate each proposed merge in an isolated checkout. Run the same check twice on the pinned base and each merge under matching conditions. If only the merge fails, inspect the head separately to distinguish a branch failure from integration trouble. If results disagree, a merge conflicts or infrastructure is unavailable, defer with the evidence. Never run arbitrary fork code with credentials.
3. **Omega repair agent** reads relevant Sonar findings and sends one bounded task to headless Tirion for the common base defect. Restrict the diff to the implicated source files. Reject edits to tests, workflows, scanner settings or suppression rules. Allow one retry with specific verifier feedback.
4. **Verifier** reruns the original test on the repaired base and on every freshly reconstructed merge containing the patch. Run the full suite on the candidate. Count a restored check only where the original failure was observed and now passes. Report other failures separately. A local replay cannot establish that a live PR has turned green.
5. Publish at most one draft on the permitted fork per defect. Require a matching candidate analysis and passing Sonar gate before recommending review. Missing, pending or stale analysis stays pending. Recheck branch tips and invalidate obsolete results. Leave merge approval to the maintainer. Keep the event repository main gate separately visible.

Persist the run ID, pinned commits, task key, attempts, artifact paths, patch digest, draft URL and analysis ID after each step. Before publishing, save intent with a deterministic branch name. After restart, look up that branch and existing draft before retrying. Stop during the wait for analysis and show the same draft ID after recovery. Document the exact restart command for judges.

## Integration choices

- Follow the [official resource list](archive/resources.txt). Use Omega recipes 39 and 41 for recovery and scheduling, 45 and 46 for handoffs and verification, and 52 for supervising the CLI. Retain the installed @future-agi packages. Keep a durable queue and poll for new commits and analyses with backoff.
- [Headless Tirion](https://www.tirioncode.com/docs/automation/) accepts `tirion --prompt`. Capture exit status, stdout and redacted stderr separately. Resolve permissions before the unattended window. An unanswered request should defer that job.
- [Tirion MCP](https://www.tirioncode.com/docs/mcp/) can expose selected tools via `/config mcp-servers`. Use [SonarQube MCP](https://docs.sonarsource.com/sonarqube-mcp-server/) for issue context if available. Keep GitHub checks and final gate decisions deterministic. The Sonar documentation download returned 403, so specific MCP tool names and permissions remain unverified.
- [Local models](https://www.tirioncode.com/docs/local-models/) via Ollama or LM Studio are optional. Use one for grouping or summarization if it handles the workload. Keep exact pass decisions in code. Avoid adding a model switch during the recorded run.

## How to compete

The [scorecard](https://www.wemakedevs.org/hackathons/nightshift#judging) awards 70 points across the sponsor tools and their integration. Integration breaks ties. The [panel](archive/judges.txt) spans engineering, data, cloud and founders. Make the decision understandable from one screen.

| Points | Proof to capture |
|---|---|
| 25 Tirion and Sonar | Tirion building the actual workflow, a real issue before and after, passing main gate |
| 25 Omega | Visible handoff, six consecutive unattended hours, interrupted job resumed without duplicating work |
| 20 integration | Omega sends evidence to Tirion and acts on the resulting Sonar decision |
| 20 trust | Show a declined fix, branch drift handling and links to original evidence |
| 10 demo | Show the outcome first and reproduce recovery within three minutes |

**December 19–20 IST** — Secure a target and reproduce failures before building UI. If no shared defect reproduces, take one real regression through the same comparison and gate. Capture Tirion development footage immediately. Confirm the analysis can identify the candidate commit.

**December 21–22** — Run overnight with real queued work, bounded retries and scheduled rechecks. Log UTC timestamps, actions, outcomes and idle periods honestly. Reserve a second night for recovery. Record the interruption separately from the continuous run.

**December 23** — Check public links and submit before 23:59 IST. In the video use 0–20 seconds for the morning decision, 20–50 for Tirion development, 50–95 for Omega and the failing comparison, 95–135 for interruption and recovery, 135–165 for replay and Sonar, and 165–175 for the six-hour log and human decision.

The morning report should open with what needs approval. Show affected PRs, base result, original merge result, patched result, remaining blockers and evidence links. Distinguish observed checks from predictions. Target the $1,500 combined prize and separate morning report bonus. Optional social entry requires both X and LinkedIn posts tagging all three organizers and both URLs submitted. The Omega star draw is separate.
