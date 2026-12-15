import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ShipmentRecord } from './ShipmentRecord.js';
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

export namespace SurveyResponse {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCustodial'
    | 'responseReference'
    | 'submittedAt'
    | 'surveyId'
    | 'surveyType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly responses: ShipmentRecord.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'IsCustodial'
     */
    readonly isCustodial: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResponseReference'
     */
    readonly responseReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurveyId'
     */
    readonly surveyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SurveyType'
     */
    readonly surveyType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SurveyResponse, SurveyResponse.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SurveyResponse.Props = keyof SurveyResponse.Props,
  > = $Osdk.Instance<SurveyResponse, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SurveyResponse.Props = keyof SurveyResponse.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SurveyResponse extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SurveyResponse';
  primaryKeyApiName: 'surveyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SurveyResponse.ObjectSet;
    props: SurveyResponse.Props;
    linksType: SurveyResponse.Links;
    strictProps: SurveyResponse.StrictProps;
    requiredProps: 'surveyId';
    apiName: 'SurveyResponse';
    description: "A backer's survey answer stored as a reference, never containing personal addresses or custodial data.";
    displayName: 'Survey Response';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      responses: $ObjectMetadata.Link<ShipmentRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'surveyId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'IsCustodial'
       */
      isCustodial: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResponseReference'
       */
      responseReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurveyId'
       */
      surveyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurveyType'
       */
      surveyType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SurveyResponse';
    status: 'ACTIVE';
    titleProperty: 'surveyId';
    type: 'object';
    visibility: undefined;
  };
}

export const SurveyResponse = {
  type: 'object',
  apiName: 'SurveyResponse',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'surveyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SurveyResponse',
  },
} satisfies SurveyResponse & { internalDoNotUseMetadata: { rid: string } } as SurveyResponse;
