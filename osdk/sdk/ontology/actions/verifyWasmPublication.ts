import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyWasmPublication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildTimestamp: {
      displayName: 'BuildTimestamp';
      multiplicity: false;
      nullable: false;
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    provenanceUri: {
      displayName: 'ProvenanceUri';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationHash: {
      displayName: 'PublicationHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationUri: {
      displayName: 'PublicationUri';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Verify a WASM publication by checking its provenance and publication hashes against the build pipeline.
   */
  export interface Params {
    readonly buildTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly provenanceUri: ActionParam.PrimitiveType<'string'>;

    readonly publicationHash: ActionParam.PrimitiveType<'string'>;

    readonly publicationUri?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verify a WASM publication by checking its provenance and publication hashes against the build pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyWasmPublication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyWasmPublication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verify a WASM publication by checking its provenance and publication hashes against the build pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} buildTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} provenanceUri
 * @param {ActionParam.PrimitiveType<"string">} publicationHash
 * @param {ActionParam.PrimitiveType<"string">} [publicationUri]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyWasmPublication extends ActionDefinition<verifyWasmPublication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyWasmPublication';
    description: 'Verify a WASM publication by checking its provenance and publication hashes against the build pipeline.';
    displayName: 'Verify WASM Publication';
    modifiedEntities: {
      WasmPublication: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyWasmPublication.ParamsDefinition;
    rid: 'ri.action.verify-wasm-publication';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-wasm-publication';

    signatures: verifyWasmPublication.Signatures;
  };
  apiName: 'verifyWasmPublication';
  type: 'action';
  unsanitizedApiName: 'verify-wasm-publication';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyWasmPublication: verifyWasmPublication = {
  apiName: 'verifyWasmPublication',
  type: 'action',
  unsanitizedApiName: 'verify-wasm-publication',
  osdkMetadata: $osdkMetadata,
};
