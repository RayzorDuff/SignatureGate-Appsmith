# Maintain and package the UI

## Preserve the existing application

Before authorized runtime changes preserve published/editor state, unsynchronized edits, native application/page/action/collection/widget IDs, permissions, app URL and private datasources. Pull the reviewed branch in the established Git-connected application and inspect startup/dependent loads before Deploy. Do not replace native resources, merge divergent development/production applications wholesale or create a new production app because an import changed identity.

## Generate the backend package deliberately

SignatureGate owns `scripts/prepare-appsmith-release-export.mjs`. It accepts exact clean source and production-descriptor checkouts at two explicit 40-character commits. Neither may be dirty, contain untracked input or be selected only by a moving branch/tag. Output/provenance must sit outside both inputs. The preparer stages source, reuses the exact production PostgreSQL descriptor, rejects leftover test references and verifies preserved source plus deterministic output/provenance. Do not hand-edit the generated JSON.

The current released package pins source `a4550b04b955b74a993334a8ccd0456d59a3be1f`, production descriptor `8497c9aee48dcc640854db693b1954c05e457b1d` and export SHA256 `ee26d58474d845ea295d71379fd4923da45fb8ae80160fc53825d86ef7e41370`. It remains unchanged. Today's documentation HEAD is not a new runtime/export input by itself. Historical `config/v120_promotion_baseline.json` retains a different original candidate/descriptor record for source-preservation tests; do not repin it to make old history look current.

Use [SignatureGate's export guide](https://github.com/RayzorDuff/SignatureGate/blob/main/appsmith/EXPORT.md) and current preparer CLI for exact flags. Its GitHub action uses the same tool and commits both export/provenance to the packaging branch; it does not publish the Appsmith app, deploy a database, merge or create tags.

## Validate and roll back

First verify saved database/role and integration destinations from the actual caller, then cold-load authorized/denied/context pages. Request/checkpoint recovery must not replay enrollment, signing, file upload or accounting. Tests use synthetic stubs and databases; native renderer and external acceptance remain separate.

On a regression stop affected writes, preserve uncertain receipts and restore a reviewed prior source through the same identity-preserving mechanism with original bindings. Backend rollback is separately scoped; a UI revert cannot erase committed domain/financial effects. RootedOps owns full-stack capture/recovery, while SignatureGate owns history, documents and domain invariants. Never restore a pre-operation database merely to match an old interface.
