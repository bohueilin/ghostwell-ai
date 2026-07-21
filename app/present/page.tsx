import type { Metadata } from "next";
import { PresentationController } from "@/components/presentation/PresentationController";

export const metadata: Metadata = {
  title: "Recorded case presentation",
};

export default function PresentPage() {
  return <PresentationController />;
}
