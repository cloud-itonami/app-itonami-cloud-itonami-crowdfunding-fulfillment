export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-crowdfunding-fulfillment" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-crowdfun-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.crowdfundingfulfillment" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiCrowdfundingFu" as const;
export const ONTOLOGY_DISPLAY_NAME = "Rewards Crowdfunding Fulfillment Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking surveys, delivery phases, and creator accountability records that unlock payout release gates in a rewards crowdfunding fulfillment actor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/crowdfunding-fulfillment-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FulfillmentPhase": "phaseId",
  "SurveyResponse": "surveyId",
  "ShipmentRecord": "shipmentId",
  "AuditLedgerEntry": "entryId",
  "RewardTier": "tierId",
  "CreatorAccountability": "accountabilityId"
} as const;
export const ACTION_BINDINGS = {
  "open-fulfillment-phase": {
    "objectType": "FulfillmentPhase",
    "primaryKey": "phaseId"
  },
  "log-shipment-with-tracking": {
    "objectType": "ShipmentRecord",
    "primaryKey": "shipmentId"
  },
  "record-survey-response": {
    "objectType": "SurveyResponse",
    "primaryKey": "surveyId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "update-creator-accountability": {
    "objectType": "CreatorAccountability",
    "primaryKey": "accountabilityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
