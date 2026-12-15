import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncKotodamaRegistry {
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
    entryCount: {
      displayName: 'EntryCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isSynced: {
      displayName: 'IsSynced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSyncTimestamp: {
      displayName: 'LastSyncTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    parityScore: {
      displayName: 'ParityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    registryName: {
      displayName: 'RegistryName';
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
  };

  /**
   * Trigger a synchronization of the Kotodama registry between TypeScript and Clojure implementations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSynced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSyncTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly parityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly registryName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a synchronization of the Kotodama registry between TypeScript and Clojure implementations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncKotodamaRegistry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncKotodamaRegistry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a synchronization of the Kotodama registry between TypeScript and Clojure implementations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} entryCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSynced]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastSyncTimestamp
 * @param {ActionParam.PrimitiveType<"double">} [parityScore]
 * @param {ActionParam.PrimitiveType<"string">} registryName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncKotodamaRegistry extends ActionDefinition<syncKotodamaRegistry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncKotodamaRegistry';
    description: 'Trigger a synchronization of the Kotodama registry between TypeScript and Clojure implementations.';
    displayName: 'Sync Kotodama Registry';
    modifiedEntities: {
      KotodamaRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: syncKotodamaRegistry.ParamsDefinition;
    rid: 'ri.action.sync-kotodama-registry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-kotodama-registry';

    signatures: syncKotodamaRegistry.Signatures;
  };
  apiName: 'syncKotodamaRegistry';
  type: 'action';
  unsanitizedApiName: 'sync-kotodama-registry';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncKotodamaRegistry: syncKotodamaRegistry = {
  apiName: 'syncKotodamaRegistry',
  type: 'action',
  unsanitizedApiName: 'sync-kotodama-registry',
  osdkMetadata: $osdkMetadata,
};
