import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rejectReview {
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reviewerId: {
      displayName: 'ReviewerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewScore: {
      displayName: 'ReviewScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reviewStatus: {
      displayName: 'ReviewStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewTimestamp: {
      displayName: 'ReviewTimestamp';
      multiplicity: false;
      nullable: true;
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
   * Reject a pending review record, setting its status to rejected and recording the rejection timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reviewerId: ActionParam.PrimitiveType<'string'>;

    readonly reviewScore: ActionParam.PrimitiveType<'double'>;

    readonly reviewStatus: ActionParam.PrimitiveType<'string'>;

    readonly reviewTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reject a pending review record, setting its status to rejected and recording the rejection timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rejectReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rejectReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reject a pending review record, setting its status to rejected and recording the rejection timestamp.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} reviewerId
 * @param {ActionParam.PrimitiveType<"double">} reviewScore
 * @param {ActionParam.PrimitiveType<"string">} reviewStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rejectReview extends ActionDefinition<rejectReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rejectReview';
    description: 'Reject a pending review record, setting its status to rejected and recording the rejection timestamp.';
    displayName: 'Reject Review';
    modifiedEntities: {
      ReviewRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: rejectReview.ParamsDefinition;
    rid: 'ri.action.reject-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reject-review';

    signatures: rejectReview.Signatures;
  };
  apiName: 'rejectReview';
  type: 'action';
  unsanitizedApiName: 'reject-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const rejectReview: rejectReview = {
  apiName: 'rejectReview',
  type: 'action',
  unsanitizedApiName: 'reject-review',
  osdkMetadata: $osdkMetadata,
};
