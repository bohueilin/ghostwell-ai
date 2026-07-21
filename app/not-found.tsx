import Link from "next/link";
import { BrandMark } from "@/components/brand/BrandMark";

export default function NotFound() {
  return (
    <main className="route-state route-state--paper">
      <BrandMark tone="paper" />
      <p>TRACE / NO MATCH</p>
      <h1>This public case view is not available.</h1>
      <p>
        Exact locations are not exposed. Open a curated generalized case
        instead.
      </p>
      <Link href="/investigate">Open case index</Link>
    </main>
  );
}
