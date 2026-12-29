import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[75vh] bg-[#E6F0FA] px-6 py-24 flex items-center justify-center text-[#1E3A5F]">
      <div className="max-w-lg w-full bg-white/90 backdrop-blur rounded-3xl shadow-xl p-8 sm:p-12 text-center">
        <p className="ct-eyebrow mb-3">
          Page Not Found
        </p>
        <h1 className="text-6xl sm:text-7xl font-light tracking-tight text-[#1565C0] tabular-nums mb-4">
          404
        </h1>
        <p className="text-[#2F4F6F] text-base sm:text-lg leading-relaxed mb-8">
          The page you are looking for doesn&apos;t exist or may have been moved.
          Let&apos;s guide you back to calm.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary">
            Back to Home
          </Link>
          <Link href="/services" className="btn-secondary">
            Explore Services
          </Link>
        </div>
      </div>
    </main>
  );
}
