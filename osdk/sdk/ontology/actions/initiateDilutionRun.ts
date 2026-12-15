import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateDilutionRun {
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
    feedRateLitersPerHour: {
      displayName: 'FeedRateLitersPerHour';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAutomated: {
      displayName: 'IsAutomated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastExecutedAt: {
      displayName: 'LastExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    targetConcentrationPpm: {
      displayName: 'TargetConcentrationPpm';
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
   * Trigger a new dilution process execution with specified feed parameters.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feedRateLitersPerHour: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAutomated: ActionParam.PrimitiveType<'boolean'>;

    readonly lastExecutedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly targetConcentrationPpm: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a new dilution process execution with specified feed parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateDilutionRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateDilutionRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a new dilution process execution with specified feed parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} feedRateLitersPerHour
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isAutomated
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastExecutedAt]
 * @param {ActionParam.PrimitiveType<"double">} targetConcentrationPpm
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateDilutionRun extends ActionDefinition<initiateDilutionRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateDilutionRun';
    description: 'Trigger a new dilution process execution with specified feed parameters.';
    displayName: 'Initiate Dilution Run';
    modifiedEntities: {
      DilutionProcess: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateDilutionRun.ParamsDefinition;
    rid: 'ri.action.initiate-dilution-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-dilution-run';

    signatures: initiateDilutionRun.Signatures;
  };
  apiName: 'initiateDilutionRun';
  type: 'action';
  unsanitizedApiName: 'initiate-dilution-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateDilutionRun: initiateDilutionRun = {
  apiName: 'initiateDilutionRun',
  type: 'action',
  unsanitizedApiName: 'initiate-dilution-run',
  osdkMetadata: $osdkMetadata,
};
