import type { Coordinate } from "../../geo/haversine";
import type { CoordinateQuality } from "./cases.server";

export type ServerRegistryRecord = {
  id: string;
  caseId: string;
  position: Coordinate;
  coordinateQuality: CoordinateQuality;
  sourceId: "ghostwell-curated-registry";
  positionHandling: "synthetic_shifted_server_only";
};

// This is a tiny demonstration subset shaped by the public USGS DOW data
// contract. Identifiers and positions are synthetic; no source row or source
// coordinate is reproduced.
export const SERVER_REGISTRY_RECORDS: readonly ServerRegistryRecord[] = [
  {
    id: "GW-REG-PA-001",
    caseId: "gw-strong-candidate",
    position: { latitude: 40.01, longitude: -80 },
    coordinateQuality: "high",
    sourceId: "ghostwell-curated-registry",
    positionHandling: "synthetic_shifted_server_only",
  },
  {
    id: "GW-REG-OH-001",
    caseId: "gw-documented-duplicate",
    position: { latitude: 39.00045, longitude: -82 },
    coordinateQuality: "high",
    sourceId: "ghostwell-curated-registry",
    positionHandling: "synthetic_shifted_server_only",
  },
  {
    id: "GW-REG-OH-002",
    caseId: "gw-documented-duplicate",
    position: { latitude: 39.0027, longitude: -82 },
    coordinateQuality: "medium",
    sourceId: "ghostwell-curated-registry",
    positionHandling: "synthetic_shifted_server_only",
  },
  {
    id: "GW-REG-CA-001",
    caseId: "gw-poor-modern-imagery",
    position: { latitude: 37.00225, longitude: -119 },
    coordinateQuality: "medium",
    sourceId: "ghostwell-curated-registry",
    positionHandling: "synthetic_shifted_server_only",
  },
  {
    id: "GW-REG-NE-001",
    caseId: "gw-negative-control",
    position: { latitude: 41.01, longitude: -100 },
    coordinateQuality: "high",
    sourceId: "ghostwell-curated-registry",
    positionHandling: "synthetic_shifted_server_only",
  },
  {
    id: "GW-REG-WY-001",
    caseId: "gw-disagreement",
    position: { latitude: 44.0027, longitude: -105 },
    coordinateQuality: "low",
    sourceId: "ghostwell-curated-registry",
    positionHandling: "synthetic_shifted_server_only",
  },
] as const;
