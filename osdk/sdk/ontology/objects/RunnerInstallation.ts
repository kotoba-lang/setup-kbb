import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PinnedReference } from './PinnedReference.js';
import type { CiWorkflowStep } from './CiWorkflowStep.js';
import type { ActionDefinition } from './ActionDefinition.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RunnerInstallation {
  export type PropertyKeys =
    | 'actionId'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'installationId'
    | 'installTimestamp'
    | 'ontologyVerificationState'
    | 'pathAdded'
    | 'repositoryAnchorId'
    | 'runnerTempDir'
    | 'runnerVersion'
    | 'stepId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly action: $SingleLinkAccessor<ActionDefinition>;
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly references: PinnedReference.ObjectSet;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
    readonly workflowStep: $SingleLinkAccessor<CiWorkflowStep>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActionId'
     */
    readonly actionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InstallationId'
     */
    readonly installationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'InstallTimestamp'
     */
    readonly installTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PathAdded'
     */
    readonly pathAdded: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunnerTempDir'
     */
    readonly runnerTempDir: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunnerVersion'
     */
    readonly runnerVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StepId'
     */
    readonly stepId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RunnerInstallation, RunnerInstallation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RunnerInstallation.Props = keyof RunnerInstallation.Props,
  > = $Osdk.Instance<RunnerInstallation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RunnerInstallation.Props = keyof RunnerInstallation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RunnerInstallation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RunnerInstallation';
  primaryKeyApiName: 'installationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RunnerInstallation.ObjectSet;
    props: RunnerInstallation.Props;
    linksType: RunnerInstallation.Links;
    strictProps: RunnerInstallation.StrictProps;
    requiredProps: 'installationId';
    apiName: 'RunnerInstallation';
    description: 'Represents a single kbb runner installation event, capturing the resolved binaries placed on PATH within a CI execution environment.';
    displayName: 'KBB Runner Installation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      action: $ObjectMetadata.Link<ActionDefinition, false>;
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      references: $ObjectMetadata.Link<PinnedReference, true>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
      workflowStep: $ObjectMetadata.Link<CiWorkflowStep, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'installationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActionId'
       */
      actionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InstallationId'
       */
      installationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InstallTimestamp'
       */
      installTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PathAdded'
       */
      pathAdded: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunnerTempDir'
       */
      runnerTempDir: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunnerVersion'
       */
      runnerVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StepId'
       */
      stepId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RunnerInstallation';
    status: 'ACTIVE';
    titleProperty: 'installationId';
    type: 'object';
    visibility: undefined;
  };
}

export const RunnerInstallation = {
  type: 'object',
  apiName: 'RunnerInstallation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'installationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RunnerInstallation',
  },
} satisfies RunnerInstallation & { internalDoNotUseMetadata: { rid: string } } as RunnerInstallation;
