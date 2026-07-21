export type Coordinate = {
  latitude: number;
  longitude: number;
};

export type RegistryRelationship =
  | "POSSIBLE_DUPLICATE"
  | "NO_DOCUMENTED_MATCH_WITHIN_100M"
  | "AMBIGUOUS"
  | "NO_DATA";

const EARTH_RADIUS_METERS = 6_371_008.8;

function degreesToRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

function assertCoordinate(value: Coordinate, name: string): void {
  if (
    !Number.isFinite(value.latitude) ||
    !Number.isFinite(value.longitude) ||
    value.latitude < -90 ||
    value.latitude > 90 ||
    value.longitude < -180 ||
    value.longitude > 180
  ) {
    throw new RangeError(`${name} must be a finite WGS84 coordinate`);
  }
}

export function haversineMeters(a: Coordinate, b: Coordinate): number {
  assertCoordinate(a, "a");
  assertCoordinate(b, "b");

  if (a.latitude === b.latitude && a.longitude === b.longitude) {
    return 0;
  }

  const latitudeDelta = degreesToRadians(b.latitude - a.latitude);
  const longitudeDelta = degreesToRadians(b.longitude - a.longitude);
  const aLatitude = degreesToRadians(a.latitude);
  const bLatitude = degreesToRadians(b.latitude);
  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(aLatitude) *
      Math.cos(bLatitude) *
      Math.sin(longitudeDelta / 2) ** 2;
  const centralAngle =
    2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));

  return EARTH_RADIUS_METERS * centralAngle;
}

export function classifyRegistryRelationship(
  nearestRecordDistanceMeters: number | null,
): RegistryRelationship {
  if (nearestRecordDistanceMeters === null) {
    return "NO_DATA";
  }

  if (
    !Number.isFinite(nearestRecordDistanceMeters) ||
    nearestRecordDistanceMeters < 0
  ) {
    throw new RangeError(
      "nearestRecordDistanceMeters must be null or a finite non-negative number",
    );
  }

  if (nearestRecordDistanceMeters <= 100) {
    return "POSSIBLE_DUPLICATE";
  }

  if (nearestRecordDistanceMeters <= 500) {
    return "AMBIGUOUS";
  }

  return "NO_DOCUMENTED_MATCH_WITHIN_100M";
}
