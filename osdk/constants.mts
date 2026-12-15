export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-mhlw" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mhlwlaborstandardscompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166JpnMhlw" as const;
export const ONTOLOGY_DISPLAY_NAME = "MHLW Labor-Standards Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating Labor Standards Act (労働基準法) compliance obligations under MHLW's Labour Standards Inspection Office (労働基準監督署), covering 36-agreement overtime filings, workplace safety reporting" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mhlw-labor-standards-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LaborStandardsObligation": "obligationId",
  "ThirtySixAgreement": "agreementId",
  "WorkplaceSafetyReport": "reportId",
  "ComplianceAuditLedger": "ledgerEntryId",
  "OperatorEntity": "operatorId",
  "InspectionOfficeJurisdiction": "jurisdictionId"
} as const;
export const ACTION_BINDINGS = {
  "file-thirty-six-agreement": {
    "objectType": "ThirtySixAgreement",
    "primaryKey": "agreementId"
  },
  "submit-safety-report": {
    "objectType": "WorkplaceSafetyReport",
    "primaryKey": "reportId"
  },
  "register-operator-entity": {
    "objectType": "OperatorEntity",
    "primaryKey": "operatorId"
  },
  "record-audit-entry": {
    "objectType": "ComplianceAuditLedger",
    "primaryKey": "ledgerEntryId"
  },
  "review-obligation-status": {
    "objectType": "LaborStandardsObligation",
    "primaryKey": "obligationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
