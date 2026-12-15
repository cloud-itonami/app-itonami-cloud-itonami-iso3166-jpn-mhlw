import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitSafetyReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedWorkerCount: {
      displayName: 'AffectedWorkerCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    incidentDate: {
      displayName: 'IncidentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isSubmitted: {
      displayName: 'IsSubmitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportType: {
      displayName: 'ReportType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * File a workplace safety or health report under Article 68 of the Labor Standards Act and mark it as submitted.
   */
  export interface Params {
    readonly affectedWorkerCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isSubmitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly reportType: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * File a workplace safety or health report under Article 68 of the Labor Standards Act and mark it as submitted.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitSafetyReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitSafetyReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * File a workplace safety or health report under Article 68 of the Labor Standards Act and mark it as submitted.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} affectedWorkerCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} incidentDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isSubmitted]
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"string">} reportType
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitSafetyReport extends ActionDefinition<submitSafetyReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitSafetyReport';
    description: 'File a workplace safety or health report under Article 68 of the Labor Standards Act and mark it as submitted.';
    displayName: 'Submit Workplace Safety Report';
    modifiedEntities: {
      WorkplaceSafetyReport: {
        created: true;
        modified: false;
      };
    };
    parameters: submitSafetyReport.ParamsDefinition;
    rid: 'ri.action.submit-safety-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-safety-report';

    signatures: submitSafetyReport.Signatures;
  };
  apiName: 'submitSafetyReport';
  type: 'action';
  unsanitizedApiName: 'submit-safety-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitSafetyReport: submitSafetyReport = {
  apiName: 'submitSafetyReport',
  type: 'action',
  unsanitizedApiName: 'submit-safety-report',
  osdkMetadata: $osdkMetadata,
};
