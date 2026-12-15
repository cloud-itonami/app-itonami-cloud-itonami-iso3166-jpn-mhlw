import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-mhlw under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLaborStandardsObligation = defineObject({
  apiName: "LaborStandardsObligation",
  displayName: "Labor Standards Obligation",
  pluralDisplayName: "Labor Standards Obligations",
  description: "A specific statutory obligation under the Labor Standards Act (労働基準法) that an operator must fulfil, such as overtime-limit compliance or safety reporting.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    obligationCode: str(),
    obligationTitle: str(),
    severityLevel: int(),
    isActive: bool(),
    lastReviewedAt: ts(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThirtySixAgreement = defineObject({
  apiName: "ThirtySixAgreement",
  displayName: "36 Agreement (36協定)",
  pluralDisplayName: "36 Agreement (36協定)s",
  description: "A 36-agreement (36協定) filing record under the Labor Standards Act, documenting overtime-limit agreements between employers and labor unions.",
  primaryKeyPropertyApiName: "agreementId",
  titlePropertyApiName: "agreementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    agreementId: str(),
    agreementNumber: str(),
    overtimeHoursLimit: int(),
    holidayWorkHoursLimit: int(),
    isFiled: bool(),
    filedAt: ts(),
    expiryDate: ts(),
    obligationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkplaceSafetyReport = defineObject({
  apiName: "WorkplaceSafetyReport",
  displayName: "Workplace Safety Report",
  pluralDisplayName: "Workplace Safety Reports",
  description: "A workplace safety and health reporting record submitted to MHLW's Labour Standards Inspection Office under Article 68 of the Labor Standards Act.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    reportType: str(),
    incidentDate: ts(),
    affectedWorkerCount: int(),
    isSubmitted: bool(),
    submittedAt: ts(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAuditLedger = defineObject({
  apiName: "ComplianceAuditLedger",
  displayName: "Compliance Audit Ledger",
  pluralDisplayName: "Compliance Audit Ledgers",
  description: "An immutable audit-ledger entry recording compliance actions, decisions, and governance events for traceability under MHLW oversight.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    isVerified: bool(),
    verificationScore: dbl(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Operator Entity",
  pluralDisplayName: "Operator Entitys",
  description: "An incorporated operator entity that engages with MHLW labor-standards compliance services, typically one already using cloud-itonami-iso3166-jpn for Japan market entry.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    legalName: str(),
    corporateNumber: str(),
    workerCount: int(),
    isPublicSectorContractor: bool(),
    registeredAt: ts(),
    jurisdictionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionOfficeJurisdiction = defineObject({
  apiName: "InspectionOfficeJurisdiction",
  displayName: "Labour Standards Inspection Office Jurisdiction",
  pluralDisplayName: "Labour Standards Inspection Office Jurisdictions",
  description: "A Labour Standards Inspection Office (労働基準監督署) jurisdictional area under MHLW that governs compliance oversight for operators in a geographic region.",
  primaryKeyPropertyApiName: "jurisdictionId",
  titlePropertyApiName: "jurisdictionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jurisdictionId: str(),
    officeName: str(),
    prefectureCode: str(),
    coverageArea: str(),
    isActive: bool(),
    lastUpdatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorObligations = defineLink({
  apiName: "operatorObligations",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLaborStandardsObligation,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkObligationAgreements = defineLink({
  apiName: "obligationAgreements",
  one: {
    object: objLaborStandardsObligation,
    metadata: {
      apiName: "agreements",
      displayName: "agreements",
      pluralDisplayName: "agreements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThirtySixAgreement,
    metadata: {
      apiName: "obligation",
      displayName: "obligation",
      pluralDisplayName: "obligation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "obligationId",
});

export const linkOperatorSafetyReports = defineLink({
  apiName: "operatorSafetyReports",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "safetyReports",
      displayName: "safetyReports",
      pluralDisplayName: "safetyReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkplaceSafetyReport,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkJurisdictionOversight = defineLink({
  apiName: "jurisdictionOversight",
  one: {
    object: objInspectionOfficeJurisdiction,
    metadata: {
      apiName: "overseenOperators",
      displayName: "overseenOperators",
      pluralDisplayName: "overseenOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorEntity,
    metadata: {
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jurisdictionId",
});

export const linkAuditLedgerEntries = defineLink({
  apiName: "auditLedgerEntries",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceAuditLedger,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const actionFileThirtySixAgreement = defineCreateObjectAction({
  objectType: objThirtySixAgreement,
  apiName: "file-thirty-six-agreement",
  displayName: "File 36 Agreement",
  description: "Submit a 36-agreement (36協定) overtime-limit filing to the Labour Standards Inspection Office and record the filing timestamp.",
  status: "active",
  parameterConfiguration: {
    agreementId: reqStr(),
    agreementNumber: reqStr(),
    overtimeHoursLimit: reqInt(),
    holidayWorkHoursLimit: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSafetyReport = defineCreateObjectAction({
  objectType: objWorkplaceSafetyReport,
  apiName: "submit-safety-report",
  displayName: "Submit Workplace Safety Report",
  description: "File a workplace safety or health report under Article 68 of the Labor Standards Act and mark it as submitted.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    reportType: reqStr(),
    incidentDate: reqTs(),
    affectedWorkerCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOperatorEntity = defineCreateObjectAction({
  objectType: objOperatorEntity,
  apiName: "register-operator-entity",
  displayName: "Register Operator Entity",
  description: "Register a new incorporated operator entity in the compliance ontology with corporate number and worker-count metadata.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    legalName: reqStr(),
    corporateNumber: reqStr(),
    workerCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objComplianceAuditLedger,
  apiName: "record-audit-entry",
  displayName: "Record Audit Ledger Entry",
  description: "Append an immutable audit-ledger entry capturing a compliance action, decision, or governance event for MHLW traceability.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviewObligationStatus = defineCreateObjectAction({
  objectType: objLaborStandardsObligation,
  apiName: "review-obligation-status",
  displayName: "Review Obligation Status",
  description: "Perform a compliance review of a Labor Standards Act obligation, updating the last-reviewed timestamp and severity assessment.",
  status: "active",
  parameterConfiguration: {
    obligationId: reqStr(),
    obligationCode: reqStr(),
    obligationTitle: reqStr(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
