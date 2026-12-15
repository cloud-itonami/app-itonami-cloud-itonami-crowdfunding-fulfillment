import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openFulfillmentPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isGateOpen: {
      displayName: 'IsGateOpen';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseLabel: {
      displayName: 'PhaseLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseNumber: {
      displayName: 'PhaseNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    shipmentId: {
      displayName: 'ShipmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tierId: {
      displayName: 'TierId';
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
   * Opens a phase gate (0–3) to allow record entry and transitions the fulfillment lifecycle forward.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGateOpen: ActionParam.PrimitiveType<'boolean'>;

    readonly openedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly phaseId: ActionParam.PrimitiveType<'string'>;

    readonly phaseLabel: ActionParam.PrimitiveType<'string'>;

    readonly phaseNumber: ActionParam.PrimitiveType<'integer'>;

    readonly shipmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tierId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a phase gate (0–3) to allow record entry and transitions the fulfillment lifecycle forward.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openFulfillmentPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openFulfillmentPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a phase gate (0–3) to allow record entry and transitions the fulfillment lifecycle forward.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isGateOpen
 * @param {ActionParam.PrimitiveType<"timestamp">} [openedAt]
 * @param {ActionParam.PrimitiveType<"string">} phaseId
 * @param {ActionParam.PrimitiveType<"string">} phaseLabel
 * @param {ActionParam.PrimitiveType<"integer">} phaseNumber
 * @param {ActionParam.PrimitiveType<"string">} [shipmentId]
 * @param {ActionParam.PrimitiveType<"string">} [tierId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openFulfillmentPhase extends ActionDefinition<openFulfillmentPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openFulfillmentPhase';
    description: 'Opens a phase gate (0–3) to allow record entry and transitions the fulfillment lifecycle forward.';
    displayName: 'Open Fulfillment Phase';
    modifiedEntities: {
      FulfillmentPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: openFulfillmentPhase.ParamsDefinition;
    rid: 'ri.action.open-fulfillment-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-fulfillment-phase';

    signatures: openFulfillmentPhase.Signatures;
  };
  apiName: 'openFulfillmentPhase';
  type: 'action';
  unsanitizedApiName: 'open-fulfillment-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const openFulfillmentPhase: openFulfillmentPhase = {
  apiName: 'openFulfillmentPhase',
  type: 'action',
  unsanitizedApiName: 'open-fulfillment-phase',
  osdkMetadata: $osdkMetadata,
};
