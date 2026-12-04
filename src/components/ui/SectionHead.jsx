export default function SectionHead({ index, eyebrow, title, intro }) {
  return (
    <div className="border-t border-line pt-6">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
        <div>
          <p className="label">
            {index} / {eyebrow}
          </p>
          <h2 className="mt-4 max-w-2xl text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.08]">
            {title}
          </h2>
        </div>
        {intro ? (
          <p className="max-w-sm text-[15px] leading-relaxed text-muted md:pb-1">
            {intro}
          </p>
        ) : null}
      </div>
    </div>
  );
}
