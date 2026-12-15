import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RoofingCrewMember } from './RoofingCrewMember.js';
import type { SafetyConcernFlag } from './SafetyConcernFlag.js';
import type { MaterialsOrder } from './MaterialsOrder.js';
import type { WorkRecordLog } from './WorkRecordLog.js';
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

export namespace RoofingJobSite {
  export type PropertyKeys =
    | 'activeStatus'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'roofAreaSquareMeters'
    | 'scheduledEndDate'
    | 'scheduledStartDate'
    | 'siteAddress'
    | 'siteCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly crewMembers: RoofingCrewMember.ObjectSet;
    readonly materialsOrders: MaterialsOrder.ObjectSet;
    readonly safetyConcernFlags: SafetyConcernFlag.ObjectSet;
    readonly workRecordLogs: WorkRecordLog.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveStatus'
     */
    readonly activeStatus: $PropType['boolean'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'RoofAreaSquareMeters'
     */
    readonly roofAreaSquareMeters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledEndDate'
     */
    readonly scheduledEndDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledStartDate'
     */
    readonly scheduledStartDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteAddress'
     */
    readonly siteAddress: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteCode'
     */
    readonly siteCode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RoofingJobSite, RoofingJobSite.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RoofingJobSite.Props = keyof RoofingJobSite.Props,
  > = $Osdk.Instance<RoofingJobSite, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RoofingJobSite.Props = keyof RoofingJobSite.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RoofingJobSite extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RoofingJobSite';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RoofingJobSite.ObjectSet;
    props: RoofingJobSite.Props;
    linksType: RoofingJobSite.Links;
    strictProps: RoofingJobSite.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RoofingJobSite';
    description: 'A physical roofing job site managed by the coordination actor, including scheduling windows, location, and current operational status.';
    displayName: 'Roofing Job Site';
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
      crewMembers: $ObjectMetadata.Link<RoofingCrewMember, true>;
      materialsOrders: $ObjectMetadata.Link<MaterialsOrder, true>;
      safetyConcernFlags: $ObjectMetadata.Link<SafetyConcernFlag, true>;
      workRecordLogs: $ObjectMetadata.Link<WorkRecordLog, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveStatus'
       */
      activeStatus: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'RoofAreaSquareMeters'
       */
      roofAreaSquareMeters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledEndDate'
       */
      scheduledEndDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledStartDate'
       */
      scheduledStartDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteAddress'
       */
      siteAddress: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteCode'
       */
      siteCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RoofingJobSite';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RoofingJobSite = {
  type: 'object',
  apiName: 'RoofingJobSite',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RoofingJobSite',
  },
} satisfies RoofingJobSite & { internalDoNotUseMetadata: { rid: string } } as RoofingJobSite;
