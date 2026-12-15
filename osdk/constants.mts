export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hygaccess-plant" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hygaccess-plant-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hygaccessplant" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHygaccessPlant" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hygiene Access Plant" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the sodium-hypochlorite dilution/mixing CFD simulation pipeline of the Hygiene Access water-purification-drops product visualization." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hygaccess-plant-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MixingTank": "entityId",
  "DilutionProcess": "entityId",
  "CaeSimulationRun": "entityId",
  "RenderFrame": "entityId",
  "HygieneAccessProduct": "entityId",
  "MeshTopology": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-dilution-run": {
    "objectType": "DilutionProcess",
    "primaryKey": "entityId"
  },
  "submit-cae-simulation": {
    "objectType": "CaeSimulationRun",
    "primaryKey": "entityId"
  },
  "verify-render-frame": {
    "objectType": "RenderFrame",
    "primaryKey": "entityId"
  },
  "commission-mixing-tank": {
    "objectType": "MixingTank",
    "primaryKey": "entityId"
  },
  "register-hygiene-product": {
    "objectType": "HygieneAccessProduct",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
