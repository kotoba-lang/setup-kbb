import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PinnedReference } from './PinnedReference.js';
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

export namespace EngineBinding {
  export type PropertyKeys =
    | 'bindingId'
    | 'boundAt'
    | 'canonicalTargetId'
    | 'compatible'
    | 'createdAt'
    | 'egressPermitted'
    | 'engineCommit'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'referenceId'
    | 'repositoryAnchorId'
    | 'runnerCommit'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly binding: $SingleLinkAccessor<PinnedReference>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BindingId'
     */
    readonly bindingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BoundAt'
     */
    readonly boundAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Compatible'
     */
    readonly compatible: $PropType['boolean'] | undefined;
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
     *   display name: 'EngineCommit'
     */
    readonly engineCommit: $PropType['string'] | undefined;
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
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReferenceId'
     */
    readonly referenceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunnerCommit'
     */
    readonly runnerCommit: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EngineBinding, EngineBinding.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EngineBinding.Props = keyof EngineBinding.Props,
  > = $Osdk.Instance<EngineBinding, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EngineBinding.Props = keyof EngineBinding.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EngineBinding extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EngineBinding';
  primaryKeyApiName: 'bindingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EngineBinding.ObjectSet;
    props: EngineBinding.Props;
    linksType: EngineBinding.Links;
    strictProps: EngineBinding.StrictProps;
    requiredProps: 'bindingId';
    apiName: 'EngineBinding';
    description: 'The binding between the kbb runner and its pinned JVM-free engine (org-babashka-nbb), ensuring version compatibility.';
    displayName: 'Engine Binding';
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
      binding: $ObjectMetadata.Link<PinnedReference, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bindingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BindingId'
       */
      bindingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BoundAt'
       */
      boundAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Compatible'
       */
      compatible: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'EngineCommit'
       */
      engineCommit: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReferenceId'
       */
      referenceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunnerCommit'
       */
      runnerCommit: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.EngineBinding';
    status: 'ACTIVE';
    titleProperty: 'bindingId';
    type: 'object';
    visibility: undefined;
  };
}

export const EngineBinding = {
  type: 'object',
  apiName: 'EngineBinding',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bindingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EngineBinding',
  },
} satisfies EngineBinding & { internalDoNotUseMetadata: { rid: string } } as EngineBinding;
