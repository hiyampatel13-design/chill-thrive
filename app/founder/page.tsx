import Image from "next/image";

export default function FounderPage() {
  return (
    <div className="min-h-screen bg-[#E6F0FA] px-6 py-20 font-serif text-[#1E3A5F]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Founder Image */}
        <div className="flex justify-center">
          <Image
            src="/images/gallery/neww.jpg"
            alt="Founder of Chill Thrive"
            width={500}
            height={600}
            className="rounded-2xl shadow-xl object-cover border-4 border-[#1565C0]"
            priority
          />
        </div>

        {/* Founder Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-wide uppercase mb-4">
            Meet Our Founder
          </h1>

          <h2 className="text-xl font-semibold text-[#2F4F6F] mb-6">
            Viraansh Patel
          </h2>

          <p className="text-lg leading-relaxed mb-4 text-[#3B5A7A]">
            Chill Thrive was born from a vision to make **recovery accessible, science-backed, and transformative**. 
            Inspired by the power of cold therapy and holistic practices, Viraansh Patel created a sanctuary 
            where modern recovery techniques meet timeless wellness traditions.
          </p>

          <p className="text-lg leading-relaxed mb-4 text-[#3B5A7A]">
            At Chill Thrive, we believe that **ice plunge baths, steam recovery, and mindful rituals** are not 
            luxuries but essential tools to help the body and mind reset. Just as music needs pauses to create 
            harmony, your body needs moments of stillness and resilience to perform at its best.
          </p>

          <p className="text-lg leading-relaxed mb-4 text-[#3B5A7A]">
            Rooted in the philosophy that recovery fuels performance, our founder combines **ancient wisdom 
            with modern therapies** to help individuals rebalance, recharge, and thrive in today’s fast-paced world.
          </p>

          <p className="text-xl font-medium italic text-[#1565C0] mt-6">
            “Recovery is not a luxury — it’s a necessity.”
          </p>
        </div>
      </div>

      {/* Vision Section */}
      <div className="max-w-4xl mx-auto mt-24 text-center space-y-6">
        <h2 className="text-3xl font-semibold uppercase">Our Vision</h2>
        <p className="text-lg leading-relaxed text-[#2F4F6F]">
          Chill Thrive is more than a wellness space — it’s a movement to bring **balance, clarity, and resilience** 
          into everyday life. Through structured recovery programs, guided ice baths, and holistic therapies, 
          we empower individuals to embrace wellness as a way of living.
        </p>
        <div className="w-20 h-1 bg-[#1565C0] mx-auto rounded-full"></div>
      </div>
    </div>
  );
}
