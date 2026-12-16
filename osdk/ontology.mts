import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPaperArtifact = defineObject({
  apiName: "PaperArtifact",
  displayName: "Paper Artifact",
  pluralDisplayName: "Paper Artifacts",
  description: "A scholarly paper artifact tracked through the Kiyo AIUEOS pipeline, from submission through review and publication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    abstract: str(),
    submissionTimestamp: ts(),
    archiveStatus: str(),
    reviewCount: int(),
    isArchived: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReviewRecord = defineObject({
  apiName: "ReviewRecord",
  displayName: "Review Record",
  pluralDisplayName: "Review Records",
  description: "A peer review record for a paper artifact, capturing reviewer decisions and validation digests.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewerId: str(),
    decision: str(),
    reviewTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmPublication = defineObject({
  apiName: "WasmPublication",
  displayName: "WASM Publication",
  pluralDisplayName: "WASM Publications",
  description: "A WebAssembly publication artifact with provenance tracking and publication metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactDigest: str(),
    publicationTimestamp: ts(),
    provenanceDigest: str(),
    isPublished: bool(),
    buildDurationMs: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWithdrawalRecord = defineObject({
  apiName: "WithdrawalRecord",
  displayName: "Withdrawal Record",
  pluralDisplayName: "Withdrawal Records",
  description: "A withdrawal record for a paper artifact, tracking the finalization of withdrawal workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    withdrawalReason: str(),
    finalizedTimestamp: ts(),
    isFinalized: bool(),
    initiatingAgentId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcEndpoint = defineObject({
  apiName: "XrpcEndpoint",
  displayName: "XRPC Endpoint",
  pluralDisplayName: "XRPC Endpoints",
  description: "An XRPC endpoint configuration used for AT Protocol integration and registry synchronization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointUrl: str(),
    isOperational: bool(),
    lastSyncTimestamp: ts(),
    syncLatencyMs: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaRegistry = defineObject({
  apiName: "KotodamaRegistry",
  displayName: "Kotodama Registry",
  pluralDisplayName: "Kotodama Registrys",
  description: "The Kotodama S-form registry tracking kotoba concept parity and registry synchronization state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registryVersion: str(),
    conceptCount: int(),
    lastSyncTimestamp: ts(),
    isSynced: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkReviewValidatesWasm = defineLink({
  apiName: "reviewValidatesWasm",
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

export const linkWasmSyncsEndpoint = defineLink({
  apiName: "wasmSyncsEndpoint",
  one: {
    object: objWasmPublication,
    metadata: {
      apiName: "xrpcEndpoints",
      displayName: "xrpcEndpoints",
      pluralDisplayName: "xrpcEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "wasmPublication",
      displayName: "wasmPublication",
      pluralDisplayName: "wasmPublication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEndpointSyncsRegistry = defineLink({
  apiName: "endpointSyncsRegistry",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "kiyoAiueosOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kiyoAiueosOntologyGovernedRecords",
      displayName: "kiyoAiueosOntologyGovernedRecords",
      pluralDisplayName: "kiyoAiueosOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaperArtifact,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kiyoAiueosOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kiyoAiueosOntologyDomainItems",
      displayName: "kiyoAiueosOntologyDomainItems",
      pluralDisplayName: "kiyoAiueosOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaperArtifact,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApproveReview = defineCreateObjectAction({
  objectType: objReviewRecord,
  apiName: "approve-review",
  displayName: "Approve Review",
  description: "Approve a review record, setting the decision to approved and recording the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewerId: reqStr(),
    decision: reqStr(),
    reviewTimestamp: reqTs(),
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
  description: "Reject a review record, setting the decision to rejected and recording the rejection rationale.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewerId: reqStr(),
    decision: reqStr(),
    reviewTimestamp: reqTs(),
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
  description: "Archive a paper artifact, marking it as archived and updating the archival status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    abstract: reqStr(),
    submissionTimestamp: reqTs(),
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
  description: "Finalize a withdrawal record, setting the finalized flag and recording the finalization timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    withdrawalReason: reqStr(),
    finalizedTimestamp: reqTs(),
    isFinalized: reqBool(),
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
  description: "Trigger synchronization of the Kotodama registry, updating the sync timestamp and synced flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registryVersion: reqStr(),
    conceptCount: reqInt(),
    lastSyncTimestamp: reqTs(),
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
  description: "Verify the integrity of a WASM publication by checking the artifact digest and provenance digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactDigest: reqStr(),
    publicationTimestamp: reqTs(),
    provenanceDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
