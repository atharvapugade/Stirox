export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}) {
  const alignClass =
    align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-3xl";

  return (
    <div className={`${alignClass} ${className}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 mb-2.5 sm:mb-3 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em] text-accent font-medium ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span className="h-[1.5px] w-4 sm:w-5 bg-accent" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="font-display text-[1.65rem] sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.028em] text-ink leading-[1.12] sm:leading-[1.08]">
        {title}
      </h2>
      {description && (
        <p className="mt-2.5 sm:mt-3.5 text-sm sm:text-[17px] text-muted leading-relaxed max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
}
