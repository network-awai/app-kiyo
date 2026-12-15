import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeWithdrawal {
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
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    requesterId: {
      displayName: 'RequesterId';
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
    withdrawalAmount: {
      displayName: 'WithdrawalAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    withdrawalStatus: {
      displayName: 'WithdrawalStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    withdrawalTimestamp: {
      displayName: 'WithdrawalTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Finalize an initiated withdrawal record, marking it as finalized and updating the status to completed.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requesterId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly withdrawalAmount: ActionParam.PrimitiveType<'double'>;

    readonly withdrawalStatus: ActionParam.PrimitiveType<'string'>;

    readonly withdrawalTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize an initiated withdrawal record, marking it as finalized and updating the status to completed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeWithdrawal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeWithdrawal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalize an initiated withdrawal record, marking it as finalized and updating the status to completed.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"string">} requesterId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} withdrawalAmount
 * @param {ActionParam.PrimitiveType<"string">} withdrawalStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [withdrawalTimestamp]
 */
export interface finalizeWithdrawal extends ActionDefinition<finalizeWithdrawal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeWithdrawal';
    description: 'Finalize an initiated withdrawal record, marking it as finalized and updating the status to completed.';
    displayName: 'Finalize Withdrawal';
    modifiedEntities: {
      WithdrawalRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeWithdrawal.ParamsDefinition;
    rid: 'ri.action.finalize-withdrawal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-withdrawal';

    signatures: finalizeWithdrawal.Signatures;
  };
  apiName: 'finalizeWithdrawal';
  type: 'action';
  unsanitizedApiName: 'finalize-withdrawal';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeWithdrawal: finalizeWithdrawal = {
  apiName: 'finalizeWithdrawal',
  type: 'action',
  unsanitizedApiName: 'finalize-withdrawal',
  osdkMetadata: $osdkMetadata,
};
