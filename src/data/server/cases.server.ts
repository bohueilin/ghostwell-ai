import type { Coordinate } from "../../geo/haversine";
import type { PublicCase } from "../case-repository";

export type CoordinateQuality = "high" | "medium" | "low" | "unknown";

export type ServerCaseRecord = {
  id: string;
  candidateCoordinates: Coordinate;
  coordinateQuality: CoordinateQuality;
  registryCoverage: boolean;
  positionHandling: "synthetic_server_only";
};

export type ServerCase = PublicCase & ServerCaseRecord;

// These demonstration positions are invented and exist only to exercise the
// deterministic resolver. This module must never be serialized or imported by
// a client component. They are not real well locations or field destinations.
export const SERVER_CASE_RECORDS: readonly ServerCaseRecord[] = [
  {
    id: "gw-strong-candidate",
    candidateCoordinates: { latitude: 40, longitude: -80 },
    coordinateQuality: "high",
    registryCoverage: true,
    positionHandling: "synthetic_server_only",
  },
  {
    id: "gw-documented-duplicate",
    candidateCoordinates: { latitude: 39, longitude: -82 },
    coordinateQuality: "high",
    registryCoverage: true,
    positionHandling: "synthetic_server_only",
  },
  {
    id: "gw-aerial-confounder",
    candidateCoordinates: { latitude: 35, longitude: -97 },
    coordinateQuality: "medium",
    registryCoverage: false,
    positionHandling: "synthetic_server_only",
  },
  {
    id: "gw-poor-modern-imagery",
    candidateCoordinates: { latitude: 37, longitude: -119 },
    coordinateQuality: "medium",
    registryCoverage: true,
    positionHandling: "synthetic_server_only",
  },
  {
    id: "gw-negative-control",
    candidateCoordinates: { latitude: 41, longitude: -100 },
    coordinateQuality: "high",
    registryCoverage: true,
    positionHandling: "synthetic_server_only",
  },
  {
    id: "gw-disagreement",
    candidateCoordinates: { latitude: 44, longitude: -105 },
    coordinateQuality: "low",
    registryCoverage: true,
    positionHandling: "synthetic_server_only",
  },
] as const;
