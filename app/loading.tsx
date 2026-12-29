export default function Loading() {
  return (
    <main
      className="min-h-[70vh] bg-[#E6F0FA] flex flex-col items-center justify-center px-6 text-[#1E3A5F]"
      role="status"
      aria-live="polite"
    >
      <div
        className="h-12 w-12 rounded-full border-4 border-[#7FB3D5] border-t-[#1565C0] animate-spin mb-4"
        aria-hidden="true"
      />
      <p className="text-sm sm:text-base font-medium tracking-wide text-[#1565C0]">Loading Chill Thrive...</p>
    </main>
  );
}
