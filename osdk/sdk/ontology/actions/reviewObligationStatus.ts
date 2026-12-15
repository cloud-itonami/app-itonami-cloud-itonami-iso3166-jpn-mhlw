import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reviewObligationStatus {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastReviewedAt: {
      displayName: 'LastReviewedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    obligationCode: {
      displayName: 'ObligationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    obligationId: {
      displayName: 'ObligationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    obligationTitle: {
      displayName: 'ObligationTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Perform a compliance review of a Labor Standards Act obligation, updating the last-reviewed timestamp and severity assessment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastReviewedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly obligationCode: ActionParam.PrimitiveType<'string'>;

    readonly obligationId: ActionParam.PrimitiveType<'string'>;

    readonly obligationTitle: ActionParam.PrimitiveType<'string'>;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Perform a compliance review of a Labor Standards Act obligation, updating the last-reviewed timestamp and severity assessment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reviewObligationStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reviewObligationStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Perform a compliance review of a Labor Standards Act obligation, updating the last-reviewed timestamp and severity assessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewedAt]
 * @param {ActionParam.PrimitiveType<"string">} obligationCode
 * @param {ActionParam.PrimitiveType<"string">} obligationId
 * @param {ActionParam.PrimitiveType<"string">} obligationTitle
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reviewObligationStatus extends ActionDefinition<reviewObligationStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviewObligationStatus';
    description: 'Perform a compliance review of a Labor Standards Act obligation, updating the last-reviewed timestamp and severity assessment.';
    displayName: 'Review Obligation Status';
    modifiedEntities: {
      LaborStandardsObligation: {
        created: true;
        modified: false;
      };
    };
    parameters: reviewObligationStatus.ParamsDefinition;
    rid: 'ri.action.review-obligation-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'review-obligation-status';

    signatures: reviewObligationStatus.Signatures;
  };
  apiName: 'reviewObligationStatus';
  type: 'action';
  unsanitizedApiName: 'review-obligation-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const reviewObligationStatus: reviewObligationStatus = {
  apiName: 'reviewObligationStatus',
  type: 'action',
  unsanitizedApiName: 'review-obligation-status',
  osdkMetadata: $osdkMetadata,
};
