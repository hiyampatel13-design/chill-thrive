import Image from "next/image";

export default function FounderPage() {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-16">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Founder Image */}
        <div className="flex justify-center">
          <Image
            src="/images/gallery/neww.jpg"
            alt="Founder of Chill Thrive"
            width={500}
            height={600}
            className="rounded-2xl shadow-lg object-cover"
            priority
          />
        </div>

        {/* Founder Content */}
        <div>
          <h1 className="text-4xl font-bold text-blue-900 mb-2">
            Meet Our Founder
          </h1>

          <h2 className="text-xl font-semibold text-gray-700 mb-6">
            Viraansh Patel
          </h2>

          <p className="text-gray-700 mb-4 leading-relaxed">
            Chill Thrive was founded with a simple mission — to help people
            recover better, live healthier, and perform at their best.
          </p>

          <p className="text-gray-700 mb-4 leading-relaxed">
            With a strong belief in cold therapy, steam recovery, and holistic
            wellness, our founder brings science-backed recovery solutions to
            everyday life.
          </p>

          <p className="text-gray-800 font-medium italic">
            “Recovery is not a luxury — it’s a necessity.”
          </p>
        </div>

      </div>
    </div>
  );
}
