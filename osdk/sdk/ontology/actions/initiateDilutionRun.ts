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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    inletFlowRateLitersPerMinute: {
      displayName: 'InletFlowRateLitersPerMinute';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runCode: {
      displayName: 'RunCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    solverContract: {
      displayName: 'SolverContract';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    targetConcentrationPercent: {
      displayName: 'TargetConcentrationPercent';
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
   * Creates and initiates a new dilution process record for a given mixing tank and hygiene access product, dispatching through the cae.solver/solve contract.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inletFlowRateLitersPerMinute: ActionParam.PrimitiveType<'double'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runCode: ActionParam.PrimitiveType<'string'>;

    readonly solverContract?: ActionParam.PrimitiveType<'string'> | null;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly targetConcentrationPercent: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates and initiates a new dilution process record for a given mixing tank and hygiene access product, dispatching through the cae.solver/solve contract.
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
 * Creates and initiates a new dilution process record for a given mixing tank and hygiene access product, dispatching through the cae.solver/solve contract.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} inletFlowRateLitersPerMinute
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} runCode
 * @param {ActionParam.PrimitiveType<"string">} [solverContract]
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"double">} targetConcentrationPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateDilutionRun extends ActionDefinition<initiateDilutionRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateDilutionRun';
    description: 'Creates and initiates a new dilution process record for a given mixing tank and hygiene access product, dispatching through the cae.solver/solve contract.';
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
