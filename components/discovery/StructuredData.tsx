import { serializeStructuredData } from "@/src/lib/metadata";

type StructuredDataProps = {
  readonly value: unknown;
};

export function StructuredData({ value }: StructuredDataProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeStructuredData(value) }}
    />
  );
}
