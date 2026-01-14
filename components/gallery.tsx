
import Image from "next/image";

export default function Gallery() {
  return (
    <section className="py-12 px-4">
      {/* Section Title */}
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
        Gallery
      </h2>

      {/* Image Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        <Image
          src="/images/1.jpg"
          alt="Ice Bath Session"
          width={400}
          height={300}
          className="rounded-lg w-full object-cover"
        />

        <Image
          src="/images/2.jpg"
          alt="Our Team"
          width={400}
          height={300}
          className="rounded-lg w-full object-cover"
        />

        <Image
          src="/images/3.jpg"
          alt="Wellness Session"
          width={400}
          height={300}
          className="rounded-lg w-full object-cover"
        />
        <Image
          src="/images/44.jpg"
          alt="Wellness Session"
          width={400}
          height={300}
          className="rounded-lg w-full object-cover"
        />
        <Image
          src="/images/2424.jpg"
          alt="Wellness Session"
          width={400}
          height={300}
          className="rounded-lg w-full object-cover"
        />

        <Image
          src="/images/11.jpg"
          alt="Recovery Session"
          width={400}
          height={300}
          className="rounded-lg w-full object-cover"
        />

      </div>
    </section>
  );
}