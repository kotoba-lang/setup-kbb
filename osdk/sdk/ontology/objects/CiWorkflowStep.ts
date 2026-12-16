import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RunnerInstallation } from './RunnerInstallation.js';
import type { CljkSourceFile } from './CljkSourceFile.js';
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

export namespace CiWorkflowStep {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'command'
    | 'createdAt'
    | 'egressPermitted'
    | 'executedAt'
    | 'executionMode'
    | 'exitCode'
    | 'fileId'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'stepId'
    | 'stepName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly runnerInstallations: RunnerInstallation.ObjectSet;
    readonly sourceFile: $SingleLinkAccessor<CljkSourceFile>;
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
     *   display name: 'Command'
     */
    readonly command: $PropType['string'] | undefined;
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
     *   display name: 'ExecutedAt'
     */
    readonly executedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExitCode'
     */
    readonly exitCode: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FileId'
     */
    readonly fileId: $PropType['string'] | undefined;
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
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StepId'
     */
    readonly stepId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StepName'
     */
    readonly stepName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CiWorkflowStep, CiWorkflowStep.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CiWorkflowStep.Props = keyof CiWorkflowStep.Props,
  > = $Osdk.Instance<CiWorkflowStep, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CiWorkflowStep.Props = keyof CiWorkflowStep.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CiWorkflowStep extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CiWorkflowStep';
  primaryKeyApiName: 'stepId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CiWorkflowStep.ObjectSet;
    props: CiWorkflowStep.Props;
    linksType: CiWorkflowStep.Links;
    strictProps: CiWorkflowStep.StrictProps;
    requiredProps: 'stepId';
    apiName: 'CiWorkflowStep';
    description: 'A step within a GitHub Actions workflow that invokes kbb to run tests or other commands against .cljk code.';
    displayName: 'CI Workflow Step';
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
      runnerInstallations: $ObjectMetadata.Link<RunnerInstallation, true>;
      sourceFile: $ObjectMetadata.Link<CljkSourceFile, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'stepId';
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
       *   display name: 'Command'
       */
      command: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutedAt'
       */
      executedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExitCode'
       */
      exitCode: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FileId'
       */
      fileId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StepId'
       */
      stepId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StepName'
       */
      stepName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CiWorkflowStep';
    status: 'ACTIVE';
    titleProperty: 'stepId';
    type: 'object';
    visibility: undefined;
  };
}

export const CiWorkflowStep = {
  type: 'object',
  apiName: 'CiWorkflowStep',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'stepId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CiWorkflowStep',
  },
} satisfies CiWorkflowStep & { internalDoNotUseMetadata: { rid: string } } as CiWorkflowStep;
