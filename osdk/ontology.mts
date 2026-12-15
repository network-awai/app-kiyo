import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-kiyo under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objReviewRecord = defineObject({
  apiName: "ReviewRecord",
  displayName: "Review Record",
  pluralDisplayName: "Review Records",
  description: "A review artifact produced by the kiyo_review AIUEOS pipeline, tracking review status and provenance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewStatus: str(),
    reviewScore: dbl(),
    reviewerId: str(),
    reviewTimestamp: ts(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWithdrawalRecord = defineObject({
  apiName: "WithdrawalRecord",
  displayName: "Withdrawal Record",
  pluralDisplayName: "Withdrawal Records",
  description: "A withdrawal artifact produced by the kiyo_withdraw AIUEOS pipeline, tracking withdrawal status and provenance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    withdrawalStatus: str(),
    withdrawalAmount: dbl(),
    requesterId: str(),
    withdrawalTimestamp: ts(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPaperArtifact = defineObject({
  apiName: "PaperArtifact",
  displayName: "Paper Artifact",
  pluralDisplayName: "Paper Artifacts",
  description: "A scholarly or technical paper artifact registered in the Kiyo system, linked to reviews and withdrawals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    paperTitle: str(),
    paperAbstract: str(),
    submissionTimestamp: ts(),
    citationCount: int(),
    isArchived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmPublication = defineObject({
  apiName: "WasmPublication",
  displayName: "WASM Publication",
  pluralDisplayName: "WASM Publications",
  description: "A WebAssembly publication artifact with provenance and publication metadata from the AIUEOS build pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationHash: str(),
    buildTimestamp: ts(),
    provenanceUri: str(),
    publicationUri: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcEndpoint = defineObject({
  apiName: "XrpcEndpoint",
  displayName: "XRPC Endpoint",
  pluralDisplayName: "XRPC Endpoints",
  description: "An XRPC adapter endpoint configuration used for AT Protocol communication in the Kiyo system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointUrl: str(),
    method: str(),
    responseLatencyMs: int(),
    lastHealthCheck: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaRegistry = defineObject({
  apiName: "KotodamaRegistry",
  displayName: "Kotodama Registry",
  pluralDisplayName: "Kotodama Registrys",
  description: "A Kotodama S-form registry entry tracking review and paper registry parity between TypeScript and Clojure implementations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registryName: str(),
    entryCount: int(),
    lastSyncTimestamp: ts(),
    parityScore: dbl(),
    isSynced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPaperHasReview = defineLink({
  apiName: "paperHasReview",
  one: {
    object: objPaperArtifact,
    metadata: {
      apiName: "reviewRecords",
      displayName: "reviewRecords",
      pluralDisplayName: "reviewRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReviewRecord,
    metadata: {
      apiName: "paperArtifact",
      displayName: "paperArtifact",
      pluralDisplayName: "paperArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPaperHasWithdrawal = defineLink({
  apiName: "paperHasWithdrawal",
  one: {
    object: objPaperArtifact,
    metadata: {
      apiName: "withdrawalRecords",
      displayName: "withdrawalRecords",
      pluralDisplayName: "withdrawalRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWithdrawalRecord,
    metadata: {
      apiName: "paperArtifact",
      displayName: "paperArtifact",
      pluralDisplayName: "paperArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewLinkedToWasm = defineLink({
  apiName: "reviewLinkedToWasm",
  one: {
    object: objReviewRecord,
    metadata: {
      apiName: "wasmPublications",
      displayName: "wasmPublications",
      pluralDisplayName: "wasmPublications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmPublication,
    metadata: {
      apiName: "reviewRecord",
      displayName: "reviewRecord",
      pluralDisplayName: "reviewRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWithdrawalLinkedToWasm = defineLink({
  apiName: "withdrawalLinkedToWasm",
  one: {
    object: objWithdrawalRecord,
    metadata: {
      apiName: "wasmPublications",
      displayName: "wasmPublications",
      pluralDisplayName: "wasmPublications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmPublication,
    metadata: {
      apiName: "withdrawalRecord",
      displayName: "withdrawalRecord",
      pluralDisplayName: "withdrawalRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkXrpcServesRegistry = defineLink({
  apiName: "xrpcServesRegistry",
  one: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "kotodamaRegistries",
      displayName: "kotodamaRegistries",
      pluralDisplayName: "kotodamaRegistries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaRegistry,
    metadata: {
      apiName: "xrpcEndpoint",
      displayName: "xrpcEndpoint",
      pluralDisplayName: "xrpcEndpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveReview = defineCreateObjectAction({
  objectType: objReviewRecord,
  apiName: "approve-review",
  displayName: "Approve Review",
  description: "Approve a pending review record, setting its status to approved and marking it as published.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewStatus: reqStr(),
    reviewScore: reqDbl(),
    reviewerId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectReview = defineCreateObjectAction({
  objectType: objReviewRecord,
  apiName: "reject-review",
  displayName: "Reject Review",
  description: "Reject a pending review record, setting its status to rejected and recording the rejection timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewStatus: reqStr(),
    reviewScore: reqDbl(),
    reviewerId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeWithdrawal = defineCreateObjectAction({
  objectType: objWithdrawalRecord,
  apiName: "finalize-withdrawal",
  displayName: "Finalize Withdrawal",
  description: "Finalize an initiated withdrawal record, marking it as finalized and updating the status to completed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    withdrawalStatus: reqStr(),
    withdrawalAmount: reqDbl(),
    requesterId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyWasmPublication = defineCreateObjectAction({
  objectType: objWasmPublication,
  apiName: "verify-wasm-publication",
  displayName: "Verify WASM Publication",
  description: "Verify a WASM publication by checking its provenance and publication hashes against the build pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationHash: reqStr(),
    buildTimestamp: reqTs(),
    provenanceUri: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncKotodamaRegistry = defineCreateObjectAction({
  objectType: objKotodamaRegistry,
  apiName: "sync-kotodama-registry",
  displayName: "Sync Kotodama Registry",
  description: "Trigger a synchronization of the Kotodama registry between TypeScript and Clojure implementations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registryName: reqStr(),
    entryCount: reqInt(),
    lastSyncTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchivePaper = defineCreateObjectAction({
  objectType: objPaperArtifact,
  apiName: "archive-paper",
  displayName: "Archive Paper",
  description: "Archive a paper artifact, marking it as archived and preventing further submissions or withdrawals.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    paperTitle: reqStr(),
    paperAbstract: reqStr(),
    submissionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
