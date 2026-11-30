type SectionIntroProps = {
  kicker: string;
  title: string;
  description?: string;
  titleClassName?: string;
};

export function SectionIntro({
  kicker,
  title,
  description,
  titleClassName = "mt-3 max-w-2xl font-display text-3xl tracking-tight text-[var(--ink)] md:text-4xl",
}: SectionIntroProps) {
  return (
  <>
    <p className="section-kicker">{kicker}</p>
    <h2 className={titleClassName}>{title}</h2>
    {description ? (
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
        {description}
      </p>
    ) : null}
  </>
  );
}