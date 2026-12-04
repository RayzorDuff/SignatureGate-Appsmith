# SignatureGate-Appsmith v1.4.0 — Documentation and Usability

SignatureGate-Appsmith now clearly explains its role as the UI-source project for SignatureGate. The introduction and Getting Started guide lead contributors into the Appsmith development workflow, with installation guidance separated from the shared application's operator procedures.

Maintained references cover source organization, datasources, configuration, navigation, development and application maintenance. Export and provenance guidance explains how reviewed split UI source relates to SignatureGate's generated package and pinned production descriptor. Deployment boundaries remain explicit: changing documentation or a repository version does not authorize pulling, importing or deploying an application, replacing datasource bindings or regenerating a package.

UI-specific guidance links to SignatureGate's maintained domain and operator documentation instead of duplicating it. Significant release records remain accessible, completed first-release preparation material is archived, and indexed originals preserve the earlier source context. Documentation checks validate links, release consistency and historical preservation.

This minor release recognizes documentation and usability improvements. Pages, actions, widgets, navigation identity, datasource definitions and production descriptors remain unchanged from v1.3.0. The existing verified source/export relationship is retained, including its recorded runtime-verification limits. The private test harness keeps its independent package version.

Coordinated release **2026.12.1** pairs **SignatureGate-Appsmith 1.4.0**, **SignatureGate 1.4.0**, **RootedOps 1.7.0** and **MushroomProcess 1.4.0**. No database migration, container recreation, Appsmith import, n8n publication, credential change or additional recovery acceptance is required. Updating a source checkout to use the new documentation is optional.
