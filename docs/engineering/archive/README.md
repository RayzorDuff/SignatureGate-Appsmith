# Historical source records

These complete originals are **not current operating instructions**. Use [the documentation index](../../README.md) and [SPEC](../../SPEC.md). [source-index.json](source-index.json) records original paths, source commits, byte lengths, SHA256 and preserved section identities.

Relative links and commands in source/ resolve against the original path at its recorded Git revision: `https://github.com/RayzorDuff/SignatureGate-Appsmith/blob/<source_commit>/<original_path>`. Do not rewrite those bytes or treat pending historical checkpoints as new acceptance gates. A directory name is not privacy protection; private evidence remains outside Git.

## Consolidated historical lookup

| Original path | Current guidance |
| --- | --- |
| `README.md` | [docs/README.md](../../README.md) |
| `docs/INTAKE_PARITY.md` | [docs/README.md](../../README.md) |
| `docs/INTERNAL_SERVICE_ROUTING.md` | [docs/OPERATIONS.md](../../OPERATIONS.md) |
| `docs/PARTICIPANT_AGREEMENTS.md` | [docs/OPERATIONS.md](../../OPERATIONS.md) |
| `docs/REPORTING.md` | [docs/ARCHITECTURE.md](../../ARCHITECTURE.md) |
| `docs/V120_PRODUCTION_CANDIDATE.md` | [docs/OPERATIONS.md](../../OPERATIONS.md) |
| `navigation/README.md` | [docs/README.md](../../README.md) |
| `releases/first-release/RELEASE_NOTES.md` | [docs/README.md](../../README.md) |
| `releases/v1.3.0/RELEASE_NOTES.md` | [docs/README.md](../../README.md) |
| `tests/README.md` | [docs/README.md](../../README.md) |

The significant [v1.2.0 release](../../../releases/v1.2.0/README.md) retains its own exact original tree under engineering/source with an index. Historical tools depending on original relative layout must run from a separate immutable tagged worktree. Maintained documentation has no individual retired-path stubs or active AI handoff. Original whitespace is retained only in explicitly indexed immutable subtrees, with strict Git-byte/hash validation.
