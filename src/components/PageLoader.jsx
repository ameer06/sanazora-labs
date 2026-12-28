/**
 * Sharp 0px architectural fallback loader for lazy-loaded routes.
 * Replaces the default circular spinner with a hairline sweep and mono status.
 */
export default function PageLoader() {
  return (
    <div
      className="flex min-h-[65svh] w-full flex-col items-center justify-center px-5"
      role="status"
      aria-label="Loading page"
    >
      <div className="w-40 overflow-hidden bg-lavender/15">
        <div className="loader-bar-sweep h-px w-1/2 bg-lavender" />
      </div>
      <span className="mt-4 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-cloud/55">
        Loading
      </span>
    </div>
  );
}
