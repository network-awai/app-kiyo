export const REPO_FULL_NAME = "network-awai/app-kiyo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-kiyo-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.kiyoaiueosregistry" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppKiyo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kiyo AIUEOS Registry Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Kiyo review and withdrawal AIUEOS dApp system, modeling review records, withdrawal records, paper artifacts, WASM publications, and XRPC adapter endpoints." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kiyo-aiueos-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ReviewRecord": "entityId",
  "WithdrawalRecord": "entityId",
  "PaperArtifact": "entityId",
  "WasmPublication": "entityId",
  "XrpcEndpoint": "entityId",
  "KotodamaRegistry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-review": {
    "objectType": "ReviewRecord",
    "primaryKey": "entityId"
  },
  "reject-review": {
    "objectType": "ReviewRecord",
    "primaryKey": "entityId"
  },
  "finalize-withdrawal": {
    "objectType": "WithdrawalRecord",
    "primaryKey": "entityId"
  },
  "verify-wasm-publication": {
    "objectType": "WasmPublication",
    "primaryKey": "entityId"
  },
  "sync-kotodama-registry": {
    "objectType": "KotodamaRegistry",
    "primaryKey": "entityId"
  },
  "archive-paper": {
    "objectType": "PaperArtifact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
