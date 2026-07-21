import Link from "next/link";
import { BrandMark } from "@/components/brand/BrandMark";

type SiteHeaderProps = {
  readonly tone?: "paper" | "dark";
  readonly compact?: boolean;
};

export function SiteHeader({
  tone = "paper",
  compact = false,
}: SiteHeaderProps) {
  return (
    <header className={`site-header site-header--${tone}`}>
      <BrandMark tone={tone} />
      {!compact && (
        <nav className="site-nav" aria-label="Primary navigation">
          <Link href="/investigate">Product</Link>
          <Link href="/method">Method</Link>
          <Link href="/impact">Impact</Link>
          <Link href="/build-with-codex">Build</Link>
        </nav>
      )}
      <Link className="header-action" href="/investigate">
        Run investigation
        <span aria-hidden="true">↗</span>
      </Link>
    </header>
  );
}
