export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-6112" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-611-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marketgardenisco6112" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco6112" as const;
export const ONTOLOGY_DISPLAY_NAME = "Market Garden Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "An ontology for independent smallholder market gardening operations where a field robot performs sowing, weeding, irrigation-check and harvest-support work under a governor-gated actor, with grower-ow" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/market-garden-isco-6112-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketGardenPlot": "plotId",
  "CropCycle": "cycleId",
  "FieldRobot": "robotId",
  "MarketGardenGovernor": "governorId",
  "HarvestRecord": "harvestId",
  "TelemetryEvent": "eventId"
} as const;
export const ACTION_BINDINGS = {
  "register-garden-plot": {
    "objectType": "MarketGardenPlot",
    "primaryKey": "plotId"
  },
  "initiate-crop-cycle": {
    "objectType": "CropCycle",
    "primaryKey": "cycleId"
  },
  "approve-governor-gate": {
    "objectType": "MarketGardenGovernor",
    "primaryKey": "governorId"
  },
  "record-harvest-event": {
    "objectType": "HarvestRecord",
    "primaryKey": "harvestId"
  },
  "dispatch-robot-task": {
    "objectType": "FieldRobot",
    "primaryKey": "robotId"
  },
  "flag-telemetry-anomaly": {
    "objectType": "TelemetryEvent",
    "primaryKey": "eventId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
