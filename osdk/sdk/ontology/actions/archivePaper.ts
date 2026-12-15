import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace archivePaper {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    citationCount: {
      displayName: 'CitationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isArchived: {
      displayName: 'IsArchived';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    paperAbstract: {
      displayName: 'PaperAbstract';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    paperTitle: {
      displayName: 'PaperTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submissionTimestamp: {
      displayName: 'SubmissionTimestamp';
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
   * Archive a paper artifact, marking it as archived and preventing further submissions or withdrawals.
   */
  export interface Params {
    readonly citationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isArchived?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly paperAbstract: ActionParam.PrimitiveType<'string'>;

    readonly paperTitle: ActionParam.PrimitiveType<'string'>;

    readonly submissionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Archive a paper artifact, marking it as archived and preventing further submissions or withdrawals.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: archivePaper.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<archivePaper.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Archive a paper artifact, marking it as archived and preventing further submissions or withdrawals.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [citationCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isArchived]
 * @param {ActionParam.PrimitiveType<"string">} paperAbstract
 * @param {ActionParam.PrimitiveType<"string">} paperTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface archivePaper extends ActionDefinition<archivePaper.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'archivePaper';
    description: 'Archive a paper artifact, marking it as archived and preventing further submissions or withdrawals.';
    displayName: 'Archive Paper';
    modifiedEntities: {
      PaperArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: archivePaper.ParamsDefinition;
    rid: 'ri.action.archive-paper';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'archive-paper';

    signatures: archivePaper.Signatures;
  };
  apiName: 'archivePaper';
  type: 'action';
  unsanitizedApiName: 'archive-paper';
  osdkMetadata: typeof $osdkMetadata;
}

export const archivePaper: archivePaper = {
  apiName: 'archivePaper',
  type: 'action',
  unsanitizedApiName: 'archive-paper',
  osdkMetadata: $osdkMetadata,
};
