import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchRobotTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batteryLevelPercent: {
      displayName: 'BatteryLevelPercent';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    lastMaintenanceDate: {
      displayName: 'LastMaintenanceDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operationalStatus: {
      displayName: 'OperationalStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotModel: {
      displayName: 'RobotModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    telemetryUplinkActive: {
      displayName: 'TelemetryUplinkActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Assign a field operation task (sowing, weeding, irrigation-check) to the robot, subject to governor gating.
   */
  export interface Params {
    readonly batteryLevelPercent: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly lastMaintenanceDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly operationalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly robotModel: ActionParam.PrimitiveType<'string'>;

    readonly telemetryUplinkActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign a field operation task (sowing, weeding, irrigation-check) to the robot, subject to governor gating.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchRobotTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchRobotTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign a field operation task (sowing, weeding, irrigation-check) to the robot, subject to governor gating.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} batteryLevelPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastMaintenanceDate
 * @param {ActionParam.PrimitiveType<"string">} [operationalStatus]
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"string">} robotModel
 * @param {ActionParam.PrimitiveType<"boolean">} [telemetryUplinkActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchRobotTask extends ActionDefinition<dispatchRobotTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchRobotTask';
    description: 'Assign a field operation task (sowing, weeding, irrigation-check) to the robot, subject to governor gating.';
    displayName: 'Dispatch Robot Task';
    modifiedEntities: {
      FieldRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchRobotTask.ParamsDefinition;
    rid: 'ri.action.dispatch-robot-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-robot-task';

    signatures: dispatchRobotTask.Signatures;
  };
  apiName: 'dispatchRobotTask';
  type: 'action';
  unsanitizedApiName: 'dispatch-robot-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchRobotTask: dispatchRobotTask = {
  apiName: 'dispatchRobotTask',
  type: 'action',
  unsanitizedApiName: 'dispatch-robot-task',
  osdkMetadata: $osdkMetadata,
};
