# Night Shift 2026 · Problem statement

Developers lose time investigating failures that appear on several pull requests at once. A broken shared branch can make unrelated changes look responsible. Fixing each branch independently wastes review time and can hide the original defect.

**Proposed challenge** — Given a queue of failed checks, determine which failures already occur on the target branch, which appear only with a proposed change, and which cannot be reproduced reliably. Prepare one reviewable repair for a confirmed common defect and show exactly which checks it restores. Leave uncertain cases for a person with enough evidence to decide.

## Official brief and eligibility

The [event](https://www.wemakedevs.org/hackathons/nightshift) lets entrants choose the recurring developer task. The PR focus above is our proposal. The official goal is a trustworthy team of agents that handles the task overnight and recovers after interruption.

- Every member registers. Enter solo or with up to three teammates, one team per person. Follow the [conduct policy](https://www.wemakedevs.org/coc).
- Build the project, repository, agents and SonarQube project during December 17 at 00:01 through December 23 at 23:59 IST, 2026. Results are expected in early January 2027.
- Use personal equipment, time and permitted code. Exclude employer materials. Use Tirion as primary coding tool and disclose other assistants including Codex research in the README. Run the agents on Future AGI Omega.
- Publish a new open source GitHub repository with license, setup, usage, recovery instructions and no secrets. Pass the unchanged event SonarQube Cloud gate on main and supply the project URL.
- Provide a timestamped log covering six consecutive hours without intervention. Answering a prompt counts as intervention. Record a separate genuine interruption and restart. Judges may reproduce recovery themselves.
- Submit the repo, gate link, log, video of at most three minutes and sponsor feedback form on WeMakeDevs. Show Tirion building, Omega working and actual recovery. Recycled projects, staged demos and fabricated logs disqualify entries.

## Event archive

The five public tabs are saved as original HTML and searchable text with links in [research/archive](research/archive). Text extraction may flatten layout. The original HTML is authoritative for formatting. Third party sites and signed-in forms are outside the event snapshot.

| Official tab | Local reading copy |
|---|---|
| [Overview, prizes, scoring and FAQ](https://www.wemakedevs.org/hackathons/nightshift) | [Overview](research/archive/source.txt) |
| [Judges](https://www.wemakedevs.org/hackathons/nightshift/judges) | [Panel, employers and profiles](research/archive/judges.txt) |
| [Schedule](https://www.wemakedevs.org/hackathons/nightshift/schedule) | [Dates](research/archive/schedule.txt) |
| [Rules](https://www.wemakedevs.org/hackathons/nightshift/rules) | [Nine rules](research/archive/rules.txt) |
| [Resources](https://www.wemakedevs.org/hackathons/nightshift/resources) | [Tools, recipes and support](research/archive/resources.txt) |

See the [project proposal](research/PROPOSAL.md) for the evidence, alternatives and execution plan.
