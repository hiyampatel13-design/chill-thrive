import Image from "next/image";

const galleryImages = [
  { src: "/images/gallery/pic1.jpg", title: "Cold Therapy" },
  { src: "/images/gallery/pic2.jpg", title: "Mindful Space" },
  { src: "/images/gallery/pic3.jpg", title: "Recovery Zone" },
  { src: "/images/gallery/pic4.jpg", title: "Wellness Rituals" },
  { src: "/images/gallery/pic5.jpg", title: "Healing Moments" },
  { src: "/images/gallery/pic6.jpg", title: "Inner Calm" },
];

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-[#E6F0FA] px-6 py-20 font-serif text-[#1E3A5F]">
      
      {/* Header */}
      <section className="max-w-6xl mx-auto mb-20 text-center">
        <h1 className="text-4xl md:text-5xl font-semibold tracking-wide uppercase">
          Our Gallery
        </h1>
        <p className="mt-4 max-w-xl mx-auto text-lg text-[#2F4F6F] leading-relaxed">
          Moments of calm, recovery, and mindful living at Chill Thrive.
        </p>
        <div className="w-20 h-1 bg-[#1565C0] mx-auto mt-6 rounded-full"></div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-14">
        {galleryImages.map((img, index) => (
          <div key={index} className="relative group">
            
            {/* Organic Background Shape */}
            <div className="absolute -inset-6 bg-gradient-to-tr from-blue-100 to-blue-200 rounded-[50%_50%_40%_60%/60%_40%_50%_50%] blur-md rotate-3 -z-10 transition-transform duration-700 group-hover:rotate-6" />

            {/* Image Card */}
            <div className="overflow-hidden rounded-[36px] shadow-lg transform transition duration-700 group-hover:scale-105 group-hover:shadow-xl">
              <Image
                src={img.src}
                alt={img.title}
                width={500}
                height={650}
                className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            {/* Title */}
            <p className="mt-5 text-center text-[#1565C0] font-medium tracking-wide group-hover:underline underline-offset-4 transition">
              {img.title}
            </p>
          </div>
        ))}
      </section>
    </main>
  );
}
