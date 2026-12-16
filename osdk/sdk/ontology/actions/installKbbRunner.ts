import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace installKbbRunner {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionId: {
      displayName: 'ActionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    installationId: {
      displayName: 'InstallationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    installTimestamp: {
      displayName: 'InstallTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pathAdded: {
      displayName: 'PathAdded';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runnerTempDir: {
      displayName: 'RunnerTempDir';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runnerVersion: {
      displayName: 'RunnerVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stepId: {
      displayName: 'StepId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new RunnerInstallation record by fetching kotoba and engine repositories at pinned commits into RUNNER_TEMP and placing kbb on PATH.
   */
  export interface Params {
    readonly actionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installationId: ActionParam.PrimitiveType<'string'>;

    readonly installTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pathAdded: ActionParam.PrimitiveType<'boolean'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runnerTempDir?: ActionParam.PrimitiveType<'string'> | null;

    readonly runnerVersion: ActionParam.PrimitiveType<'string'>;

    readonly stepId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new RunnerInstallation record by fetching kotoba and engine repositories at pinned commits into RUNNER_TEMP and placing kbb on PATH.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: installKbbRunner.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<installKbbRunner.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new RunnerInstallation record by fetching kotoba and engine repositories at pinned commits into RUNNER_TEMP and placing kbb on PATH.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actionId]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} installationId
 * @param {ActionParam.PrimitiveType<"timestamp">} installTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"boolean">} pathAdded
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [runnerTempDir]
 * @param {ActionParam.PrimitiveType<"string">} runnerVersion
 * @param {ActionParam.PrimitiveType<"string">} [stepId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface installKbbRunner extends ActionDefinition<installKbbRunner.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'installKbbRunner';
    description: 'Creates a new RunnerInstallation record by fetching kotoba and engine repositories at pinned commits into RUNNER_TEMP and placing kbb on PATH.';
    displayName: 'Install KBB Runner';
    modifiedEntities: {
      RunnerInstallation: {
        created: true;
        modified: false;
      };
    };
    parameters: installKbbRunner.ParamsDefinition;
    rid: 'ri.action.install-kbb-runner';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'install-kbb-runner';

    signatures: installKbbRunner.Signatures;
  };
  apiName: 'installKbbRunner';
  type: 'action';
  unsanitizedApiName: 'install-kbb-runner';
  osdkMetadata: typeof $osdkMetadata;
}

export const installKbbRunner: installKbbRunner = {
  apiName: 'installKbbRunner',
  type: 'action',
  unsanitizedApiName: 'install-kbb-runner',
  osdkMetadata: $osdkMetadata,
};
