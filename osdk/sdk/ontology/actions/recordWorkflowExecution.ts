import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordWorkflowExecution {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    command: {
      displayName: 'Command';
      multiplicity: false;
      nullable: false;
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
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    exitCode: {
      displayName: 'ExitCode';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    fileId: {
      displayName: 'FileId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    stepId: {
      displayName: 'StepId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stepName: {
      displayName: 'StepName';
      multiplicity: false;
      nullable: false;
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
   * Logs the outcome of a kbb invocation within a CI workflow step, capturing exit code and command details.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly command: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exitCode: ActionParam.PrimitiveType<'integer'>;

    readonly fileId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly stepId: ActionParam.PrimitiveType<'string'>;

    readonly stepName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs the outcome of a kbb invocation within a CI workflow step, capturing exit code and command details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordWorkflowExecution.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordWorkflowExecution.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs the outcome of a kbb invocation within a CI workflow step, capturing exit code and command details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} command
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [executedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} exitCode
 * @param {ActionParam.PrimitiveType<"string">} [fileId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} stepId
 * @param {ActionParam.PrimitiveType<"string">} stepName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordWorkflowExecution extends ActionDefinition<recordWorkflowExecution.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordWorkflowExecution';
    description: 'Logs the outcome of a kbb invocation within a CI workflow step, capturing exit code and command details.';
    displayName: 'Record Workflow Execution';
    modifiedEntities: {
      CiWorkflowStep: {
        created: true;
        modified: false;
      };
    };
    parameters: recordWorkflowExecution.ParamsDefinition;
    rid: 'ri.action.record-workflow-execution';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-workflow-execution';

    signatures: recordWorkflowExecution.Signatures;
  };
  apiName: 'recordWorkflowExecution';
  type: 'action';
  unsanitizedApiName: 'record-workflow-execution';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordWorkflowExecution: recordWorkflowExecution = {
  apiName: 'recordWorkflowExecution',
  type: 'action',
  unsanitizedApiName: 'record-workflow-execution',
  osdkMetadata: $osdkMetadata,
};
