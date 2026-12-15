import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LaborStandardsObligation } from './LaborStandardsObligation.js';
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

export namespace ThirtySixAgreement {
  export type PropertyKeys =
    | 'agreementId'
    | 'agreementNumber'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expiryDate'
    | 'filedAt'
    | 'governanceStatus'
    | 'holidayWorkHoursLimit'
    | 'isFiled'
    | 'obligationId'
    | 'overtimeHoursLimit'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly obligation: $SingleLinkAccessor<LaborStandardsObligation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AgreementId'
     */
    readonly agreementId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AgreementNumber'
     */
    readonly agreementNumber: $PropType['string'] | undefined;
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
     *   display name: 'ExpiryDate'
     */
    readonly expiryDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FiledAt'
     */
    readonly filedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HolidayWorkHoursLimit'
     */
    readonly holidayWorkHoursLimit: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFiled'
     */
    readonly isFiled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObligationId'
     */
    readonly obligationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OvertimeHoursLimit'
     */
    readonly overtimeHoursLimit: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ThirtySixAgreement, ThirtySixAgreement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ThirtySixAgreement.Props = keyof ThirtySixAgreement.Props,
  > = $Osdk.Instance<ThirtySixAgreement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ThirtySixAgreement.Props = keyof ThirtySixAgreement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ThirtySixAgreement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ThirtySixAgreement';
  primaryKeyApiName: 'agreementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ThirtySixAgreement.ObjectSet;
    props: ThirtySixAgreement.Props;
    linksType: ThirtySixAgreement.Links;
    strictProps: ThirtySixAgreement.StrictProps;
    requiredProps: 'agreementId';
    apiName: 'ThirtySixAgreement';
    description: 'A 36-agreement (36協定) filing record under the Labor Standards Act, documenting overtime-limit agreements between employers and labor unions.';
    displayName: '36 Agreement (36協定)';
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
      obligation: $ObjectMetadata.Link<LaborStandardsObligation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'agreementId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AgreementId'
       */
      agreementId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AgreementNumber'
       */
      agreementNumber: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExpiryDate'
       */
      expiryDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FiledAt'
       */
      filedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HolidayWorkHoursLimit'
       */
      holidayWorkHoursLimit: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFiled'
       */
      isFiled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObligationId'
       */
      obligationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OvertimeHoursLimit'
       */
      overtimeHoursLimit: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.ThirtySixAgreement';
    status: 'ACTIVE';
    titleProperty: 'agreementId';
    type: 'object';
    visibility: undefined;
  };
}

export const ThirtySixAgreement = {
  type: 'object',
  apiName: 'ThirtySixAgreement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'agreementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ThirtySixAgreement',
  },
} satisfies ThirtySixAgreement & { internalDoNotUseMetadata: { rid: string } } as ThirtySixAgreement;
