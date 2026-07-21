type SectionEyebrowProps = {
  readonly index?: string;
  readonly children: React.ReactNode;
  readonly tone?: "paper" | "dark" | "vermilion" | "amber";
};

export function SectionEyebrow({
  index,
  children,
  tone = "dark",
}: SectionEyebrowProps) {
  return (
    <p className={`section-eyebrow section-eyebrow--${tone}`}>
      {index && <span>{index}</span>}
      {children}
    </p>
  );
}
