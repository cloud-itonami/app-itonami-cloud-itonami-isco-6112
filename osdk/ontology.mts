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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-6112 under ADR-2608130100 and ADR-0093.",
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

export const objMarketGardenPlot = defineObject({
  apiName: "MarketGardenPlot",
  displayName: "Market Garden Plot",
  pluralDisplayName: "Market Garden Plots",
  description: "A physical field plot managed by an independent market gardener, tracked with soil, crop and yield records.",
  primaryKeyPropertyApiName: "plotId",
  titlePropertyApiName: "plotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    plotId: str(),
    plotName: str(),
    areaSquareMeters: dbl(),
    soilType: str(),
    irrigationMethod: str(),
    lastHarvestDate: ts(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCropCycle = defineObject({
  apiName: "CropCycle",
  displayName: "Crop Cycle",
  pluralDisplayName: "Crop Cycles",
  description: "A single growing cycle for a crop variety on a specific plot, from sowing through harvest.",
  primaryKeyPropertyApiName: "cycleId",
  titlePropertyApiName: "cycleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cycleId: str(),
    cropVariety: str(),
    sowingDate: ts(),
    expectedHarvestDate: ts(),
    actualHarvestDate: ts(),
    yieldKilograms: dbl(),
    cycleStatus: str(),
    plotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldRobot = defineObject({
  apiName: "FieldRobot",
  displayName: "Field Robot",
  pluralDisplayName: "Field Robots",
  description: "An autonomous field robot that performs sowing, weeding, irrigation-check and harvest-support tasks under governor gating.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    robotModel: str(),
    batteryLevelPercent: int(),
    lastMaintenanceDate: ts(),
    operationalStatus: str(),
    telemetryUplinkActive: bool(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketGardenGovernor = defineObject({
  apiName: "MarketGardenGovernor",
  displayName: "Market Garden Governor",
  pluralDisplayName: "Market Garden Governors",
  description: "The governance actor that gates robot actions by risk level, requiring human sign-off for high or safety-critical operations.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorPolicyVersion: str(),
    humanSignoffRequired: bool(),
    lastPolicyUpdate: ts(),
    activeGateCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarvestRecord = defineObject({
  apiName: "HarvestRecord",
  displayName: "Harvest Record",
  pluralDisplayName: "Harvest Records",
  description: "A grower-owned record of a harvest event including quantity, quality grade and buyer information.",
  primaryKeyPropertyApiName: "harvestId",
  titlePropertyApiName: "harvestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    harvestId: str(),
    harvestDate: ts(),
    totalWeightKilograms: dbl(),
    qualityGrade: str(),
    buyerName: str(),
    salePricePerKilo: dbl(),
    cycleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTelemetryEvent = defineObject({
  apiName: "TelemetryEvent",
  displayName: "Telemetry Event",
  pluralDisplayName: "Telemetry Events",
  description: "A single telemetry data point emitted by the field robot during field operations.",
  primaryKeyPropertyApiName: "eventId",
  titlePropertyApiName: "eventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eventId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    gpsLatitude: dbl(),
    gpsLongitude: dbl(),
    sensorReading: dbl(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlotContainsCropCycle = defineLink({
  apiName: "plotContainsCropCycle",
  one: {
    object: objMarketGardenPlot,
    metadata: {
      apiName: "cropCycles",
      displayName: "cropCycles",
      pluralDisplayName: "cropCycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCropCycle,
    metadata: {
      apiName: "parentPlot",
      displayName: "parentPlot",
      pluralDisplayName: "parentPlot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "plotId",
});

export const linkRobotOperatesOnPlot = defineLink({
  apiName: "robotOperatesOnPlot",
  one: {
    object: objFieldRobot,
    metadata: {
      apiName: "assignedPlots",
      displayName: "assignedPlots",
      pluralDisplayName: "assignedPlots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketGardenPlot,
    metadata: {
      apiName: "operatingRobot",
      displayName: "operatingRobot",
      pluralDisplayName: "operatingRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "robotId",
});

export const linkGovernorGatesRobot = defineLink({
  apiName: "governorGatesRobot",
  one: {
    object: objMarketGardenGovernor,
    metadata: {
      apiName: "governedRobots",
      displayName: "governedRobots",
      pluralDisplayName: "governedRobots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldRobot,
    metadata: {
      apiName: "governingAuthority",
      displayName: "governingAuthority",
      pluralDisplayName: "governingAuthority",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkCropCycleYieldsHarvest = defineLink({
  apiName: "cropCycleYieldsHarvest",
  one: {
    object: objCropCycle,
    metadata: {
      apiName: "harvestRecords",
      displayName: "harvestRecords",
      pluralDisplayName: "harvestRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarvestRecord,
    metadata: {
      apiName: "sourceCycle",
      displayName: "sourceCycle",
      pluralDisplayName: "sourceCycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cycleId",
});

export const linkRobotEmitsTelemetry = defineLink({
  apiName: "robotEmitsTelemetry",
  one: {
    object: objFieldRobot,
    metadata: {
      apiName: "telemetryEvents",
      displayName: "telemetryEvents",
      pluralDisplayName: "telemetryEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTelemetryEvent,
    metadata: {
      apiName: "emittingRobot",
      displayName: "emittingRobot",
      pluralDisplayName: "emittingRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "robotId",
});

export const actionRegisterGardenPlot = defineCreateObjectAction({
  objectType: objMarketGardenPlot,
  apiName: "register-garden-plot",
  displayName: "Register Garden Plot",
  description: "Register a new field plot with soil classification, area measurement and irrigation method for the grower's operating record.",
  status: "active",
  parameterConfiguration: {
    plotId: reqStr(),
    plotName: reqStr(),
    areaSquareMeters: reqDbl(),
    soilType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateCropCycle = defineCreateObjectAction({
  objectType: objCropCycle,
  apiName: "initiate-crop-cycle",
  displayName: "Initiate Crop Cycle",
  description: "Start a new crop cycle by specifying the crop variety, sowing date and linking it to a garden plot.",
  status: "active",
  parameterConfiguration: {
    cycleId: reqStr(),
    cropVariety: reqStr(),
    sowingDate: reqTs(),
    expectedHarvestDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorGate = defineCreateObjectAction({
  objectType: objMarketGardenGovernor,
  apiName: "approve-governor-gate",
  displayName: "Approve Governor Gate",
  description: "Provide human sign-off for a high or safety-critical robot action that requires governor approval.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorPolicyVersion: reqStr(),
    humanSignoffRequired: reqBool(),
    lastPolicyUpdate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordHarvestEvent = defineCreateObjectAction({
  objectType: objHarvestRecord,
  apiName: "record-harvest-event",
  displayName: "Record Harvest Event",
  description: "Log a harvest event with weight, quality grade, buyer details and sale price against a crop cycle.",
  status: "active",
  parameterConfiguration: {
    harvestId: reqStr(),
    harvestDate: reqTs(),
    totalWeightKilograms: reqDbl(),
    qualityGrade: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotTask = defineCreateObjectAction({
  objectType: objFieldRobot,
  apiName: "dispatch-robot-task",
  displayName: "Dispatch Robot Task",
  description: "Assign a field operation task (sowing, weeding, irrigation-check) to the robot, subject to governor gating.",
  status: "active",
  parameterConfiguration: {
    robotId: reqStr(),
    robotModel: reqStr(),
    batteryLevelPercent: reqInt(),
    lastMaintenanceDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagTelemetryAnomaly = defineCreateObjectAction({
  objectType: objTelemetryEvent,
  apiName: "flag-telemetry-anomaly",
  displayName: "Flag Telemetry Anomaly",
  description: "Mark a telemetry event as anomalous for review by the grower or governor.",
  status: "active",
  parameterConfiguration: {
    eventId: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    gpsLatitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
