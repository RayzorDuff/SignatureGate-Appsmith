# Getting started

For operator instructions use the [SignatureGate User guide](https://github.com/RayzorDuff/SignatureGate/blob/main/docs/USER_GUIDE.md). For UI source review, obtain this repository and the compatible SignatureGate backend as sibling checkouts. Never connect a development application to operational data to make a test pass.

## Review source locally

Use Node.js 22 or later and Python 3. The private package version 0.0.0 describes the test harness, not the application VERSION. From this checkout:

```bash
npm ci --ignore-scripts
npm test
```

The locked PGlite dependency exercises synthetic SQL/controller cases. The source runner also needs the sibling SignatureGate scripts/schema; `--schema` overrides the SQL schema input, not all sibling script dependencies. `npm run test:source` skips dependency-backed SQL checks, while `npm run test:sql` runs those fixtures alone. These commands make no live Appsmith, Docker, database or external integration call.

Read [Architecture](docs/ARCHITECTURE.md) and inspect an existing page/action/collection with its navigation and startup declarations. Do not run a repair/generation utility blindly to clean a documentation diff.

## Explore an application

Follow [INSTALL](INSTALL.md) for a private Appsmith workspace, separately initialized backend, account ownership/roles and actual datasource verification. A Git clone does not launch an Appsmith application, configure saved secrets or prove production binding. Use a dedicated synthetic test app and verify integration destinations before executing an action.

Documentation-only changes need no production Git pull/Deploy or new export. [Operations](docs/OPERATIONS.md) explains the deliberate runtime promotion path and [Troubleshooting](docs/TROUBLESHOOTING.md) records remaining limits.
