import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileThirtySixAgreement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agreementId: {
      displayName: 'AgreementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    agreementNumber: {
      displayName: 'AgreementNumber';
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
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    filedAt: {
      displayName: 'FiledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    holidayWorkHoursLimit: {
      displayName: 'HolidayWorkHoursLimit';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isFiled: {
      displayName: 'IsFiled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    obligationId: {
      displayName: 'ObligationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    overtimeHoursLimit: {
      displayName: 'OvertimeHoursLimit';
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
   * Submit a 36-agreement (36協定) overtime-limit filing to the Labour Standards Inspection Office and record the filing timestamp.
   */
  export interface Params {
    readonly agreementId: ActionParam.PrimitiveType<'string'>;

    readonly agreementNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly filedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly holidayWorkHoursLimit: ActionParam.PrimitiveType<'integer'>;

    readonly isFiled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly obligationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly overtimeHoursLimit: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a 36-agreement (36協定) overtime-limit filing to the Labour Standards Inspection Office and record the filing timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileThirtySixAgreement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileThirtySixAgreement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a 36-agreement (36協定) overtime-limit filing to the Labour Standards Inspection Office and record the filing timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agreementId
 * @param {ActionParam.PrimitiveType<"string">} agreementNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [filedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} holidayWorkHoursLimit
 * @param {ActionParam.PrimitiveType<"boolean">} [isFiled]
 * @param {ActionParam.PrimitiveType<"string">} [obligationId]
 * @param {ActionParam.PrimitiveType<"integer">} overtimeHoursLimit
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileThirtySixAgreement extends ActionDefinition<fileThirtySixAgreement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileThirtySixAgreement';
    description: 'Submit a 36-agreement (36協定) overtime-limit filing to the Labour Standards Inspection Office and record the filing timestamp.';
    displayName: 'File 36 Agreement';
    modifiedEntities: {
      ThirtySixAgreement: {
        created: true;
        modified: false;
      };
    };
    parameters: fileThirtySixAgreement.ParamsDefinition;
    rid: 'ri.action.file-thirty-six-agreement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-thirty-six-agreement';

    signatures: fileThirtySixAgreement.Signatures;
  };
  apiName: 'fileThirtySixAgreement';
  type: 'action';
  unsanitizedApiName: 'file-thirty-six-agreement';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileThirtySixAgreement: fileThirtySixAgreement = {
  apiName: 'fileThirtySixAgreement',
  type: 'action',
  unsanitizedApiName: 'file-thirty-six-agreement',
  osdkMetadata: $osdkMetadata,
};
