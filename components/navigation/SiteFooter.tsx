import Link from "next/link";
import { BrandMark } from "@/components/brand/BrandMark";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <BrandMark tone="dark" />
        <p>
          An evidence operating system for America&apos;s forgotten
          infrastructure.
        </p>
      </div>
      <nav aria-label="Footer navigation">
        <Link href="/investigate">Investigation</Link>
        <Link href="/method">Method</Link>
        <Link href="/impact">Impact</Link>
        <Link href="/build-with-codex">Build with Codex</Link>
      </nav>
      <p className="site-footer__boundary">
        No model can authorize field action.
      </p>
    </footer>
  );
}
