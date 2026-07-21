import { describe, expectTypeOf, it } from "vitest";

import type {
  AiProvider,
  CaseRepository,
  EvidenceGate,
  InvestigationEventStream,
  RegistryResolver,
} from "../../src/domain/services";
import type {
  AerialFinding,
  GateResult,
  MapFinding,
  MissionBrief,
  PublicCase,
  PublicCaseSummary,
  PublicRunEvent,
  RegistryResult,
  ServerCase,
  SkepticFinding,
} from "../../src/domain/types";

describe("domain service ports", () => {
  it("separates public and server case repository results", () => {
    expectTypeOf<
      Awaited<ReturnType<CaseRepository["listPublicCases"]>>
    >().toEqualTypeOf<readonly PublicCaseSummary[]>();
    expectTypeOf<
      Awaited<ReturnType<CaseRepository["getPublicCase"]>>
    >().toEqualTypeOf<PublicCase | null>();
    expectTypeOf<
      Awaited<ReturnType<CaseRepository["getServerCase"]>>
    >().toEqualTypeOf<ServerCase | null>();
  });

  it("shares typed findings across recorded and live AI implementations", () => {
    expectTypeOf<
      Awaited<ReturnType<AiProvider["analyzeMap"]>>
    >().toEqualTypeOf<MapFinding>();
    expectTypeOf<
      Awaited<ReturnType<AiProvider["analyzeAerial"]>>
    >().toEqualTypeOf<AerialFinding>();
    expectTypeOf<
      Awaited<ReturnType<AiProvider["challengeEvidence"]>>
    >().toEqualTypeOf<SkepticFinding>();
    expectTypeOf<
      Awaited<ReturnType<AiProvider["generateMissionBrief"]>>
    >().toEqualTypeOf<MissionBrief>();
  });

  it("keeps exact coordinates behind the registry port and streams public events", () => {
    expectTypeOf<
      Awaited<ReturnType<RegistryResolver["resolveRegistry"]>>
    >().toEqualTypeOf<RegistryResult>();
    expectTypeOf<
      ReturnType<EvidenceGate["evaluate"]>
    >().toEqualTypeOf<GateResult>();
    expectTypeOf<
      ReturnType<InvestigationEventStream["events"]>
    >().toEqualTypeOf<AsyncIterable<PublicRunEvent>>();
  });
});
