import { getPublicCase } from "./case-repository";
import { SERVER_CASE_RECORDS, type ServerCase } from "./server/cases.server";

const SERVER_CASES_BY_ID = new Map(
  SERVER_CASE_RECORDS.map((serverCase) => [serverCase.id, serverCase]),
);

/** Server-only: includes an invented resolver position that must not serialize. */
export function getServerCase(id: string): ServerCase {
  const serverCase = SERVER_CASES_BY_ID.get(id);

  if (!serverCase) {
    throw new RangeError(`Unknown GhostWell server case id: ${id}`);
  }

  return {
    ...getPublicCase(id),
    ...serverCase,
    candidateCoordinates: { ...serverCase.candidateCoordinates },
  };
}
