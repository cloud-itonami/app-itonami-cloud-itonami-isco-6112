import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerGardenPlot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    areaSquareMeters: {
      displayName: 'AreaSquareMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    irrigationMethod: {
      displayName: 'IrrigationMethod';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    lastHarvestDate: {
      displayName: 'LastHarvestDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    plotId: {
      displayName: 'PlotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    plotName: {
      displayName: 'PlotName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    soilType: {
      displayName: 'SoilType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Register a new field plot with soil classification, area measurement and irrigation method for the grower's operating record.
   */
  export interface Params {
    readonly areaSquareMeters: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly irrigationMethod?: ActionParam.PrimitiveType<'string'> | null;

    readonly lastHarvestDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly plotId: ActionParam.PrimitiveType<'string'>;

    readonly plotName: ActionParam.PrimitiveType<'string'>;

    readonly robotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly soilType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new field plot with soil classification, area measurement and irrigation method for the grower's operating record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerGardenPlot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerGardenPlot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new field plot with soil classification, area measurement and irrigation method for the grower's operating record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} areaSquareMeters
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [irrigationMethod]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHarvestDate]
 * @param {ActionParam.PrimitiveType<"string">} plotId
 * @param {ActionParam.PrimitiveType<"string">} plotName
 * @param {ActionParam.PrimitiveType<"string">} [robotId]
 * @param {ActionParam.PrimitiveType<"string">} soilType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerGardenPlot extends ActionDefinition<registerGardenPlot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerGardenPlot';
    description: "Register a new field plot with soil classification, area measurement and irrigation method for the grower's operating record.";
    displayName: 'Register Garden Plot';
    modifiedEntities: {
      MarketGardenPlot: {
        created: true;
        modified: false;
      };
    };
    parameters: registerGardenPlot.ParamsDefinition;
    rid: 'ri.action.register-garden-plot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-garden-plot';

    signatures: registerGardenPlot.Signatures;
  };
  apiName: 'registerGardenPlot';
  type: 'action';
  unsanitizedApiName: 'register-garden-plot';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerGardenPlot: registerGardenPlot = {
  apiName: 'registerGardenPlot',
  type: 'action',
  unsanitizedApiName: 'register-garden-plot',
  osdkMetadata: $osdkMetadata,
};
