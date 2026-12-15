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
  description: "Common governed interface for cloud-itonami/app-itonami-hygaccess-plant under ADR-2608130100 and ADR-0093.",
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

export const objMixingTank = defineObject({
  apiName: "MixingTank",
  displayName: "Mixing Tank",
  pluralDisplayName: "Mixing Tanks",
  description: "A finite-volume mixing tank vessel used in the sodium-hypochlorite dilution step.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tankVolumeLiters: dbl(),
    materialGrade: str(),
    isOperational: bool(),
    commissionedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDilutionProcess = defineObject({
  apiName: "DilutionProcess",
  displayName: "Dilution Process",
  pluralDisplayName: "Dilution Processes",
  description: "A defined process step that dilutes concentrated sodium hypochlorite to target concentration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetConcentrationPpm: dbl(),
    feedRateLitersPerHour: dbl(),
    isAutomated: bool(),
    lastExecutedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCaeSimulationRun = defineObject({
  apiName: "CaeSimulationRun",
  displayName: "CAE Simulation Run",
  pluralDisplayName: "CAE Simulation Runs",
  description: "A single execution of the finite-volume CFD simulation via the nagare kernel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    solverContract: str(),
    meshCellCount: int(),
    convergenceResidual: dbl(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderFrame = defineObject({
  apiName: "RenderFrame",
  displayName: "Render Frame",
  pluralDisplayName: "Render Frames",
  description: "An EDN render-IR frame produced by the WebGPU visualization pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frameIndex: int(),
    renderIrPayload: str(),
    isVerified: bool(),
    capturedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHygieneAccessProduct = defineObject({
  apiName: "HygieneAccessProduct",
  displayName: "Hygiene Access Product",
  pluralDisplayName: "Hygiene Access Products",
  description: "A water-purification-drops product variant in the hygiene-access portfolio.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productCode: str(),
    activeIngredientPpm: dbl(),
    isCommercialized: bool(),
    launchedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshTopology = defineObject({
  apiName: "MeshTopology",
  displayName: "Mesh Topology",
  pluralDisplayName: "Mesh Topologys",
  description: "The finite-volume mesh topology definition for a simulation domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellType: str(),
    boundaryFaceCount: int(),
    isRefined: bool(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTankContainsProcess = defineLink({
  apiName: "tankContainsProcess",
  one: {
    object: objMixingTank,
    metadata: {
      apiName: "processes",
      displayName: "processes",
      pluralDisplayName: "processes",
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

export const linkProcessExecutedBySimulation = defineLink({
  apiName: "processExecutedBySimulation",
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
      apiName: "process",
      displayName: "process",
      pluralDisplayName: "process",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSimulationProducesFrame = defineLink({
  apiName: "simulationProducesFrame",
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

export const linkProductUsesProcess = defineLink({
  apiName: "productUsesProcess",
  one: {
    object: objHygieneAccessProduct,
    metadata: {
      apiName: "processes",
      displayName: "processes",
      pluralDisplayName: "processes",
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

export const linkSimulationUsesMesh = defineLink({
  apiName: "simulationUsesMesh",
  one: {
    object: objCaeSimulationRun,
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
      apiName: "simulationRun",
      displayName: "simulationRun",
      pluralDisplayName: "simulationRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateDilutionRun = defineCreateObjectAction({
  objectType: objDilutionProcess,
  apiName: "initiate-dilution-run",
  displayName: "Initiate Dilution Run",
  description: "Trigger a new dilution process execution with specified feed parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetConcentrationPpm: reqDbl(),
    feedRateLitersPerHour: reqDbl(),
    isAutomated: reqBool(),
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
  description: "Dispatch a CFD simulation through the cae.solver/solve contract.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    solverContract: reqStr(),
    meshCellCount: reqInt(),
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
  description: "Run WebGPU render verification on a captured render-IR frame.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    frameIndex: reqInt(),
    renderIrPayload: reqStr(),
    isVerified: reqBool(),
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
  description: "Mark a mixing tank as operational and record commissioning timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tankVolumeLiters: reqDbl(),
    materialGrade: reqStr(),
    isOperational: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterHygieneProduct = defineCreateObjectAction({
  objectType: objHygieneAccessProduct,
  apiName: "register-hygiene-product",
  displayName: "Register Hygiene Product",
  description: "Register a new water-purification-drops product variant in the portfolio.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productCode: reqStr(),
    activeIngredientPpm: reqDbl(),
    isCommercialized: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
