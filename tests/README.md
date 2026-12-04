# Source/controller and synthetic SQL checks

Use Node.js 22+ and Python 3 with SignatureGate as a sibling checkout. npm ci --ignore-scripts installs the locked PGlite 0.5.8 dependency; npm test runs actual-source/controller and disposable SQL suites. npm run test:source skips installed SQL dependencies; npm run test:sql selects them alone. --schema overrides the SQL schema input, not every sibling script path. Record both source commits.

Tests cover routing intent, navigation/startup/binding registration, context-profile isolation, request recovery, permissions, paper/signing/controller flows, reporting and production-source/descriptor preservation. SQL fixtures are artificial, HTTP effects stubbed and in-memory state discarded. These tests make no operational service call and do not prove native rendering, installed PostgreSQL ownership/grants, provider delivery or a full restore.

Existing CI pins backend commits explicitly for its synthetic/source jobs. Those pins remain unchanged for documentation-only work; do not treat package.json's private 0.0.0 as application VERSION. [Development](../docs/DEVELOPMENT.md) and [Operations](../docs/OPERATIONS.md) explain actual source/generation and runtime boundaries. Original detailed test coverage/acceptance notes remain indexed in the engineering archive.
