import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CropCycle } from './CropCycle.js';
import type { FieldRobot } from './FieldRobot.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MarketGardenPlot {
  export type PropertyKeys =
    | 'areaSquareMeters'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'irrigationMethod'
    | 'lastHarvestDate'
    | 'plotId'
    | 'plotName'
    | 'robotId'
    | 'soilType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cropCycles: CropCycle.ObjectSet;
    readonly operatingRobot: $SingleLinkAccessor<FieldRobot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AreaSquareMeters'
     */
    readonly areaSquareMeters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IrrigationMethod'
     */
    readonly irrigationMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastHarvestDate'
     */
    readonly lastHarvestDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlotId'
     */
    readonly plotId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PlotName'
     */
    readonly plotName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotId'
     */
    readonly robotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SoilType'
     */
    readonly soilType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MarketGardenPlot, MarketGardenPlot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketGardenPlot.Props = keyof MarketGardenPlot.Props,
  > = $Osdk.Instance<MarketGardenPlot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketGardenPlot.Props = keyof MarketGardenPlot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MarketGardenPlot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MarketGardenPlot';
  primaryKeyApiName: 'plotId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MarketGardenPlot.ObjectSet;
    props: MarketGardenPlot.Props;
    linksType: MarketGardenPlot.Links;
    strictProps: MarketGardenPlot.StrictProps;
    requiredProps: 'plotId';
    apiName: 'MarketGardenPlot';
    description: 'A physical field plot managed by an independent market gardener, tracked with soil, crop and yield records.';
    displayName: 'Market Garden Plot';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      cropCycles: $ObjectMetadata.Link<CropCycle, true>;
      operatingRobot: $ObjectMetadata.Link<FieldRobot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'plotId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AreaSquareMeters'
       */
      areaSquareMeters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IrrigationMethod'
       */
      irrigationMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastHarvestDate'
       */
      lastHarvestDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlotId'
       */
      plotId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlotName'
       */
      plotName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotId'
       */
      robotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SoilType'
       */
      soilType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MarketGardenPlot';
    status: 'ACTIVE';
    titleProperty: 'plotId';
    type: 'object';
    visibility: undefined;
  };
}

export const MarketGardenPlot = {
  type: 'object',
  apiName: 'MarketGardenPlot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'plotId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MarketGardenPlot',
  },
} satisfies MarketGardenPlot & { internalDoNotUseMetadata: { rid: string } } as MarketGardenPlot;
