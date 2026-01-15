import Link from "next/link";

export default function ServicesPreview() {
  const services = [
    "Ice Bath Therapy",
    "Jacuzzi Therapy",
    "Steam Bath",
    "Combo Therapy",
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-[#eef5ff] to-[#e3efff]">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-semibold text-blue-900 mb-16">
          Our Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {services.map((service) => (
            <Link key={service} href="/services1">
              <div
                className="
                  rounded-full
                  bg-[#2f80ed]
                  text-white
                  py-10 px-6
                  text-lg font-medium
                  shadow-lg
                  hover:shadow-xl
                  hover:scale-105
                  transition-all duration-300
                  cursor-pointer
                "
              >
                {service}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

