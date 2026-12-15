import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordHarvestEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buyerName: {
      displayName: 'BuyerName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cycleId: {
      displayName: 'CycleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    harvestDate: {
      displayName: 'HarvestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    harvestId: {
      displayName: 'HarvestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    qualityGrade: {
      displayName: 'QualityGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    salePricePerKilo: {
      displayName: 'SalePricePerKilo';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    totalWeightKilograms: {
      displayName: 'TotalWeightKilograms';
      multiplicity: false;
      nullable: false;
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
   * Log a harvest event with weight, quality grade, buyer details and sale price against a crop cycle.
   */
  export interface Params {
    readonly buyerName?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cycleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harvestDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly harvestId: ActionParam.PrimitiveType<'string'>;

    readonly qualityGrade: ActionParam.PrimitiveType<'string'>;

    readonly salePricePerKilo?: ActionParam.PrimitiveType<'double'> | null;

    readonly totalWeightKilograms: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a harvest event with weight, quality grade, buyer details and sale price against a crop cycle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordHarvestEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordHarvestEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a harvest event with weight, quality grade, buyer details and sale price against a crop cycle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [buyerName]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [cycleId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} harvestDate
 * @param {ActionParam.PrimitiveType<"string">} harvestId
 * @param {ActionParam.PrimitiveType<"string">} qualityGrade
 * @param {ActionParam.PrimitiveType<"double">} [salePricePerKilo]
 * @param {ActionParam.PrimitiveType<"double">} totalWeightKilograms
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordHarvestEvent extends ActionDefinition<recordHarvestEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordHarvestEvent';
    description: 'Log a harvest event with weight, quality grade, buyer details and sale price against a crop cycle.';
    displayName: 'Record Harvest Event';
    modifiedEntities: {
      HarvestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordHarvestEvent.ParamsDefinition;
    rid: 'ri.action.record-harvest-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-harvest-event';

    signatures: recordHarvestEvent.Signatures;
  };
  apiName: 'recordHarvestEvent';
  type: 'action';
  unsanitizedApiName: 'record-harvest-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordHarvestEvent: recordHarvestEvent = {
  apiName: 'recordHarvestEvent',
  type: 'action',
  unsanitizedApiName: 'record-harvest-event',
  osdkMetadata: $osdkMetadata,
};
