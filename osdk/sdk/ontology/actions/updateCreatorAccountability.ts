import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateCreatorAccountability {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountabilityId: {
      displayName: 'AccountabilityId';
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
    fulfillmentProgressPercent: {
      displayName: 'FulfillmentProgressPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResponsive: {
      displayName: 'IsResponsive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastUpdateAt: {
      displayName: 'LastUpdateAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    riskLevel: {
      displayName: 'RiskLevel';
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
   * Updates the creator's responsiveness status and fulfillment progress percentage.
   */
  export interface Params {
    readonly accountabilityId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fulfillmentProgressPercent: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResponsive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastUpdateAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly riskLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the creator's responsiveness status and fulfillment progress percentage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateCreatorAccountability.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateCreatorAccountability.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the creator's responsiveness status and fulfillment progress percentage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accountabilityId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fulfillmentProgressPercent
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isResponsive
 * @param {ActionParam.PrimitiveType<"timestamp">} lastUpdateAt
 * @param {ActionParam.PrimitiveType<"string">} [riskLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateCreatorAccountability extends ActionDefinition<updateCreatorAccountability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateCreatorAccountability';
    description: "Updates the creator's responsiveness status and fulfillment progress percentage.";
    displayName: 'Update Creator Accountability';
    modifiedEntities: {
      CreatorAccountability: {
        created: true;
        modified: false;
      };
    };
    parameters: updateCreatorAccountability.ParamsDefinition;
    rid: 'ri.action.update-creator-accountability';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-creator-accountability';

    signatures: updateCreatorAccountability.Signatures;
  };
  apiName: 'updateCreatorAccountability';
  type: 'action';
  unsanitizedApiName: 'update-creator-accountability';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateCreatorAccountability: updateCreatorAccountability = {
  apiName: 'updateCreatorAccountability',
  type: 'action',
  unsanitizedApiName: 'update-creator-accountability',
  osdkMetadata: $osdkMetadata,
};
