import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseDossier } from "@/components/case/CaseDossier";
import { CASES } from "@/components/investigation/presentation-models";
import { readAuthorizedMission } from "../../../src/server/runs/mission-service";

type CasePageProps = {
  readonly params: Promise<{ id: string }>;
  readonly searchParams: Promise<{
    runId?: string | string[];
    missionId?: string | string[];
  }>;
};

export const metadata: Metadata = {
  title: "Evidence dossier",
};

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
  let missionAuthorized = false;
  if (runId !== null && missionId !== null) {
    try {
      const result = readAuthorizedMission({ runId, missionId, caseId: id });
      missionAuthorized = result.run.caseId === id;
    } catch {
      missionAuthorized = false;
    }
  }

  return <CaseDossier caseId={id} missionAuthorized={missionAuthorized} />;
}
