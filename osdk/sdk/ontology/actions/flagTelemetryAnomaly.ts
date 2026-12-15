import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagTelemetryAnomaly {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    eventId: {
      displayName: 'EventId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventTimestamp: {
      displayName: 'EventTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    eventType: {
      displayName: 'EventType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gpsLatitude: {
      displayName: 'GpsLatitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    gpsLongitude: {
      displayName: 'GpsLongitude';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sensorReading: {
      displayName: 'SensorReading';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Mark a telemetry event as anomalous for review by the grower or governor.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eventId: ActionParam.PrimitiveType<'string'>;

    readonly eventTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly eventType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gpsLatitude: ActionParam.PrimitiveType<'double'>;

    readonly gpsLongitude?: ActionParam.PrimitiveType<'double'> | null;

    readonly robotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sensorReading?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a telemetry event as anomalous for review by the grower or governor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagTelemetryAnomaly.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagTelemetryAnomaly.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a telemetry event as anomalous for review by the grower or governor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} eventId
 * @param {ActionParam.PrimitiveType<"timestamp">} eventTimestamp
 * @param {ActionParam.PrimitiveType<"string">} eventType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} gpsLatitude
 * @param {ActionParam.PrimitiveType<"double">} [gpsLongitude]
 * @param {ActionParam.PrimitiveType<"string">} [robotId]
 * @param {ActionParam.PrimitiveType<"double">} [sensorReading]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagTelemetryAnomaly extends ActionDefinition<flagTelemetryAnomaly.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagTelemetryAnomaly';
    description: 'Mark a telemetry event as anomalous for review by the grower or governor.';
    displayName: 'Flag Telemetry Anomaly';
    modifiedEntities: {
      TelemetryEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: flagTelemetryAnomaly.ParamsDefinition;
    rid: 'ri.action.flag-telemetry-anomaly';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-telemetry-anomaly';

    signatures: flagTelemetryAnomaly.Signatures;
  };
  apiName: 'flagTelemetryAnomaly';
  type: 'action';
  unsanitizedApiName: 'flag-telemetry-anomaly';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagTelemetryAnomaly: flagTelemetryAnomaly = {
  apiName: 'flagTelemetryAnomaly',
  type: 'action',
  unsanitizedApiName: 'flag-telemetry-anomaly',
  osdkMetadata: $osdkMetadata,
};
