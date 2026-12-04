# UI source architecture

Appsmith Git source contains application metadata, pages, queries, JS collections, widgets and datasource identities. `pages/` is runtime source, not an archive to reorganize for documentation aesthetics. Shared navigation uses registry/labels/table-heading sources and deliberate generators; existing native IDs, routes, startup modes and dynamic registrations are compatibility contracts.

Controllers orchestrate signed inputs and backend responses. Canonical backend functions own identity/capacity/access, transaction/audit, receipt and eligibility rules. The UI may hide a denied menu item but cannot replace server-side resource checks. Profile requests invalidate stale account/route state rather than reusing old selected identity data.

Recovery checkpoints are account-scoped and preserve uncertain operation status; Check saved operations read receipts without replaying external work. Backend intake transactions and external signing/paper/ERP effects have separate completion boundaries. Domain explanations remain in [SignatureGate SPEC](https://github.com/RayzorDuff/SignatureGate/blob/main/docs/SPEC.md).

The shipped backend export is generated from exact clean UI and production-descriptor revisions, with hashes/counts and source-preservation checks. Actual saved connection secrets, deployed source, editor state and publication remain independent. Documentation-only commits can advance without changing those released runtime definitions or provenance pins.
