import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSurveyResponse {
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
    isCustodial: {
      displayName: 'IsCustodial';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    responseReference: {
      displayName: 'ResponseReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    surveyId: {
      displayName: 'SurveyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surveyType: {
      displayName: 'SurveyType';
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
   * Stores a backer survey answer as an opaque reference, enforcing the no-PII constraint.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCustodial?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly responseReference: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly surveyId: ActionParam.PrimitiveType<'string'>;

    readonly surveyType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Stores a backer survey answer as an opaque reference, enforcing the no-PII constraint.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSurveyResponse.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSurveyResponse.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Stores a backer survey answer as an opaque reference, enforcing the no-PII constraint.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCustodial]
 * @param {ActionParam.PrimitiveType<"string">} responseReference
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"string">} surveyId
 * @param {ActionParam.PrimitiveType<"string">} surveyType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordSurveyResponse extends ActionDefinition<recordSurveyResponse.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSurveyResponse';
    description: 'Stores a backer survey answer as an opaque reference, enforcing the no-PII constraint.';
    displayName: 'Record Survey Response';
    modifiedEntities: {
      SurveyResponse: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSurveyResponse.ParamsDefinition;
    rid: 'ri.action.record-survey-response';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-survey-response';

    signatures: recordSurveyResponse.Signatures;
  };
  apiName: 'recordSurveyResponse';
  type: 'action';
  unsanitizedApiName: 'record-survey-response';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSurveyResponse: recordSurveyResponse = {
  apiName: 'recordSurveyResponse',
  type: 'action',
  unsanitizedApiName: 'record-survey-response',
  osdkMetadata: $osdkMetadata,
};
