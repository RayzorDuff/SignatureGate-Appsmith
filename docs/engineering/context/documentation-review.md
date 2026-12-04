# Documentation reconciliation review

This is engineering context, not current operating instructions. Start at [docs/README.md](../../README.md).

## Baselines and ownership

RootedOps #183 and MushroomProcess #135 are merged; their actual current documents informed the product-first, task-oriented structure and preservation conventions. No new pilot was conducted. SignatureGate main is 4c89bad717ccc08a1f0a8e40e91cd5cfd2969f1e after merged #55; only two reviewed documentation link corrections separate it from published v1.3.0 f4bddc5c5407aeffabe65642563d4dbb70e7bf96. SignatureGate-Appsmith master is published v1.3.0 cf27467b10e0b6dcf25dbba8f788b8007cc00000. No unrelated development branch is incorporated.

SignatureGate owns domain/database/workflows and generated packaging; SignatureGate-Appsmith owns split interface/source maintenance. Both VERSION files remain 1.3.0. Runtime UI/SQL/workflow/descriptor/provenance bytes are unchanged. No schema execution, production pull/Deploy, provider operation, tag publication, release body or asset edit is performed.

## Inventory and preservation

The inventory covers **1288** tracked references and machine contracts. [Inventory](documentation-inventory.json) and [disposition](documentation-disposition.json) record purpose/audience, current/history distinction, source identities/hashes, overlap/unique preservation, references and final destination. Machine-contract records explicitly inherit the shared audience/purpose/source-boundary defaults to avoid repeating boilerplate for every widget/action. Classification supports retain, consolidate, rewrite, relocate, archive, retire and restrict; no private material is newly introduced.

The source index retains **10 complete originals** with section identities, source revisions, lengths and SHA256. The significant v1.2.0 record retains **2 exact original tagged files** and its original Git subtree SHA. All those bytes match the tagged/original Git objects, not normalized copies. All **1308 unrelated baseline non-prose files** remain byte-identical.

## Release and source decisions

Retain significant v1.2.0 and v1.3.0. The unversioned first-release draft is a completed preparation packet and moves unchanged to releases/archive/preparation with original path/revision/hash. No numbered phase directories exist, so none is invented. The original v1.2.0 README and paper-assignment preflight remain exact tagged records at engineering depth; the new human overview links backend release scope rather than duplicating its domain manual.

Current provenance still pins UI source a4550b04b955b74a993334a8ccd0456d59a3be1f, descriptor 8497c9aee48dcc640854db693b1954c05e457b1d and backend export SHA256 ee26d58474d845ea295d71379fd4923da45fb8ae80160fc53825d86ef7e41370. Documentation HEAD need not replace those runtime pins. The historical config/v120_promotion_baseline.json and native source/disposition records stay at deliberate code-adjacent paths for existing tests. No application/pages/actions/widgets/descriptor or generator runtime content changes.

### Human walkthrough

The new README describes UI purpose/ownership, Getting started offers sibling source review or a private app, INSTALL explains Git-connected existing identity versus fresh packaged import and saved private datasource checks. OPERATIONS documents two clean exact pins and backend-owned generation; it does not create a competing exporter. Domain/user instructions link the backend. Developers reach locked synthetic/source tests and registry ownership from Development/AGENTS.

Remaining limits include absent UI-specific license file at baseline, no independent hosting installer or saved-datasource reconciler, required sibling backend scripts even with --schema, and separate native renderer/role/routing/provider acceptance. No licence grant, production verification or new runtime feature is invented.

## Cross-project coordination and validation

Prepare two coordinated PRs. Merge backend documentation first, then UI documentation, so canonical backend guide links used by the UI become available. The backend's UI maintenance link becomes available with the coordinated UI merge. This is a documentation-link dependency only; no runtime export, schema pin or deployment is required. No additional RootedOps/MushroomProcess change is needed.

Current Markdown links/anchors and shell syntax, indexed original bytes/hashes and v1.2.0 Git subtree identity are checked without executing examples. Existing export, historical-manifest, startup, protected collector and UI source/controller/native SQL CI retain their scoped behavior. A fresh source/installation walkthrough is distinct from executed live setup. Final PR-head CI results are attached to the coordinated PRs; no fabricated current acceptance ledger is added.
