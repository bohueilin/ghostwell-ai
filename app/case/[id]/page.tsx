import type { Metadata } from "next";
import { CaseDossier } from "@/components/case/CaseDossier";

type CasePageProps = {
  readonly params: Promise<{ id: string }>;
};

export const metadata: Metadata = {
  title: "Evidence dossier",
};

export default async function CasePage({ params }: CasePageProps) {
  const { id } = await params;
  return <CaseDossier caseId={id} />;
}
