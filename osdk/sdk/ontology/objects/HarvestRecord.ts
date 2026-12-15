import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CropCycle } from './CropCycle.js';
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

export namespace HarvestRecord {
  export type PropertyKeys =
    | 'buyerName'
    | 'createdAt'
    | 'cycleId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'harvestDate'
    | 'harvestId'
    | 'qualityGrade'
    | 'salePricePerKilo'
    | 'totalWeightKilograms'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceCycle: $SingleLinkAccessor<CropCycle>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BuyerName'
     */
    readonly buyerName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CycleId'
     */
    readonly cycleId: $PropType['string'] | undefined;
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
     *   display name: 'HarvestDate'
     */
    readonly harvestDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HarvestId'
     */
    readonly harvestId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'QualityGrade'
     */
    readonly qualityGrade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SalePricePerKilo'
     */
    readonly salePricePerKilo: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalWeightKilograms'
     */
    readonly totalWeightKilograms: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HarvestRecord, HarvestRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HarvestRecord.Props = keyof HarvestRecord.Props,
  > = $Osdk.Instance<HarvestRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HarvestRecord.Props = keyof HarvestRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HarvestRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HarvestRecord';
  primaryKeyApiName: 'harvestId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HarvestRecord.ObjectSet;
    props: HarvestRecord.Props;
    linksType: HarvestRecord.Links;
    strictProps: HarvestRecord.StrictProps;
    requiredProps: 'harvestId';
    apiName: 'HarvestRecord';
    description: 'A grower-owned record of a harvest event including quantity, quality grade and buyer information.';
    displayName: 'Harvest Record';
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
      sourceCycle: $ObjectMetadata.Link<CropCycle, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'harvestId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BuyerName'
       */
      buyerName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CycleId'
       */
      cycleId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HarvestDate'
       */
      harvestDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HarvestId'
       */
      harvestId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QualityGrade'
       */
      qualityGrade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SalePricePerKilo'
       */
      salePricePerKilo: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalWeightKilograms'
       */
      totalWeightKilograms: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.HarvestRecord';
    status: 'ACTIVE';
    titleProperty: 'harvestId';
    type: 'object';
    visibility: undefined;
  };
}

export const HarvestRecord = {
  type: 'object',
  apiName: 'HarvestRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'harvestId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HarvestRecord',
  },
} satisfies HarvestRecord & { internalDoNotUseMetadata: { rid: string } } as HarvestRecord;
