import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commissionMixingTank {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commissionedAt: {
      displayName: 'CommissionedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    materialGrade: {
      displayName: 'MaterialGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tankVolumeLiters: {
      displayName: 'TankVolumeLiters';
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
   * Mark a mixing tank as operational and record commissioning timestamp.
   */
  export interface Params {
    readonly commissionedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational: ActionParam.PrimitiveType<'boolean'>;

    readonly materialGrade: ActionParam.PrimitiveType<'string'>;

    readonly tankVolumeLiters: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a mixing tank as operational and record commissioning timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commissionMixingTank.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commissionMixingTank.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a mixing tank as operational and record commissioning timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [commissionedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOperational
 * @param {ActionParam.PrimitiveType<"string">} materialGrade
 * @param {ActionParam.PrimitiveType<"double">} tankVolumeLiters
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commissionMixingTank extends ActionDefinition<commissionMixingTank.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commissionMixingTank';
    description: 'Mark a mixing tank as operational and record commissioning timestamp.';
    displayName: 'Commission Mixing Tank';
    modifiedEntities: {
      MixingTank: {
        created: true;
        modified: false;
      };
    };
    parameters: commissionMixingTank.ParamsDefinition;
    rid: 'ri.action.commission-mixing-tank';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commission-mixing-tank';

    signatures: commissionMixingTank.Signatures;
  };
  apiName: 'commissionMixingTank';
  type: 'action';
  unsanitizedApiName: 'commission-mixing-tank';
  osdkMetadata: typeof $osdkMetadata;
}

export const commissionMixingTank: commissionMixingTank = {
  apiName: 'commissionMixingTank',
  type: 'action',
  unsanitizedApiName: 'commission-mixing-tank',
  osdkMetadata: $osdkMetadata,
};
