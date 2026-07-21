import Image from "next/image";
import Link from "next/link";

type BrandMarkProps = {
  readonly tone?: "paper" | "dark";
  readonly compact?: boolean;
};

export function BrandMark({ tone = "dark", compact = false }: BrandMarkProps) {
  return (
    <Link
      className={`brand-mark brand-mark--${tone}`}
      href="/"
      aria-label="GhostWell AI home"
    >
      <Image
        className="brand-mark__symbol"
        src={
          tone === "dark"
            ? "/visuals/ghostwell-registration-mark-light.svg"
            : "/visuals/ghostwell-registration-mark.svg"
        }
        width={32}
        height={32}
        alt=""
      />
      {!compact && (
        <span className="brand-mark__word">
          GhostWell <b>AI</b>
        </span>
      )}
    </Link>
  );
}
