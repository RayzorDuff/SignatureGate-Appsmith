# Changelog

UI-specific milestones are summarized here. Shared domain history belongs to [SignatureGate's changelog](https://github.com/RayzorDuff/SignatureGate/blob/main/CHANGELOG.md); this does not duplicate the backend user guide.

## [Unreleased]

- SignatureGate #61 safety: surface a shipped-but-unrecorded release without retrying, refuse to restock from a stale or already voided release row, report a skipped restock, and point the Intake and paper SQL tests at the archived migration paths (older flat layouts still work).
- Show the release unit in Sacrament Release and record a selected fresh or freezer tray as one whole `tray` unit; round measured weights to whole grams (SignatureGate #61).
- Intake, donation and recovery messages now use the organization's configured words (SignatureGate #20). A test scans every alert for unformatted terms.

## [v1.4.0] - 2026-12-03

- Replace the generic Appsmith/development-checkpoint landing page with current project, setup, source/configuration, maintenance and developer guidance.
- Preserve original source and significant v1.2.0 records with hashes/revisions; archive the completed first-release preparation packet, without changing UI runtime or package provenance.

## [v1.3.0] - 2026-12-03

- Stabilize authorized storage suggestions, anonymous Contributor selection, optional identity normalization and scoped agreement lookup while retaining accepted native identity/navigation.

## [v1.2.0] - 2026-11-10

- Establish versioned canonical Directory/profile, Intake, agreement, contribution/deposit, reporting and terminology UI source, preserving reviewed production descriptors and source/export identity.
