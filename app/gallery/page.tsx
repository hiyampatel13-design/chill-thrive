import Image from "next/image";

const galleryImages = [
  "/images/gallery/pic1.jpg",
  "/images/gallery/pic2.jpg",
  "/images/gallery/pic3.jpg",
  "/images/gallery/pic4.jpg",
  "/images/gallery/pic5.jpg",
  "/images/gallery/pic6.jpg",
];

export default function GalleryPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-center mb-12">
        Gallery
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {galleryImages.map((src, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-xl shadow-md"
          >
            <Image
              src={src}
              alt={`Gallery image ${index + 1}`}
              width={500}
              height={350}
              className="w-full h-64 object-cover hover:scale-105 transition duration-300"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
