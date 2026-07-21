import { describe, expect, it } from "vitest";

import {
  classifyRegistryRelationship,
  haversineMeters,
} from "../../src/geo/haversine";
import { resolveRegistry } from "../../src/geo/registry-resolver.server";

const EARTH_RADIUS_METERS = 6_371_008.8;

describe("haversineMeters", () => {
  it("returns zero for the same position", () => {
    expect(
      haversineMeters(
        { latitude: 40.4406, longitude: -79.9959 },
        { latitude: 40.4406, longitude: -79.9959 },
      ),
    ).toBe(0);
  });

  it("measures a known 100 meter equatorial offset", () => {
    const longitudeDeltaDegrees = (100 / EARTH_RADIUS_METERS) * (180 / Math.PI);

    expect(
      haversineMeters(
        { latitude: 0, longitude: 0 },
        { latitude: 0, longitude: longitudeDeltaDegrees },
      ),
    ).toBeCloseTo(100, 6);
  });

  it("measures a short north-south fixture within survey-level tolerance", () => {
    const distance = haversineMeters(
      { latitude: 40, longitude: -80 },
      { latitude: 40.001, longitude: -80 },
    );

    expect(distance).toBeGreaterThan(111.19);
    expect(distance).toBeLessThan(111.2);
  });
});

describe("classifyRegistryRelationship", () => {
  it("uses inclusive 100 meter and 500 meter thresholds", () => {
    expect(classifyRegistryRelationship(null)).toBe("NO_DATA");
    expect(classifyRegistryRelationship(100)).toBe("POSSIBLE_DUPLICATE");
    expect(classifyRegistryRelationship(100.001)).toBe("AMBIGUOUS");
    expect(classifyRegistryRelationship(500)).toBe("AMBIGUOUS");
    expect(classifyRegistryRelationship(500.001)).toBe(
      "NO_DOCUMENTED_MATCH_WITHIN_100M",
    );
  });
});

describe("resolveRegistry", () => {
  it.each([
    ["gw-strong-candidate", "NO_DOCUMENTED_MATCH_WITHIN_100M", 0, 0],
    ["gw-documented-duplicate", "POSSIBLE_DUPLICATE", 1, 2],
    ["gw-aerial-confounder", "NO_DATA", 0, 0],
    ["gw-poor-modern-imagery", "AMBIGUOUS", 0, 1],
    ["gw-negative-control", "NO_DOCUMENTED_MATCH_WITHIN_100M", 0, 0],
    ["gw-disagreement", "AMBIGUOUS", 0, 1],
  ] as const)(
    "classifies %s deterministically",
    (caseId, relationship, recordsWithin100M, recordsWithin500M) => {
      const result = resolveRegistry(caseId);

      expect(Object.keys(result).sort()).toEqual([
        "coordinateQuality",
        "nearestRecordDistanceM",
        "recordsWithin100M",
        "recordsWithin500M",
        "relationship",
        "snapshotDate",
        "sourceId",
        "sourceName",
      ]);
      expect(result).toMatchObject({
        relationship,
        recordsWithin100M,
        recordsWithin500M,
        snapshotDate: "2026-07-20",
        sourceId: "ghostwell-curated-registry",
        sourceName: "GhostWell shifted USGS DOW demonstration subset",
      });
    },
  );

  it("keeps the documented duplicate inside the authoritative 100 meter band", () => {
    const result = resolveRegistry("gw-documented-duplicate");

    expect(result.nearestRecordDistanceM).not.toBeNull();
    expect(result.nearestRecordDistanceM ?? Infinity).toBeLessThanOrEqual(100);
  });
});
