interface FeatureItem {
  icon: string;
  title: string;
  desc: string;
}
import { ShineBorder } from "./ui/shine-border";
export default function Features() {
  const list: FeatureItem[] = [
    {
      icon: "🎥",
      title: "Video Content",
      desc: "Watch genuine health videos created by certified experts.",
    },
    {
      icon: "🎧",
      title: "Audio & Podcasts",
      desc: "Listen to thoughtful wellness content on the go.",
    },
    {
      icon: "✍️",
      title: "Expert Blogs",
      desc: "Clear, simple and verified explanations for everyone.",
    },
    {
      icon: "📡",
      title: "Live Webinars",
      desc: "Attend real-time expert-led wellness discussions.",
    },
  ];

  return (
    <section id="features" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            Features Built for You
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Simple and helpful tools designed to make health information calm
            and easy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {list.map((f, i) => (
            <div
              key={i}
              className="p-8 rounded-2xl  text-center relative bg-white overflow-hidden shadow-sm border border-gray-200 hover:shadow-cyan-700 hover:shadow-lg transition-all"
            >
              {" "}
              <ShineBorder />
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-gray-600 font-medium ">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Highlight AI */}
        <div className="mt-20 p-10 rounded-3xl relative overflow-hidden bg-white border shadow-sm">
          <ShineBorder />

          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="text-6xl">🤖</div>
            <div>
              <h3 className="text-3xl font-bold mb-3">AI Health Assistant</h3>

              <p className="text-gray-600 text-lg">
                Instant, calm answers — enriched with medical knowledge and
                verified by real experts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
