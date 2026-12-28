import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SeoHead from '../components/SeoHead';

export default function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The requested page could not be found."
      />
      <section className="flex min-h-[76svh] items-center pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="container-shell">
          <p className="mono-label">404 · Not Found</p>
          <h1 className="mt-5 max-w-2xl break-words text-[2rem] font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-6xl sm:leading-[1.05]">
            This page doesn&apos;t exist.
          </h1>
          <p className="mt-5 max-w-lg text-base text-cloud/65">
            The link you followed may be outdated or moved.
          </p>
          <div className="mt-10">
            <Link to="/" className="btn-sharp-primary w-full sm:w-auto">
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
