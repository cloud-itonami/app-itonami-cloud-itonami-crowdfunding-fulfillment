import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FulfillmentPhase } from './FulfillmentPhase.js';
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

export namespace RewardTier {
  export type PropertyKeys =
    | 'contributionAmount'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fulfillmentObligations'
    | 'governanceStatus'
    | 'isActive'
    | 'tierId'
    | 'tierName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly phases: FulfillmentPhase.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ContributionAmount'
     */
    readonly contributionAmount: $PropType['double'] | undefined;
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
     *   display name: 'FulfillmentObligations'
     */
    readonly fulfillmentObligations: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TierId'
     */
    readonly tierId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TierName'
     */
    readonly tierName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RewardTier, RewardTier.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RewardTier.Props = keyof RewardTier.Props,
  > = $Osdk.Instance<RewardTier, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RewardTier.Props = keyof RewardTier.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RewardTier extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RewardTier';
  primaryKeyApiName: 'tierId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RewardTier.ObjectSet;
    props: RewardTier.Props;
    linksType: RewardTier.Links;
    strictProps: RewardTier.StrictProps;
    requiredProps: 'tierId';
    apiName: 'RewardTier';
    description: 'A reward tier defined in the campaign, governing what fulfillment obligations apply to backers at each tier.';
    displayName: 'Reward Tier';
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
      phases: $ObjectMetadata.Link<FulfillmentPhase, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tierId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ContributionAmount'
       */
      contributionAmount: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'FulfillmentObligations'
       */
      fulfillmentObligations: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TierId'
       */
      tierId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TierName'
       */
      tierName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RewardTier';
    status: 'ACTIVE';
    titleProperty: 'tierId';
    type: 'object';
    visibility: undefined;
  };
}

export const RewardTier = {
  type: 'object',
  apiName: 'RewardTier',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tierId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RewardTier',
  },
} satisfies RewardTier & { internalDoNotUseMetadata: { rid: string } } as RewardTier;
