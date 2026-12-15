export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7121" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-712-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.roofingcrewcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7121" as const;
export const ONTOLOGY_DISPLAY_NAME = "Roofing Crew Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a governor-gated actor that coordinates job-site scheduling, crew logistics, safety-concern flagging, and materials-order coordination for ISCO-08 7121 roofing crews." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/roofing-crew-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RoofingJobSite": "entityId",
  "RoofingCrewMember": "entityId",
  "SafetyConcernFlag": "entityId",
  "MaterialsOrder": "entityId",
  "WorkRecordLog": "entityId",
  "CrewScheduleSlot": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "assign-crew-to-slot": {
    "objectType": "CrewScheduleSlot",
    "primaryKey": "entityId"
  },
  "place-materials-order": {
    "objectType": "MaterialsOrder",
    "primaryKey": "entityId"
  },
  "log-work-activity": {
    "objectType": "WorkRecordLog",
    "primaryKey": "entityId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
