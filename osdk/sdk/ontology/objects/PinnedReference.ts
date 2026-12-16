import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RunnerInstallation } from './RunnerInstallation.js';
import type { EngineBinding } from './EngineBinding.js';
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

export namespace PinnedReference {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'commitSha'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'installationId'
    | 'ontologyVerificationState'
    | 'referenceId'
    | 'referenceKind'
    | 'repoName'
    | 'repoOwner'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly bindings: EngineBinding.ObjectSet;
    readonly installation: $SingleLinkAccessor<RunnerInstallation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CommitSha'
     */
    readonly commitSha: $PropType['string'] | undefined;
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
    readonly installationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReferenceId'
     */
    readonly referenceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReferenceKind'
     */
    readonly referenceKind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepoName'
     */
    readonly repoName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepoOwner'
     */
    readonly repoOwner: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PinnedReference, PinnedReference.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PinnedReference.Props = keyof PinnedReference.Props,
  > = $Osdk.Instance<PinnedReference, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PinnedReference.Props = keyof PinnedReference.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PinnedReference extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PinnedReference';
  primaryKeyApiName: 'referenceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PinnedReference.ObjectSet;
    props: PinnedReference.Props;
    linksType: PinnedReference.Links;
    strictProps: PinnedReference.StrictProps;
    requiredProps: 'referenceId';
    apiName: 'PinnedReference';
    description: 'A pinned commit reference used to fetch a specific repository (kotoba or engine) into RUNNER_TEMP during setup.';
    displayName: 'Pinned Repository Reference';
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
      bindings: $ObjectMetadata.Link<EngineBinding, true>;
      installation: $ObjectMetadata.Link<RunnerInstallation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'referenceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommitSha'
       */
      commitSha: $PropertyDef<'string', 'nullable', 'single'>;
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
      installationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReferenceId'
       */
      referenceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReferenceKind'
       */
      referenceKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepoName'
       */
      repoName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepoOwner'
       */
      repoOwner: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PinnedReference';
    status: 'ACTIVE';
    titleProperty: 'referenceId';
    type: 'object';
    visibility: undefined;
  };
}

export const PinnedReference = {
  type: 'object',
  apiName: 'PinnedReference',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'referenceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PinnedReference',
  },
} satisfies PinnedReference & { internalDoNotUseMetadata: { rid: string } } as PinnedReference;
