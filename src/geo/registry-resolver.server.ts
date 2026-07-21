import { getServerCase } from "../data/case-repository.server";
import { SERVER_REGISTRY_RECORDS } from "../data/server/registry-records.server";
import {
  classifyRegistryRelationship,
  haversineMeters,
  type RegistryRelationship,
} from "./haversine";

export type RegistryResult = {
  nearestRecordDistanceM: number | null;
  recordsWithin100M: number;
  recordsWithin500M: number;
  coordinateQuality: "high" | "medium" | "low" | "unknown";
  sourceId: "ghostwell-curated-registry";
  sourceName: "GhostWell shifted USGS DOW demonstration subset";
  snapshotDate: "2026-07-20";
  relationship: RegistryRelationship;
};

function roundToTenth(value: number): number {
  return Math.round(value * 10) / 10;
}

/** Server-only deterministic resolution over synthetic/shifted sample records. */
export function resolveRegistry(caseId: string): RegistryResult {
  const serverCase = getServerCase(caseId);
  const records = SERVER_REGISTRY_RECORDS.filter(
    (record) => record.caseId === caseId,
  );

  if (!serverCase.registryCoverage || records.length === 0) {
    return {
      nearestRecordDistanceM: null,
      recordsWithin100M: 0,
      recordsWithin500M: 0,
      coordinateQuality: serverCase.coordinateQuality,
      sourceId: "ghostwell-curated-registry",
      sourceName: "GhostWell shifted USGS DOW demonstration subset",
      snapshotDate: "2026-07-20",
      relationship: "NO_DATA",
    };
  }

  const distances = records
    .map((record) =>
      haversineMeters(serverCase.candidateCoordinates, record.position),
    )
    .sort((left, right) => left - right);
  const nearestDistance = distances[0];

  if (nearestDistance === undefined) {
    throw new Error(`Registry distance invariant failed for case ${caseId}`);
  }

  return {
    nearestRecordDistanceM: roundToTenth(nearestDistance),
    recordsWithin100M: distances.filter((distance) => distance <= 100).length,
    recordsWithin500M: distances.filter((distance) => distance <= 500).length,
    coordinateQuality: serverCase.coordinateQuality,
    sourceId: "ghostwell-curated-registry",
    sourceName: "GhostWell shifted USGS DOW demonstration subset",
    snapshotDate: "2026-07-20",
    relationship: classifyRegistryRelationship(nearestDistance),
  };
}
