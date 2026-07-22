import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseDossier } from "@/components/case/CaseDossier";
import type { AuthorizedMissionView } from "@/components/case/types";
import { CASES } from "@/components/investigation/presentation-models";
import { createCaseMetadata } from "@/src/lib/metadata";
import { readAuthorizedMission } from "../../../src/server/runs/mission-service";

type CasePageProps = {
  readonly params: Promise<{ id: string }>;
  readonly searchParams: Promise<{
    runId?: string | string[];
    missionId?: string | string[];
  }>;
};

export async function generateMetadata({
  params,
}: Pick<CasePageProps, "params">): Promise<Metadata> {
  const { id } = await params;
  try {
    return createCaseMetadata(id);
  } catch {
    notFound();
  }
}

export default async function CasePage({
  params,
  searchParams,
}: CasePageProps) {
  const { id } = await params;
  const selected = CASES.find((item) => item.id === id);
  if (!selected) notFound();

  const query = await searchParams;
  const runId = typeof query.runId === "string" ? query.runId : null;
  const missionId =
    typeof query.missionId === "string" ? query.missionId : null;
  let authorizedMission: AuthorizedMissionView | null = null;
  if (runId !== null && missionId !== null) {
    try {
      const result = readAuthorizedMission({ runId, missionId, caseId: id });
      const disposition = result.run.gateResult?.disposition;
      if (disposition === "FIELD_VERIFICATION_RECOMMENDED") {
        authorizedMission = {
          caseId: result.run.caseId,
          runId: result.run.id,
          missionId: result.mission.id,
          disposition,
          authoritySource:
            result.run.mode === "recorded"
              ? "recorded_demo"
              : "authenticated_reviewer",
        };
      }
    } catch {
      authorizedMission = null;
    }
  }

  return <CaseDossier caseId={id} authorizedMission={authorizedMission} />;
}
