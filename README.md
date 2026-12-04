# SignatureGate-Appsmith

Current version: **1.3.0**.

SignatureGate-Appsmith is the maintained operator interface source for SignatureGate. It provides the screens that staff use to find participants and organizations, complete intake, manage agreements, review contributions and reconcile operational cash deposits.

This repository owns how those workflows are presented and connected in Appsmith. The companion [SignatureGate](https://github.com/RayzorDuff/SignatureGate) repository owns their shared domain rules, PostgreSQL schema and external workflow contracts, and packages the generated application export. Read its [User guide](https://github.com/RayzorDuff/SignatureGate/blob/main/docs/USER_GUIDE.md) for operator tasks; this repository focuses on UI source, configuration, validation and maintenance.

## A connected administration interface

The interface presents Directory and Individual/Company Profiles, Participant and Contributor operations, practitioner assignment/storage scope, Intake, Agreement Templates, Cash Deposits, Reports, Audit Log and terminology administration. Configured display labels coexist with stable page and API identities.

Permission-aware navigation helps staff reach authorized work, but menu visibility is not the security boundary. Canonical account, role, assignment and resource checks remain in the backend. A company, Contributor, Participant and staff appointment are distinct concepts; the UI must not collapse them because they share a contact value.

Current interface behavior includes guarded request recovery, scoped agreement and inventory-location selection, anonymous contribution preservation and contribution/capacity reporting. A success message for enrollment, paper upload or deposit does not establish external signing, document review, inventory ownership or accounting completion. [SignatureGate's current contracts](https://github.com/RayzorDuff/SignatureGate/blob/main/docs/SPEC.md) define those boundaries.

## Source that preserves application identity

Appsmith Git source stores pages, queries, JS collections, widgets and native identity metadata. Shared navigation and labels have deliberate source registries and generators. Both saved/published behavior, startup declarations and datasource aliases matter; replacing a page or wholesale merging a divergent development application can lose more than its visible layout.

The synchronized backend package is generated from two reviewed exact commits: UI source and the approved production descriptor baseline. The provenance record explains the artifact's origin. Saved database hosts, credentials and actual deployed revision remain private Appsmith state, not facts proved by a descriptor or Git checkout.

These documentation changes do not alter runtime source, regenerate the packaged export or repin provenance. A later documentation-only HEAD need not replace the source commit recorded for identical released runtime definitions.

## Get started

Use [Getting started](GETTING_STARTED.md) to choose a source-review or isolated application path. [INSTALL](INSTALL.md) explains Appsmith Git/import setup and its backend prerequisites. A separately installed Appsmith service is required; this repository is not a standalone application server or infrastructure installer.

[Development](docs/DEVELOPMENT.md) covers the locked local checks and source-generation workflow. [Operations](docs/OPERATIONS.md) covers private datasources and identity-preserving promotion. [RootedOps](https://github.com/RayzorDuff/RootedOps) owns shared hosting, routing, backup and recovery.

Start from the [documentation index](docs/README.md) for current maintenance guidance, [Contributing](CONTRIBUTING.md) and [AGENTS](AGENTS.md) for changes, and the root [Changelog](CHANGELOG.md) and [release index](releases/README.md) for milestones. Original planning and acceptance records are indexed at greater depth rather than competing with current instructions.

## License and dependencies

The interface depends on Appsmith and the compatible SignatureGate backend. The repository has no standalone license file at this baseline; use the project's SignatureGate GPL licensing context and obtain clarification before treating an absent UI-specific notice as a different license grant. Third-party tools retain their own terms.
