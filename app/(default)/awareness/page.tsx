import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cold Therapy Awareness | Ice Bath Recovery",
  description:
    "Learn the science, benefits, risks, and myths of cold therapy and ice baths.",
  keywords: [
    "cold therapy",
    "ice baths",
    "cryotherapy",
    "muscle recovery",
    "heat vs cold therapy",
    "inflammation reduction",
  ],
};

export default function AwarenessPage() {
  return (
    <main className="prose lg:prose-xl mx-auto p-6">
      <h1>Cold Therapy Awareness</h1>

      {/* What is Cold Therapy */}
      <section>
        <h2>What is Cold Therapy?</h2>
        <p>
          Cold therapy, also known as cryotherapy, involves exposing the body to
          cold temperatures to reduce inflammation, numb pain, and accelerate
          recovery. Ice baths are one of the most popular forms, used by
          athletes, fitness enthusiasts, and wellness seekers worldwide.
        </p>
      </section>

      {/* Science Behind Ice Baths */}
      <section>
        <h2>Science Behind Ice Baths</h2>
        <p>
          When you immerse yourself in cold water, blood vessels constrict,
          reducing swelling and flushing out metabolic waste. Once you warm up,
          blood flow increases, delivering oxygen and nutrients to muscles. This
          cycle helps reduce soreness and supports faster recovery.
        </p>
      </section>

      {/* Heat vs Cold Therapy */}
      <section>
        <h2>Heat vs Cold Therapy</h2>
        <ul>
          <li>
            <strong>Cold Therapy:</strong> Best for acute injuries, inflammation,
            and post‑workout recovery.
          </li>
          <li>
            <strong>Heat Therapy:</strong> Ideal for chronic pain, stiffness, and
            muscle relaxation.
          </li>
        </ul>
        <p>
          Think of cold as a “reset button” for inflammation, while heat is a
          “soothing balm” for tight muscles.
        </p>
      </section>

      {/* Who Should Avoid Ice Baths */}
      <section>
        <h2>Who Should Avoid Ice Baths (Medical Disclaimer)</h2>
        <p>Ice baths are not suitable for everyone. Avoid if you have:</p>
        <ul>
          <li>Cardiovascular conditions (e.g., heart disease, high blood pressure)</li>
          <li>Respiratory issues like asthma</li>
          <li>Cold intolerance or Raynaud’s disease</li>
          <li>Open wounds or skin infections</li>
        </ul>
        <p className="text-red-600 font-semibold">
          ⚠️ Disclaimer: Always consult a healthcare professional before starting
          cold therapy.
        </p>
      </section>

      {/* Recovery Myths & Facts */}
      <section>
        <h2>Recovery Myths & Facts</h2>
        <ul>
          <li>
            <strong>Myth:</strong> Ice baths completely eliminate soreness. <br />
            <strong>Fact:</strong> They reduce inflammation but don’t erase muscle
            fatigue.
          </li>
          <li>
            <strong>Myth:</strong> Longer is better. <br />
            <strong>Fact:</strong> 5–10 minutes is usually enough; excessive
            exposure can be harmful.
          </li>
          <li>
            <strong>Myth:</strong> Only athletes benefit. <br />
            <strong>Fact:</strong> Anyone seeking faster recovery and reduced
            inflammation can benefit.
          </li>
        </ul>
      </section>
    </main>
  );
}