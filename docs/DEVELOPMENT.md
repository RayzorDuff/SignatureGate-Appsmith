# Develop SignatureGate-Appsmith

SignatureGate-Appsmith owns UI pages/actions/widgets, navigation registries, descriptor identity and UI tests. SignatureGate owns domain/schema/workflows and generated packaging; RootedOps owns infrastructure/recovery. Do not duplicate the backend user guide. Read [Architecture](ARCHITECTURE.md) and [SPEC](SPEC.md), then the actual affected source/tests. Keep historical plans from overriding current compatibility or acceptance boundaries.

## Focused checks

```bash
npm ci --ignore-scripts
npm test
python3 scripts/check_documentation.py
python3 scripts/generate-navigation.py --check
git diff --check
git diff --stat
git diff --summary
```

Node.js 22+ and Python 3 are required. npm's private 0.0.0 is harness identity, not application VERSION. npm ci uses the locked PGlite dependency; tests use artificial records and stub external effects. Keep SignatureGate as a sibling: --schema overrides SQL input only, not every sibling script requirement. npm run test:source omits the installed-dependency SQL fixtures; npm run test:sql runs them alone.

Use scripts/generate-navigation.py only for intentional registry changes, then --check and source/controller/binding tests. Preserve native IDs/geometry, stable routes and startup declarations. Do not run repair utilities as a cosmetic documentation formatter. Actual production-bound source and test-bound development are divergent; no wholesale merge is safe merely because names match.

## Documentation maintenance

Maintain one primary docs/ tree. Update the authoritative task guide or specification instead of creating competing issue/date documents. AGENTS is the concise AI instruction entry point; do not create permanent CHATGPT_HANDOFF or equivalent development-session files. Keep specifications, decisions, scoped acceptance and indexed historical evidence distinct.

Archive completed release working packets with exact original paths, Git revisions, bytes and checksums. Use a consolidated old-to-new lookup rather than individual obsolete-path placeholders. Significant milestones retain a human release overview and concise notes, with technical topics and deeper evidence. Machine contracts belong at deliberate documented locations; update every actual consumer atomically before moving one. Do not relocate legitimate code-adjacent schemas, fixtures, READMEs or configuration solely for appearance. Credentials/private evidence remain outside Git.

Routine development uses Git SHAs and a root CHANGELOG Unreleased entry, not a version/directory/tag per phase. Formal accepted milestones require operator review; do not rewrite existing tags/assets or release bodies. Published notes are human announcements, not issue audits or acceptance ledgers. Formal documentation milestones may intentionally increment the minor version without changing runtime artifacts.

## Release maintenance

Current VERSION, README version line, dated root CHANGELOG and significant versioned notes must agree. Routine development uses commit identity; formal release preparation/publication follows owner review. Tag the exact reviewed merged source and preserve existing tags/assets. UI/backend versions are coordinated but packaging records exact runtime source and descriptor pins, not every later documentation HEAD. RootedOps owns the [coordination/receipt procedure](https://github.com/RayzorDuff/RootedOps/blob/main/docs/DEVELOPMENT.md#release-maintenance).

This repository has no independent release-preparation command; update reviewed application version/README/root changelog/versioned notes together when a formal milestone is separately authorized. Do not confuse package.json test-harness version with application release identity. The backend export preparer is not a version or publication tool.
