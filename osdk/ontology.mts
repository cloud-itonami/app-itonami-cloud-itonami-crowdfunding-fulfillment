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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-crowdfunding-fulfillment under ADR-2608130100 and ADR-0093.",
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

export const objFulfillmentPhase = defineObject({
  apiName: "FulfillmentPhase",
  displayName: "Fulfillment Phase",
  pluralDisplayName: "Fulfillment Phases",
  description: "A phase gate (0–3) in the fulfillment lifecycle, governing when records become eligible for payout release.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseNumber: int(),
    phaseLabel: str(),
    isGateOpen: bool(),
    openedAt: ts(),
    tierId: str(),
    shipmentId: str(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSurveyResponse = defineObject({
  apiName: "SurveyResponse",
  displayName: "Survey Response",
  pluralDisplayName: "Survey Responses",
  description: "A backer's survey answer stored as a reference, never containing personal addresses or custodial data.",
  primaryKeyPropertyApiName: "surveyId",
  titlePropertyApiName: "surveyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    surveyId: str(),
    responseReference: str(),
    surveyType: str(),
    submittedAt: ts(),
    isCustodial: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentRecord = defineObject({
  apiName: "ShipmentRecord",
  displayName: "Shipment Record",
  pluralDisplayName: "Shipment Records",
  description: "An append-only record of a shipment event, requiring a tracking reference the backer can verify.",
  primaryKeyPropertyApiName: "shipmentId",
  titlePropertyApiName: "shipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shipmentId: str(),
    trackingReference: str(),
    carrierName: str(),
    shippedAt: ts(),
    isVerified: bool(),
    surveyId: str(),
    accountabilityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only audit entry recording state transitions and governance decisions in the fulfillment pipeline.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    actorId: str(),
    occurredAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRewardTier = defineObject({
  apiName: "RewardTier",
  displayName: "Reward Tier",
  pluralDisplayName: "Reward Tiers",
  description: "A reward tier defined in the campaign, governing what fulfillment obligations apply to backers at each tier.",
  primaryKeyPropertyApiName: "tierId",
  titlePropertyApiName: "tierId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tierId: str(),
    tierName: str(),
    contributionAmount: dbl(),
    fulfillmentObligations: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCreatorAccountability = defineObject({
  apiName: "CreatorAccountability",
  displayName: "Creator Accountability",
  pluralDisplayName: "Creator Accountabilitys",
  description: "A record tracking creator communication status and fulfillment progress, addressing the risk of creators going quiet.",
  primaryKeyPropertyApiName: "accountabilityId",
  titlePropertyApiName: "accountabilityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    accountabilityId: str(),
    lastUpdateAt: ts(),
    isResponsive: bool(),
    fulfillmentProgressPercent: dbl(),
    riskLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTierHasFulfillmentPhase = defineLink({
  apiName: "tierHasFulfillmentPhase",
  one: {
    object: objRewardTier,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFulfillmentPhase,
    metadata: {
      apiName: "tier",
      displayName: "tier",
      pluralDisplayName: "tier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tierId",
});

export const linkShipmentBelongsToPhase = defineLink({
  apiName: "shipmentBelongsToPhase",
  one: {
    object: objShipmentRecord,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFulfillmentPhase,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "shipmentId",
});

export const linkSurveyResponseLinkedToShipment = defineLink({
  apiName: "surveyResponseLinkedToShipment",
  one: {
    object: objSurveyResponse,
    metadata: {
      apiName: "responses",
      displayName: "responses",
      pluralDisplayName: "responses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentRecord,
    metadata: {
      apiName: "shipment",
      displayName: "shipment",
      pluralDisplayName: "shipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "surveyId",
});

export const linkAuditEntryRecordsPhaseTransition = defineLink({
  apiName: "auditEntryRecordsPhaseTransition",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "entries",
      displayName: "entries",
      pluralDisplayName: "entries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFulfillmentPhase,
    metadata: {
      apiName: "phaseRef4",
      displayName: "phaseRef4",
      pluralDisplayName: "phaseRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkCreatorAccountabilityTracksShipment = defineLink({
  apiName: "creatorAccountabilityTracksShipment",
  one: {
    object: objCreatorAccountability,
    metadata: {
      apiName: "trackedShipments",
      displayName: "trackedShipments",
      pluralDisplayName: "trackedShipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentRecord,
    metadata: {
      apiName: "accountability",
      displayName: "accountability",
      pluralDisplayName: "accountability",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "accountabilityId",
});

export const actionOpenFulfillmentPhase = defineCreateObjectAction({
  objectType: objFulfillmentPhase,
  apiName: "open-fulfillment-phase",
  displayName: "Open Fulfillment Phase",
  description: "Opens a phase gate (0–3) to allow record entry and transitions the fulfillment lifecycle forward.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseNumber: reqInt(),
    phaseLabel: reqStr(),
    isGateOpen: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogShipmentWithTracking = defineCreateObjectAction({
  objectType: objShipmentRecord,
  apiName: "log-shipment-with-tracking",
  displayName: "Log Shipment",
  description: "Appends a shipment record requiring a verifiable tracking reference; refuses entry without one.",
  status: "active",
  parameterConfiguration: {
    shipmentId: reqStr(),
    trackingReference: reqStr(),
    carrierName: reqStr(),
    shippedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSurveyResponse = defineCreateObjectAction({
  objectType: objSurveyResponse,
  apiName: "record-survey-response",
  displayName: "Record Survey Response",
  description: "Stores a backer survey answer as an opaque reference, enforcing the no-PII constraint.",
  status: "active",
  parameterConfiguration: {
    surveyId: reqStr(),
    responseReference: reqStr(),
    surveyType: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable entry to the audit ledger recording a state transition or governance decision.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateCreatorAccountability = defineCreateObjectAction({
  objectType: objCreatorAccountability,
  apiName: "update-creator-accountability",
  displayName: "Update Creator Accountability",
  description: "Updates the creator's responsiveness status and fulfillment progress percentage.",
  status: "active",
  parameterConfiguration: {
    accountabilityId: reqStr(),
    lastUpdateAt: reqTs(),
    isResponsive: reqBool(),
    fulfillmentProgressPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
