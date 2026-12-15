import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketGardenPlot } from './MarketGardenPlot.js';
import type { HarvestRecord } from './HarvestRecord.js';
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

export namespace CropCycle {
  export type PropertyKeys =
    | 'actualHarvestDate'
    | 'createdAt'
    | 'cropVariety'
    | 'cycleId'
    | 'cycleStatus'
    | 'egressPermitted'
    | 'executionMode'
    | 'expectedHarvestDate'
    | 'governanceStatus'
    | 'plotId'
    | 'sowingDate'
    | 'updatedAt'
    | 'validationDigest'
    | 'yieldKilograms';

  export interface Links {
    readonly harvestRecords: HarvestRecord.ObjectSet;
    readonly parentPlot: $SingleLinkAccessor<MarketGardenPlot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActualHarvestDate'
     */
    readonly actualHarvestDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CropVariety'
     */
    readonly cropVariety: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CycleId'
     */
    readonly cycleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CycleStatus'
     */
    readonly cycleStatus: $PropType['string'] | undefined;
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
     *   display name: 'ExpectedHarvestDate'
     */
    readonly expectedHarvestDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlotId'
     */
    readonly plotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SowingDate'
     */
    readonly sowingDate: $PropType['timestamp'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'YieldKilograms'
     */
    readonly yieldKilograms: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CropCycle, CropCycle.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CropCycle.Props = keyof CropCycle.Props,
  > = $Osdk.Instance<CropCycle, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CropCycle.Props = keyof CropCycle.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CropCycle extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CropCycle';
  primaryKeyApiName: 'cycleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CropCycle.ObjectSet;
    props: CropCycle.Props;
    linksType: CropCycle.Links;
    strictProps: CropCycle.StrictProps;
    requiredProps: 'cycleId';
    apiName: 'CropCycle';
    description: 'A single growing cycle for a crop variety on a specific plot, from sowing through harvest.';
    displayName: 'Crop Cycle';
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
      harvestRecords: $ObjectMetadata.Link<HarvestRecord, true>;
      parentPlot: $ObjectMetadata.Link<MarketGardenPlot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'cycleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActualHarvestDate'
       */
      actualHarvestDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CropVariety'
       */
      cropVariety: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CycleId'
       */
      cycleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CycleStatus'
       */
      cycleStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExpectedHarvestDate'
       */
      expectedHarvestDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlotId'
       */
      plotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SowingDate'
       */
      sowingDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'YieldKilograms'
       */
      yieldKilograms: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.CropCycle';
    status: 'ACTIVE';
    titleProperty: 'cycleId';
    type: 'object';
    visibility: undefined;
  };
}

export const CropCycle = {
  type: 'object',
  apiName: 'CropCycle',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'cycleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CropCycle',
  },
} satisfies CropCycle & { internalDoNotUseMetadata: { rid: string } } as CropCycle;
