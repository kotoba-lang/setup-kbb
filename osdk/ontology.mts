import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRunnerInstallation = defineObject({
  apiName: "RunnerInstallation",
  displayName: "KBB Runner Installation",
  pluralDisplayName: "KBB Runner Installations",
  description: "Represents a single kbb runner installation event, capturing the resolved binaries placed on PATH within a CI execution environment.",
  primaryKeyPropertyApiName: "installationId",
  titlePropertyApiName: "installationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    installationId: str(),
    runnerVersion: str(),
    installTimestamp: ts(),
    pathAdded: bool(),
    runnerTempDir: str(),
    stepId: str(),
    actionId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPinnedReference = defineObject({
  apiName: "PinnedReference",
  displayName: "Pinned Repository Reference",
  pluralDisplayName: "Pinned Repository References",
  description: "A pinned commit reference used to fetch a specific repository (kotoba or engine) into RUNNER_TEMP during setup.",
  primaryKeyPropertyApiName: "referenceId",
  titlePropertyApiName: "referenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    referenceId: str(),
    repoOwner: str(),
    repoName: str(),
    commitSha: str(),
    referenceKind: str(),
    installationId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCiWorkflowStep = defineObject({
  apiName: "CiWorkflowStep",
  displayName: "CI Workflow Step",
  pluralDisplayName: "CI Workflow Steps",
  description: "A step within a GitHub Actions workflow that invokes kbb to run tests or other commands against .cljk code.",
  primaryKeyPropertyApiName: "stepId",
  titlePropertyApiName: "stepId",
  implementsInterfaces: interfaceMapping,
  properties: {
    stepId: str(),
    stepName: str(),
    command: str(),
    exitCode: int(),
    executedAt: ts(),
    fileId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngineBinding = defineObject({
  apiName: "EngineBinding",
  displayName: "Engine Binding",
  pluralDisplayName: "Engine Bindings",
  description: "The binding between the kbb runner and its pinned JVM-free engine (org-babashka-nbb), ensuring version compatibility.",
  primaryKeyPropertyApiName: "bindingId",
  titlePropertyApiName: "bindingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bindingId: str(),
    runnerCommit: str(),
    engineCommit: str(),
    compatible: bool(),
    boundAt: ts(),
    referenceId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCljkSourceFile = defineObject({
  apiName: "CljkSourceFile",
  displayName: "CLJK Source File",
  pluralDisplayName: "CLJK Source Files",
  description: "A Clojure-shaped .cljk source file that is the target of kbb execution, representing the code unit under test.",
  primaryKeyPropertyApiName: "fileId",
  titlePropertyApiName: "fileId",
  implementsInterfaces: interfaceMapping,
  properties: {
    fileId: str(),
    filePath: str(),
    testCount: int(),
    lastModified: ts(),
    hasSymlink: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActionDefinition = defineObject({
  apiName: "ActionDefinition",
  displayName: "Action Definition",
  pluralDisplayName: "Action Definitions",
  description: "The GitHub Action definition (action.yml) that orchestrates the kbb installation and PATH configuration.",
  primaryKeyPropertyApiName: "actionId",
  titlePropertyApiName: "actionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actionId: str(),
    actionName: str(),
    inputCount: int(),
    outputCount: int(),
    versionTag: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkInstallationUsesReference = defineLink({
  apiName: "installationUsesReference",
  one: {
    object: objRunnerInstallation,
    metadata: {
      apiName: "references",
      displayName: "references",
      pluralDisplayName: "references",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPinnedReference,
    metadata: {
      apiName: "installation",
      displayName: "installation",
      pluralDisplayName: "installation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "installationId",
});

export const linkBindingConnectsRunnerToEngine = defineLink({
  apiName: "bindingConnectsRunnerToEngine",
  one: {
    object: objPinnedReference,
    metadata: {
      apiName: "bindings",
      displayName: "bindings",
      pluralDisplayName: "bindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngineBinding,
    metadata: {
      apiName: "binding",
      displayName: "binding",
      pluralDisplayName: "binding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "referenceId",
});

export const linkWorkflowStepInvokesRunner = defineLink({
  apiName: "workflowStepInvokesRunner",
  one: {
    object: objCiWorkflowStep,
    metadata: {
      apiName: "runnerInstallations",
      displayName: "runnerInstallations",
      pluralDisplayName: "runnerInstallations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRunnerInstallation,
    metadata: {
      apiName: "workflowStep",
      displayName: "workflowStep",
      pluralDisplayName: "workflowStep",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "stepId",
});

export const linkSourceFileExecutedByStep = defineLink({
  apiName: "sourceFileExecutedByStep",
  one: {
    object: objCljkSourceFile,
    metadata: {
      apiName: "executingSteps",
      displayName: "executingSteps",
      pluralDisplayName: "executingSteps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCiWorkflowStep,
    metadata: {
      apiName: "sourceFile",
      displayName: "sourceFile",
      pluralDisplayName: "sourceFile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "fileId",
});

export const linkActionOrchestratesInstallation = defineLink({
  apiName: "actionOrchestratesInstallation",
  one: {
    object: objActionDefinition,
    metadata: {
      apiName: "installations",
      displayName: "installations",
      pluralDisplayName: "installations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRunnerInstallation,
    metadata: {
      apiName: "action",
      displayName: "action",
      pluralDisplayName: "action",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actionId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kbbRunnerSetupToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kbbRunnerSetupGovernedRecords",
      displayName: "kbbRunnerSetupGovernedRecords",
      pluralDisplayName: "kbbRunnerSetupGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRunnerInstallation,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kbbRunnerSetupToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kbbRunnerSetupDomainItems",
      displayName: "kbbRunnerSetupDomainItems",
      pluralDisplayName: "kbbRunnerSetupDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRunnerInstallation,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInstallKbbRunner = defineCreateObjectAction({
  objectType: objRunnerInstallation,
  apiName: "install-kbb-runner",
  displayName: "Install KBB Runner",
  description: "Creates a new RunnerInstallation record by fetching kotoba and engine repositories at pinned commits into RUNNER_TEMP and placing kbb on PATH.",
  status: "active",
  parameterConfiguration: {
    installationId: reqStr(),
    runnerVersion: reqStr(),
    installTimestamp: reqTs(),
    pathAdded: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyEngineCompatibility = defineCreateObjectAction({
  objectType: objEngineBinding,
  apiName: "verify-engine-compatibility",
  displayName: "Verify Engine Compatibility",
  description: "Validates that the pinned runner commit and engine commit are compatible and updates the compatible flag accordingly.",
  status: "active",
  parameterConfiguration: {
    bindingId: reqStr(),
    runnerCommit: reqStr(),
    engineCommit: reqStr(),
    compatible: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCljkSource = defineCreateObjectAction({
  objectType: objCljkSourceFile,
  apiName: "register-cljk-source",
  displayName: "Register CLJK Source",
  description: "Registers a .cljk source file for tracking, detecting test forms and symlink presence to prevent false-positive 'Ran 0 tests' outcomes.",
  status: "active",
  parameterConfiguration: {
    fileId: reqStr(),
    filePath: reqStr(),
    testCount: reqInt(),
    lastModified: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordWorkflowExecution = defineCreateObjectAction({
  objectType: objCiWorkflowStep,
  apiName: "record-workflow-execution",
  displayName: "Record Workflow Execution",
  description: "Logs the outcome of a kbb invocation within a CI workflow step, capturing exit code and command details.",
  status: "active",
  parameterConfiguration: {
    stepId: reqStr(),
    stepName: reqStr(),
    command: reqStr(),
    exitCode: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateActionDefinition = defineCreateObjectAction({
  objectType: objActionDefinition,
  apiName: "update-action-definition",
  displayName: "Update Action Definition",
  description: "Refreshes the action definition metadata when action.yml inputs, outputs, or version tags change.",
  status: "active",
  parameterConfiguration: {
    actionId: reqStr(),
    actionName: reqStr(),
    inputCount: reqInt(),
    outputCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
