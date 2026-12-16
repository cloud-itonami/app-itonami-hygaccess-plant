<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hygaccess-plant — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hygaccess-plant-v1`
- **Display Name**: Hygiene Access Plant
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hygaccessPlantToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hygaccessPlantToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `HygieneAccessProduct` (PK: `entityId`) — A registered hygiene/disinfectant active ingredient product (e.g. sodium hypochlorite, IPMP) intended for water-scarce or poor-sanitation-infrastructure markets.
- `MixingTank` (PK: `entityId`) — A physical or virtual mixing tank entity used in the sodium-hypochlorite dilution process, modeled as a finite-volume CFD domain.
- `DilutionProcess` (PK: `entityId`) — A dilution run record capturing the parameters and outcome of a sodium-hypochlorite mixing step dispatched through the kami-engine-cae-solver contract.
- `CaeSimulationRun` (PK: `entityId`) — A finite-volume CFD simulation run record dispatched through nagare's incompressible-NS + scalar-transport kernel for the mixing-tank scenario.
- `RenderFrame` (PK: `entityId`) — An EDN render-IR frame artifact produced by the WebGPU visualization pipeline, conforming to kami.webgpu.ir shape.
- `MeshTopology` (PK: `entityId`) — A finite-volume mesh topology definition used to discretize the mixing-tank CFD domain for nagare's solver kernel.
