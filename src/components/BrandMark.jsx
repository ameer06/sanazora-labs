import emblemImg from '../assets/sanazora-emblem.png';
import fullLogoImg from '../assets/sanazora-logo-full.png';

/**
 * Displays the official Sanazora Labs logo mark.
 * - `variant="inline"`: crisp emblem beside horizontal wordmark (ideal for navbar).
 * - `variant="stacked"`: full stacked official lockup (ideal for footer or about showcase).
 * - `variant="emblem"`: standalone folded hexagonal "S" emblem.
 */
export default function BrandMark({
  variant = 'inline',
  className = '',
  showTagline = false,
  emblemClassName = 'h-9 w-9',
}) {
  if (variant === 'emblem') {
    return (
      <img
        src={emblemImg}
        alt="Sanazora Labs emblem"
        className={`select-none object-contain ${className}`}
        draggable="false"
      />
    );
  }

  if (variant === 'stacked') {
    return (
      <img
        src={fullLogoImg}
        alt="Sanazora Labs: Beyond Technology"
        className={`select-none object-contain ${className}`}
        draggable="false"
      />
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src={emblemImg}
        alt=""
        aria-hidden="true"
        className={`shrink-0 select-none object-contain ${emblemClassName}`}
        draggable="false"
      />
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[15px] font-bold tracking-[0.22em] text-white sm:text-[16px]">
          SANAZORA
        </span>
        <span className="mt-1 flex items-center">
          <span className="font-heading text-[9px] font-semibold tracking-[0.36em] text-lavender">
            LABS
          </span>
          {showTagline && (
            <span className="hidden text-[9px] font-medium uppercase tracking-[0.2em] text-cloud/50 sm:inline">
              · Beyond Technology
            </span>
          )}
        </span>
      </span>
    </span>
  );
}
