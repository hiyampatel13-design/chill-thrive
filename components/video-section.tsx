export default function VideoSection() {
  return (
    <section className="py-12 px-4 bg-gray-100">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
        Welcome to Chill Thrive
      </h2>

      <div className="max-w-3xl mx-auto aspect-video">
        <iframe
          className="w-full h-full rounded-xl"
          src="https://www.youtube.com/embed/https://www.youtube.com/watch?v=wqH_2z21zEc"
          allowFullScreen
        ></iframe>
      </div>
    </section>
  );
}