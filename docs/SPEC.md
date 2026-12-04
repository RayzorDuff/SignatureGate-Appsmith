# UI contracts

Preserve native resource IDs, stable page names/slugs, query bindings, both application states, startup registrations and scoped generation ownership. Do not substitute a form-controlled actor for the authenticated account or treat menu visibility as backend authority.

Source registries: `navigation/registry.json`, `navigation/labels.js` and `navigation/table-headings.json`. Runtime source: `pages/`, `datasources/` and application metadata. Routing intent: `config/internal_service_routing.json`. Historical candidate preservation: `config/v120_promotion_baseline.json` and its disposition record. Tests under `tests/` and scripts exercise actual saved controller/SQL/binding behavior with synthetic boundaries.

Domain authority belongs to [SignatureGate SPEC](https://github.com/RayzorDuff/SignatureGate/blob/main/docs/SPEC.md); package generation belongs to its preparer/provenance contracts. Current [Operations](OPERATIONS.md) and [Development](DEVELOPMENT.md) describe supported use. Original parity/planning reports are indexed in engineering history, not a competing current API contract.
