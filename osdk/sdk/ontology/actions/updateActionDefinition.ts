import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateActionDefinition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionId: {
      displayName: 'ActionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actionName: {
      displayName: 'ActionName';
      multiplicity: false;
      nullable: false;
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
    inputCount: {
      displayName: 'InputCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    outputCount: {
      displayName: 'OutputCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
    versionTag: {
      displayName: 'VersionTag';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Refreshes the action definition metadata when action.yml inputs, outputs, or version tags change.
   */
  export interface Params {
    readonly actionId: ActionParam.PrimitiveType<'string'>;

    readonly actionName: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inputCount: ActionParam.PrimitiveType<'integer'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly outputCount: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly versionTag?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Refreshes the action definition metadata when action.yml inputs, outputs, or version tags change.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateActionDefinition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateActionDefinition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Refreshes the action definition metadata when action.yml inputs, outputs, or version tags change.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionId
 * @param {ActionParam.PrimitiveType<"string">} actionName
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} inputCount
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} outputCount
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [versionTag]
 */
export interface updateActionDefinition extends ActionDefinition<updateActionDefinition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateActionDefinition';
    description: 'Refreshes the action definition metadata when action.yml inputs, outputs, or version tags change.';
    displayName: 'Update Action Definition';
    modifiedEntities: {
      ActionDefinition: {
        created: true;
        modified: false;
      };
    };
    parameters: updateActionDefinition.ParamsDefinition;
    rid: 'ri.action.update-action-definition';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-action-definition';

    signatures: updateActionDefinition.Signatures;
  };
  apiName: 'updateActionDefinition';
  type: 'action';
  unsanitizedApiName: 'update-action-definition';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateActionDefinition: updateActionDefinition = {
  apiName: 'updateActionDefinition',
  type: 'action',
  unsanitizedApiName: 'update-action-definition',
  osdkMetadata: $osdkMetadata,
};
