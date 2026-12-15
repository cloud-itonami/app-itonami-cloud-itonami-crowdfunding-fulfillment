import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logShipmentWithTracking {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountabilityId: {
      displayName: 'AccountabilityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    carrierName: {
      displayName: 'CarrierName';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shipmentId: {
      displayName: 'ShipmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shippedAt: {
      displayName: 'ShippedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    surveyId: {
      displayName: 'SurveyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    trackingReference: {
      displayName: 'TrackingReference';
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
   * Appends a shipment record requiring a verifiable tracking reference; refuses entry without one.
   */
  export interface Params {
    readonly accountabilityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly carrierName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shipmentId: ActionParam.PrimitiveType<'string'>;

    readonly shippedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly surveyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly trackingReference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a shipment record requiring a verifiable tracking reference; refuses entry without one.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logShipmentWithTracking.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logShipmentWithTracking.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a shipment record requiring a verifiable tracking reference; refuses entry without one.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [accountabilityId]
 * @param {ActionParam.PrimitiveType<"string">} carrierName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} shipmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} shippedAt
 * @param {ActionParam.PrimitiveType<"string">} [surveyId]
 * @param {ActionParam.PrimitiveType<"string">} trackingReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logShipmentWithTracking extends ActionDefinition<logShipmentWithTracking.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logShipmentWithTracking';
    description: 'Appends a shipment record requiring a verifiable tracking reference; refuses entry without one.';
    displayName: 'Log Shipment';
    modifiedEntities: {
      ShipmentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logShipmentWithTracking.ParamsDefinition;
    rid: 'ri.action.log-shipment-with-tracking';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-shipment-with-tracking';

    signatures: logShipmentWithTracking.Signatures;
  };
  apiName: 'logShipmentWithTracking';
  type: 'action';
  unsanitizedApiName: 'log-shipment-with-tracking';
  osdkMetadata: typeof $osdkMetadata;
}

export const logShipmentWithTracking: logShipmentWithTracking = {
  apiName: 'logShipmentWithTracking',
  type: 'action',
  unsanitizedApiName: 'log-shipment-with-tracking',
  osdkMetadata: $osdkMetadata,
};
