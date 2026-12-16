<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-kiyo — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-kiyo-v1`
- **Display Name**: Kiyo AIUEOS Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kiyoAiueosOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kiyoAiueosOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PaperArtifact` (PK: `entityId`) — A scholarly paper artifact tracked through the Kiyo AIUEOS pipeline, from submission through review and publication.
- `ReviewRecord` (PK: `entityId`) — A peer review record for a paper artifact, capturing reviewer decisions and validation digests.
- `WasmPublication` (PK: `entityId`) — A WebAssembly publication artifact with provenance tracking and publication metadata.
- `WithdrawalRecord` (PK: `entityId`) — A withdrawal record for a paper artifact, tracking the finalization of withdrawal workflows.
- `XrpcEndpoint` (PK: `entityId`) — An XRPC endpoint configuration used for AT Protocol integration and registry synchronization.
- `KotodamaRegistry` (PK: `entityId`) — The Kotodama S-form registry tracking kotoba concept parity and registry synchronization state.
