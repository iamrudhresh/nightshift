# Night Shift: Tech Debt Crew

Built for the WeMakeDevs Night Shift hackathon (Dec 17-23, 2026) with Tirion (Sonar) and Omega (Future AGI).

Overnight, two Omega agents clear safe SonarQube issues in a target repo:

1. **Triager** reads open SonarQube Cloud issues and picks the low-risk ones.
2. **Fixer** hands each issue to Tirion (`tirion --prompt`) on its own branch, opens a PR, and waits for the SonarQube quality gate. A PR is only marked ready when the gate passes.

Progress is saved to `.state/` after every step, so a restarted process resumes from its last saved step. Every step is written to a timestamped log in `runs/`.

## Setup

Requires Node.js 22.18 or later.

```sh
npm install
cp .env.example .env   # then fill in the values
```

Tools used (install separately):

- Tirion: https://www.tirioncode.com/docs/
- Omega CLI (optional): `npm i -g @future-agi/omega`, then `omega setup`
- SonarQube Cloud project for this repo: https://www.sonarsource.com/products/sonarqube/cloud/signup-free/

Only `@future-agi/omega-*` packages are used. Never install anything from the `@omega` scope.

## Run

```sh
npm start        # run once
npm run tick     # run when due (call from cron / Task Scheduler)
npm test
```

## Pull-the-plug test

Kill the process mid-fix, then start it again. It continues from the last saved step and does not redo finished issues. Logs are in `runs/`.

## Status

Scaffold only. Agents are built with Tirion during the hackathon.

## License

MIT
