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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7121 under ADR-2608130100 and ADR-0093.",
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

export const objRoofingJobSite = defineObject({
  apiName: "RoofingJobSite",
  displayName: "Roofing Job Site",
  pluralDisplayName: "Roofing Job Sites",
  description: "A physical roofing job site managed by the coordination actor, including scheduling windows, location, and current operational status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteCode: str(),
    siteAddress: str(),
    scheduledStartDate: ts(),
    scheduledEndDate: ts(),
    activeStatus: bool(),
    roofAreaSquareMeters: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoofingCrewMember = defineObject({
  apiName: "RoofingCrewMember",
  displayName: "Roofing Crew Member",
  pluralDisplayName: "Roofing Crew Members",
  description: "An individual roofing worker assigned to a job site, tracked for scheduling, qualifications, and safety compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewMemberId: str(),
    memberName: str(),
    certificationLevel: str(),
    fallProtectionCertified: bool(),
    lastSafetyInspection: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcernFlag = defineObject({
  apiName: "SafetyConcernFlag",
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "A flagged safety concern raised during roofing operations, requiring review by the site safety officer before any action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flagId: str(),
    concernDescription: str(),
    severityLevel: int(),
    flaggedAt: ts(),
    resolvedStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialsOrder = defineObject({
  apiName: "MaterialsOrder",
  displayName: "Materials Order",
  pluralDisplayName: "Materials Orders",
  description: "A materials order coordinated by the logistics actor for roofing supplies needed at a job site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    materialType: str(),
    quantityUnits: int(),
    estimatedDeliveryDate: ts(),
    orderPlaced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkRecordLog = defineObject({
  apiName: "WorkRecordLog",
  displayName: "Work Record Log",
  pluralDisplayName: "Work Record Logs",
  description: "An immutable log entry recording work activity on a job site, maintained by the coordination actor for audit and operational history.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    logEntryId: str(),
    activityDescription: str(),
    loggedAt: ts(),
    loggedByActorId: str(),
    governorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewScheduleSlot = defineObject({
  apiName: "CrewScheduleSlot",
  displayName: "Crew Schedule Slot",
  pluralDisplayName: "Crew Schedule Slots",
  description: "A scheduled time slot assigning a roofing crew member to a specific job site for a defined work period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    slotId: str(),
    slotStart: ts(),
    slotEnd: ts(),
    slotAssigned: bool(),
    overtimeHours: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteHasCrewMembers = defineLink({
  apiName: "siteHasCrewMembers",
  one: {
    object: objRoofingJobSite,
    metadata: {
      apiName: "crewMembers",
      displayName: "crewMembers",
      pluralDisplayName: "crewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoofingCrewMember,
    metadata: {
      apiName: "assignedJobSite",
      displayName: "assignedJobSite",
      pluralDisplayName: "assignedJobSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteHasSafetyConcerns = defineLink({
  apiName: "siteHasSafetyConcerns",
  one: {
    object: objRoofingJobSite,
    metadata: {
      apiName: "safetyConcernFlags",
      displayName: "safetyConcernFlags",
      pluralDisplayName: "safetyConcernFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "relatedJobSite",
      displayName: "relatedJobSite",
      pluralDisplayName: "relatedJobSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteHasMaterialsOrders = defineLink({
  apiName: "siteHasMaterialsOrders",
  one: {
    object: objRoofingJobSite,
    metadata: {
      apiName: "materialsOrders",
      displayName: "materialsOrders",
      pluralDisplayName: "materialsOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialsOrder,
    metadata: {
      apiName: "orderedForJobSite",
      displayName: "orderedForJobSite",
      pluralDisplayName: "orderedForJobSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewMemberHasScheduleSlots = defineLink({
  apiName: "crewMemberHasScheduleSlots",
  one: {
    object: objRoofingCrewMember,
    metadata: {
      apiName: "scheduleSlots",
      displayName: "scheduleSlots",
      pluralDisplayName: "scheduleSlots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewScheduleSlot,
    metadata: {
      apiName: "assignedCrewMember",
      displayName: "assignedCrewMember",
      pluralDisplayName: "assignedCrewMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteHasWorkRecordLogs = defineLink({
  apiName: "siteHasWorkRecordLogs",
  one: {
    object: objRoofingJobSite,
    metadata: {
      apiName: "workRecordLogs",
      displayName: "workRecordLogs",
      pluralDisplayName: "workRecordLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkRecordLog,
    metadata: {
      apiName: "loggedForJobSite",
      displayName: "loggedForJobSite",
      pluralDisplayName: "loggedForJobSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Creates a new safety concern flag on a job site, escalating to the site safety officer for review. The actor cannot override fall-protection judgments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagId: reqStr(),
    concernDescription: reqStr(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewToSlot = defineCreateObjectAction({
  objectType: objCrewScheduleSlot,
  apiName: "assign-crew-to-slot",
  displayName: "Assign Crew Member to Schedule Slot",
  description: "Assigns a qualified roofing crew member to a specific schedule slot on a job site, validating fall-protection certification before assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    slotId: reqStr(),
    slotStart: reqTs(),
    slotEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceMaterialsOrder = defineCreateObjectAction({
  objectType: objMaterialsOrder,
  apiName: "place-materials-order",
  displayName: "Place Materials Order",
  description: "Submits a materials order for roofing supplies needed at a job site, coordinating with supplier logistics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    materialType: reqStr(),
    quantityUnits: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogWorkActivity = defineCreateObjectAction({
  objectType: objWorkRecordLog,
  apiName: "log-work-activity",
  displayName: "Log Work Activity",
  description: "Records a work activity entry on a job site for audit trail purposes. The actor logs coordination activities only, never roofing-work-execution decisions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    logEntryId: reqStr(),
    activityDescription: reqStr(),
    loggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "resolve-safety-concern",
  displayName: "Resolve Safety Concern",
  description: "Marks a safety concern flag as resolved after the site safety officer has reviewed and addressed the concern.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagId: reqStr(),
    concernDescription: reqStr(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
