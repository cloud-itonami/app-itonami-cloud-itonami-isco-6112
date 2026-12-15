import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernorGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeGateCount: {
      displayName: 'ActiveGateCount';
      multiplicity: false;
      nullable: true;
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
      nullable: false;
      type: 'string';
    };
    governorPolicyVersion: {
      displayName: 'GovernorPolicyVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    humanSignoffRequired: {
      displayName: 'HumanSignoffRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastPolicyUpdate: {
      displayName: 'LastPolicyUpdate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Provide human sign-off for a high or safety-critical robot action that requires governor approval.
   */
  export interface Params {
    readonly activeGateCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly governorPolicyVersion: ActionParam.PrimitiveType<'string'>;

    readonly humanSignoffRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly lastPolicyUpdate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Provide human sign-off for a high or safety-critical robot action that requires governor approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernorGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernorGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Provide human sign-off for a high or safety-critical robot action that requires governor approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [activeGateCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"string">} governorPolicyVersion
 * @param {ActionParam.PrimitiveType<"boolean">} humanSignoffRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} lastPolicyUpdate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernorGate extends ActionDefinition<approveGovernorGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernorGate';
    description: 'Provide human sign-off for a high or safety-critical robot action that requires governor approval.';
    displayName: 'Approve Governor Gate';
    modifiedEntities: {
      MarketGardenGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernorGate.ParamsDefinition;
    rid: 'ri.action.approve-governor-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governor-gate';

    signatures: approveGovernorGate.Signatures;
  };
  apiName: 'approveGovernorGate';
  type: 'action';
  unsanitizedApiName: 'approve-governor-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernorGate: approveGovernorGate = {
  apiName: 'approveGovernorGate',
  type: 'action',
  unsanitizedApiName: 'approve-governor-gate',
  osdkMetadata: $osdkMetadata,
};
