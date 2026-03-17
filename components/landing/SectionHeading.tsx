type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#7a705f]">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#302c25] sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-[#5f564b] sm:text-lg">
        {description}
      </p>
    </div>
  );
}
