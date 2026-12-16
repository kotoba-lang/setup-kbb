export const REPO_FULL_NAME = "kotoba-lang/setup-kbb" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.kotoba-lang-setup-kbb-v1" as const;
export const ONTOLOGY_NAMESPACE = "kotoba.lang.kbbrunnersetup" as const;
export const ONTOLOGY_API_NAME = "kotobaLangSetupKbb" as const;
export const ONTOLOGY_DISPLAY_NAME = "KBB Runner Setup Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing the kbb JVM-free runner installation pipeline, its pinned engine references, and CI workflow integration for Kotoba and Clojure-shaped .cljk code execution." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kbbRunnerSetupToRepositoryAnchor",
    "fromObject": "RunnerInstallation",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kbbRunnerSetupToCanonicalParent",
    "fromObject": "RunnerInstallation",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/kbb-runner-setup-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RunnerInstallation": "installationId",
  "PinnedReference": "referenceId",
  "CiWorkflowStep": "stepId",
  "EngineBinding": "bindingId",
  "CljkSourceFile": "fileId",
  "ActionDefinition": "actionId"
} as const;
export const ACTION_BINDINGS = {
  "install-kbb-runner": {
    "objectType": "RunnerInstallation",
    "primaryKey": "installationId"
  },
  "verify-engine-compatibility": {
    "objectType": "EngineBinding",
    "primaryKey": "bindingId"
  },
  "register-cljk-source": {
    "objectType": "CljkSourceFile",
    "primaryKey": "fileId"
  },
  "record-workflow-execution": {
    "objectType": "CiWorkflowStep",
    "primaryKey": "stepId"
  },
  "update-action-definition": {
    "objectType": "ActionDefinition",
    "primaryKey": "actionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
