import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace placeMaterialsOrder {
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
    estimatedDeliveryDate: {
      displayName: 'EstimatedDeliveryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    materialType: {
      displayName: 'MaterialType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderNumber: {
      displayName: 'OrderNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderPlaced: {
      displayName: 'OrderPlaced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    quantityUnits: {
      displayName: 'QuantityUnits';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Submits a materials order for roofing supplies needed at a job site, coordinating with supplier logistics.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDeliveryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly materialType: ActionParam.PrimitiveType<'string'>;

    readonly orderNumber: ActionParam.PrimitiveType<'string'>;

    readonly orderPlaced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly quantityUnits: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a materials order for roofing supplies needed at a job site, coordinating with supplier logistics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: placeMaterialsOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<placeMaterialsOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a materials order for roofing supplies needed at a job site, coordinating with supplier logistics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [estimatedDeliveryDate]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} materialType
 * @param {ActionParam.PrimitiveType<"string">} orderNumber
 * @param {ActionParam.PrimitiveType<"boolean">} [orderPlaced]
 * @param {ActionParam.PrimitiveType<"integer">} quantityUnits
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface placeMaterialsOrder extends ActionDefinition<placeMaterialsOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'placeMaterialsOrder';
    description: 'Submits a materials order for roofing supplies needed at a job site, coordinating with supplier logistics.';
    displayName: 'Place Materials Order';
    modifiedEntities: {
      MaterialsOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: placeMaterialsOrder.ParamsDefinition;
    rid: 'ri.action.place-materials-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'place-materials-order';

    signatures: placeMaterialsOrder.Signatures;
  };
  apiName: 'placeMaterialsOrder';
  type: 'action';
  unsanitizedApiName: 'place-materials-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const placeMaterialsOrder: placeMaterialsOrder = {
  apiName: 'placeMaterialsOrder',
  type: 'action',
  unsanitizedApiName: 'place-materials-order',
  osdkMetadata: $osdkMetadata,
};
