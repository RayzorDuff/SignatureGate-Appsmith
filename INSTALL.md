# Set up the SignatureGate interface

Provision Appsmith through [RootedOps](https://github.com/RayzorDuff/RootedOps/blob/main/INSTALL.md) or your own reviewed private hosting. Initialize the compatible backend using [SignatureGate INSTALL](https://github.com/RayzorDuff/SignatureGate/blob/main/INSTALL.md). This repository does not initialize services, create production accounts or migrate a database.

Reviewed deployment records identify Appsmith Community 2.4.2, PostgreSQL 16.13 and n8n 2.16.1; these are observed versions, not a blanket compatibility guarantee for later images. Preserve actual versions/digests and native source identities. Sign-in/workspace permission and canonical backend account/roles are separate setup tasks.

## Choose Git source or packaged import

For an established Git-connected application, use its reviewed production-bound branch through Appsmith's supported pull/Deploy path, preserving application identity. `master` is production-bound source; `chatgpt_development` carries divergent test bindings. Do not wholesale merge or bind development source to production. Preserve unsynchronized editor changes before any pull.

For a fresh isolated import, SignatureGate's complete packaged JSON and provenance are the reviewed artifact. Partial page import can omit datasource/library/dependency identities. Do not generate a new JSON from a moving branch to bypass packaging review, and do not hand-edit the backend artifact.

Source-only documentation changes neither require Deploy nor invalidate existing runtime provenance. If a runtime change needs packaging, use SignatureGate's exact-pin preparer and two clean worktrees described in [Operations](docs/OPERATIONS.md); generation and production publication remain separate actions.

## Configure actual saved bindings

Map PostgreSQL to the verified target and restricted application principal. Inspect `current_database()`, `current_user`, server version and effective privilege flags through the actual Appsmith datasource privately. Test databases/principals remain test-only; fixture-owner/DDL credentials do not belong in normal application actions. A datasource alias, Git descriptor or environment-looking hostname is not proof of live destination.

On a shared RootedOps Docker network, the existing N8N datasource normally uses `http://n8n:5678` with existing action paths unchanged. Verify reachability from the actual calling container first. NocoDB private/public aliases require per-action review; do not rewrite browser URLs, OAuth callbacks, public QR links or third-party destinations into Docker DNS. Existing Header Auth/credentials must survive.

`config/internal_service_routing.json` and the read-only audit report desired non-secret routing and explicitly do not verify saved live bindings. Git Sync alone does not apply datasource base URLs. Do not invent unsupported descriptor fields or new Appsmith service datasources for RootedOps-owned backend integrations.

## Verify before writes

Cold-load Directory, role-allowed and denied pages, selected-profile/deep-link behavior and startup declarations. Review signer/storage/ERP modes and both controller/API fallback where relevant. New paper uploads use NocoDB; historical Drive links remain. An initialized page, successful export or source test does not establish file-picker/camera behavior, storage retrieval, external signing or accounting.

Before authorized promotion preserve published/editor state, workspace/application IDs/URL, private bindings, native identities and rollback source. Stop if import recreates the app. Follow [SignatureGate upgrading](https://github.com/RayzorDuff/SignatureGate/blob/main/docs/UPGRADING.md) for backend dependencies and [RootedOps recovery](https://github.com/RayzorDuff/RootedOps/blob/main/docs/operations/backup-and-recovery.md) for hosting. No deployment was executed for this documentation reconciliation.
