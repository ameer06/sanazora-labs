import Reveal from './Reveal';

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className = '',
  as = 'h2',
  maxWidth = 'max-w-4xl',
}) {
  const HeadingTag = as;

  return (
    <Reveal className={`flex w-full min-w-0 flex-col items-start gap-4 sm:gap-5 ${maxWidth} ${className}`}>
      {(index || eyebrow) && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {index && <span className="mono-meta text-lavender/80">{index}</span>}
          {eyebrow && <span className="mono-label">{eyebrow}</span>}
        </div>
      )}
      <HeadingTag className="w-full break-words text-[1.875rem] font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl sm:leading-[1.06] lg:text-[3.5rem]">
        {title}
      </HeadingTag>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-cloud/68 sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
