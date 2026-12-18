type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={`space-y-4 ${align === "center" ? "text-center" : ""}`}>
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {description ? (
        <p className="mx-auto max-w-2xl text-base leading-7 text-text-secondary md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
