import { useEffect, useRef, useState } from 'react';

/**
 * Sharp 0px image element with a restrained dark diagonal sheen placeholder
 * that fades cleanly into the photograph once loaded (or immediately if cached).
 */
export default function EditorialImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  loading = 'lazy',
  decoding = 'async',
}) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(Boolean(imgRef.current?.complete && imgRef.current?.naturalWidth > 0));
  }, [src]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-navy-deep">
      <div
        aria-hidden="true"
        className={`skeleton-sheen pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          loaded ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`transition-opacity duration-500 ease-cinematic ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
