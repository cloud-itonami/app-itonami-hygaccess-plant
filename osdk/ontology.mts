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

export const objHygieneAccessProduct = defineObject({
  apiName: "HygieneAccessProduct",
  displayName: "Hygiene Access Product",
  pluralDisplayName: "Hygiene Access Products",
  description: "A registered hygiene/disinfectant active ingredient product (e.g. sodium hypochlorite, IPMP) intended for water-scarce or poor-sanitation-infrastructure markets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productCode: str(),
    activeIngredient: str(),
    concentrationPercent: dbl(),
    isRegistered: bool(),
    registrationTimestamp: ts(),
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

export const objMixingTank = defineObject({
  apiName: "MixingTank",
  displayName: "Mixing Tank",
  pluralDisplayName: "Mixing Tanks",
  description: "A physical or virtual mixing tank entity used in the sodium-hypochlorite dilution process, modeled as a finite-volume CFD domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tankCode: str(),
    capacityLiters: dbl(),
    meshElementCount: int(),
    isOperational: bool(),
    commissionedAt: ts(),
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

export const objDilutionProcess = defineObject({
  apiName: "DilutionProcess",
  displayName: "Dilution Process",
  pluralDisplayName: "Dilution Processes",
  description: "A dilution run record capturing the parameters and outcome of a sodium-hypochlorite mixing step dispatched through the kami-engine-cae-solver contract.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runCode: str(),
    targetConcentrationPercent: dbl(),
    inletFlowRateLitersPerMinute: dbl(),
    solverContract: str(),
    isCompleted: bool(),
    startedAt: ts(),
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

export const objCaeSimulationRun = defineObject({
  apiName: "CaeSimulationRun",
  displayName: "CAE Simulation Run",
  pluralDisplayName: "CAE Simulation Runs",
  description: "A finite-volume CFD simulation run record dispatched through nagare's incompressible-NS + scalar-transport kernel for the mixing-tank scenario.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    simulationCode: str(),
    timeStepCount: int(),
    convergenceResidual: dbl(),
    isConverged: bool(),
    submittedAt: ts(),
    completedAt: ts(),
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

export const objRenderFrame = defineObject({
  apiName: "RenderFrame",
  displayName: "Render Frame",
  pluralDisplayName: "Render Frames",
  description: "An EDN render-IR frame artifact produced by the WebGPU visualization pipeline, conforming to kami.webgpu.ir shape.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frameCode: str(),
    resolutionWidth: int(),
    resolutionHeight: int(),
    isVerified: bool(),
    renderedAt: ts(),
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

export const objMeshTopology = defineObject({
  apiName: "MeshTopology",
  displayName: "Mesh Topology",
  pluralDisplayName: "Mesh Topologys",
  description: "A finite-volume mesh topology definition used to discretize the mixing-tank CFD domain for nagare's solver kernel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    topologyCode: str(),
    elementCount: int(),
    minCellVolume: dbl(),
    maxCellVolume: dbl(),
    isQualityValidated: bool(),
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

export const linkTankDilutionProcess = defineLink({
  apiName: "tankDilutionProcess",
  one: {
    object: objMixingTank,
    metadata: {
      apiName: "dilutionProcesses",
      displayName: "dilutionProcesses",
      pluralDisplayName: "dilutionProcesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDilutionProcess,
    metadata: {
      apiName: "tank",
      displayName: "tank",
      pluralDisplayName: "tank",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDilutionProcessSimulationRun = defineLink({
  apiName: "dilutionProcessSimulationRun",
  one: {
    object: objDilutionProcess,
    metadata: {
      apiName: "simulationRuns",
      displayName: "simulationRuns",
      pluralDisplayName: "simulationRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaeSimulationRun,
    metadata: {
      apiName: "dilutionProcess",
      displayName: "dilutionProcess",
      pluralDisplayName: "dilutionProcess",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSimulationRunRenderFrame = defineLink({
  apiName: "simulationRunRenderFrame",
  one: {
    object: objCaeSimulationRun,
    metadata: {
      apiName: "renderFrames",
      displayName: "renderFrames",
      pluralDisplayName: "renderFrames",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderFrame,
    metadata: {
      apiName: "simulationRun",
      displayName: "simulationRun",
      pluralDisplayName: "simulationRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTankMeshTopology = defineLink({
  apiName: "tankMeshTopology",
  one: {
    object: objMixingTank,
    metadata: {
      apiName: "meshTopologies",
      displayName: "meshTopologies",
      pluralDisplayName: "meshTopologies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeshTopology,
    metadata: {
      apiName: "tank",
      displayName: "tank",
      pluralDisplayName: "tank",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductDilutionProcess = defineLink({
  apiName: "productDilutionProcess",
  one: {
    object: objHygieneAccessProduct,
    metadata: {
      apiName: "dilutionProcesses",
      displayName: "dilutionProcesses",
      pluralDisplayName: "dilutionProcesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDilutionProcess,
    metadata: {
      apiName: "product",
      displayName: "product",
      pluralDisplayName: "product",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hygaccessPlantToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hygaccessPlantGovernedRecords",
      displayName: "hygaccessPlantGovernedRecords",
      pluralDisplayName: "hygaccessPlantGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHygieneAccessProduct,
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
  apiName: "hygaccessPlantToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hygaccessPlantDomainItems",
      displayName: "hygaccessPlantDomainItems",
      pluralDisplayName: "hygaccessPlantDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHygieneAccessProduct,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterHygieneProduct = defineCreateObjectAction({
  objectType: objHygieneAccessProduct,
  apiName: "register-hygiene-product",
  displayName: "Register Hygiene Product",
  description: "Registers a new hygiene/disinfectant active ingredient product into the ontology, setting isRegistered to true and recording the registration timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productCode: reqStr(),
    activeIngredient: reqStr(),
    concentrationPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateDilutionRun = defineCreateObjectAction({
  objectType: objDilutionProcess,
  apiName: "initiate-dilution-run",
  displayName: "Initiate Dilution Run",
  description: "Creates and initiates a new dilution process record for a given mixing tank and hygiene access product, dispatching through the cae.solver/solve contract.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runCode: reqStr(),
    targetConcentrationPercent: reqDbl(),
    inletFlowRateLitersPerMinute: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitCaeSimulation = defineCreateObjectAction({
  objectType: objCaeSimulationRun,
  apiName: "submit-cae-simulation",
  displayName: "Submit CAE Simulation",
  description: "Submits a finite-volume CFD simulation run to nagare's incompressible-NS + scalar-transport kernel for the specified dilution process.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    simulationCode: reqStr(),
    timeStepCount: reqInt(),
    convergenceResidual: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyRenderFrame = defineCreateObjectAction({
  objectType: objRenderFrame,
  apiName: "verify-render-frame",
  displayName: "Verify Render Frame",
  description: "Runs the WebGPU render-IR browser smoke test against a render frame and updates the isVerified flag accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    frameCode: reqStr(),
    resolutionWidth: reqInt(),
    resolutionHeight: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommissionMixingTank = defineCreateObjectAction({
  objectType: objMixingTank,
  apiName: "commission-mixing-tank",
  displayName: "Commission Mixing Tank",
  description: "Sets a mixing tank to operational status, records the commissioning timestamp, and links it to its mesh topology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tankCode: reqStr(),
    capacityLiters: reqDbl(),
    meshElementCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
