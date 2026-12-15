import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewToSlot {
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
    entityId: {
      displayName: 'EntityId';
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
    overtimeHours: {
      displayName: 'OvertimeHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    slotAssigned: {
      displayName: 'SlotAssigned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    slotEnd: {
      displayName: 'SlotEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    slotId: {
      displayName: 'SlotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    slotStart: {
      displayName: 'SlotStart';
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
   * Assigns a qualified roofing crew member to a specific schedule slot on a job site, validating fall-protection certification before assignment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly overtimeHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly slotAssigned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly slotEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly slotId: ActionParam.PrimitiveType<'string'>;

    readonly slotStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a qualified roofing crew member to a specific schedule slot on a job site, validating fall-protection certification before assignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewToSlot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewToSlot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a qualified roofing crew member to a specific schedule slot on a job site, validating fall-protection certification before assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [overtimeHours]
 * @param {ActionParam.PrimitiveType<"boolean">} [slotAssigned]
 * @param {ActionParam.PrimitiveType<"timestamp">} slotEnd
 * @param {ActionParam.PrimitiveType<"string">} slotId
 * @param {ActionParam.PrimitiveType<"timestamp">} slotStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignCrewToSlot extends ActionDefinition<assignCrewToSlot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewToSlot';
    description: 'Assigns a qualified roofing crew member to a specific schedule slot on a job site, validating fall-protection certification before assignment.';
    displayName: 'Assign Crew Member to Schedule Slot';
    modifiedEntities: {
      CrewScheduleSlot: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewToSlot.ParamsDefinition;
    rid: 'ri.action.assign-crew-to-slot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-to-slot';

    signatures: assignCrewToSlot.Signatures;
  };
  apiName: 'assignCrewToSlot';
  type: 'action';
  unsanitizedApiName: 'assign-crew-to-slot';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewToSlot: assignCrewToSlot = {
  apiName: 'assignCrewToSlot',
  type: 'action',
  unsanitizedApiName: 'assign-crew-to-slot',
  osdkMetadata: $osdkMetadata,
};
