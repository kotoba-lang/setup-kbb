<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# kotoba-lang/setup-kbb — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.kotoba-lang-setup-kbb-v1`
- **Display Name**: KBB Runner Setup Ontology
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kbbRunnerSetupToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kbbRunnerSetupToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `RunnerInstallation` (PK: `installationId`) — Represents a single kbb runner installation event, capturing the resolved binaries placed on PATH within a CI execution environment.
- `PinnedReference` (PK: `referenceId`) — A pinned commit reference used to fetch a specific repository (kotoba or engine) into RUNNER_TEMP during setup.
- `CiWorkflowStep` (PK: `stepId`) — A step within a GitHub Actions workflow that invokes kbb to run tests or other commands against .cljk code.
- `EngineBinding` (PK: `bindingId`) — The binding between the kbb runner and its pinned JVM-free engine (org-babashka-nbb), ensuring version compatibility.
- `CljkSourceFile` (PK: `fileId`) — A Clojure-shaped .cljk source file that is the target of kbb execution, representing the code unit under test.
- `ActionDefinition` (PK: `actionId`) — The GitHub Action definition (action.yml) that orchestrates the kbb installation and PATH configuration.
