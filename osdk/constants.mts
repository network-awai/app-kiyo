export const REPO_FULL_NAME = "network-awai/app-kiyo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-kiyo-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.kiyoaiueosontology" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppKiyo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kiyo AIUEOS Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Kiyo AIUEOS dapp platform managing scholarly paper artifacts, peer review records, WASM publications, withdrawal workflows, and XRPC endpoint integrations." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kiyoAiueosOntologyToRepositoryAnchor",
    "fromObject": "PaperArtifact",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kiyoAiueosOntologyToCanonicalParent",
    "fromObject": "PaperArtifact",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/kiyo-aiueos-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PaperArtifact": "entityId",
  "ReviewRecord": "entityId",
  "WasmPublication": "entityId",
  "WithdrawalRecord": "entityId",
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
  "archive-paper": {
    "objectType": "PaperArtifact",
    "primaryKey": "entityId"
  },
  "finalize-withdrawal": {
    "objectType": "WithdrawalRecord",
    "primaryKey": "entityId"
  },
  "sync-kotodama-registry": {
    "objectType": "KotodamaRegistry",
    "primaryKey": "entityId"
  },
  "verify-wasm-publication": {
    "objectType": "WasmPublication",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
