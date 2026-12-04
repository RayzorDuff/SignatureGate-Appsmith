# UI configuration

Git descriptors preserve datasource identity, not saved hosts/credentials. The PostgreSQL production descriptor and test alias must remain distinct. Verify actual saved database/login/role flags privately; never grant owner, superuser or RLS bypass just to make a UI regression pass.

The internal routing manifest covers desired n8n, NocoDB, Listmonk, Documenso and ERPNext destinations. The latter service integration entries are not permission to invent matching Appsmith datasources; many calls are owned by n8n/RootedOps. The audit has `live_binding_verified: false` until independent runtime evidence; it is not a deployment reconciler.

Appsmith's saved N8N base URL has no extra webhook suffix; preserve action paths. Private NocoDB and the separately named public alias require classification rather than blanket replacement. Do not change external ingress, callbacks, browser navigation or public inventory URLs into internal addresses.

Navigation/labels/table headings have deliberate registries under `navigation/`. Stable page IDs and API names remain unchanged when presentation says Participant or Spiritual Practitioner. Literal table-header limitations in Appsmith 2.4.2 differ from dynamic captions: deployment-specific table titles require an intentional source-regeneration change. Terminology does not grant roles or modify signed/historical record wording.

Backend catalogs, actual accounts/roles, retention, templates, consent and provider settings belong to SignatureGate/RootedOps. Keep live values and credentials outside Git; use [backend configuration](https://github.com/RayzorDuff/SignatureGate/blob/main/docs/CONFIGURATION.md).
