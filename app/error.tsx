"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application Error:", error);
  }, [error]);

  return (
    <main className="min-h-[75vh] bg-[#E6F0FA] px-6 py-24 flex items-center justify-center text-[#1E3A5F]">
      <div className="max-w-lg w-full bg-white/90 backdrop-blur rounded-3xl shadow-xl p-8 sm:p-12 text-center">
        <p className="ct-eyebrow mb-3">
          Something Went Wrong
        </p>
        <h1 className="ct-h2 mb-4">
          We hit a brief pause
        </h1>
        <p className="text-[#2F4F6F] text-base leading-relaxed mb-8">
          An unexpected error occurred while loading this page. Please try again
          or return to the homepage.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button type="button" onClick={() => reset()} className="btn-primary">
            Try Again
          </button>
          <Link href="/" className="btn-secondary">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
