import { BorderBeam } from "./ui/border-beam";

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">
          Why HealthIYO?
        </h2>

        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-12">
          HealthIYO brings simple, trustworthy and beautifully clear health
          guidance directly to you, validated by certified professionals.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 rounded-xl bg-white border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="text-4xl mb-4">🎓</div>
            <h4 className="text-xl font-semibold mb-2">Certified Experts</h4>
            <p className="text-gray-600">
              Every insight reviewed by licensed professionals.
            </p>
            <BorderBeam
              duration={6}
              size={400}
              className="from-transparent via-red-500 to-transparent"
            />
            <BorderBeam
              duration={6}
              delay={3}
              size={400}
              borderWidth={2}
              className="from-transparent via-blue-500 to-transparent"
            />{" "}
          </div>

          <div className="p-8 rounded-xl bg-white border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="text-4xl mb-4">🛡️</div>
            <h4 className="text-xl font-semibold mb-2">Authentic Content</h4>
            <p className="text-gray-600">
              No confusion. No noise. Only verified information.
            </p>
            <BorderBeam
              duration={6}
              size={400}
              className="from-transparent via-red-500 to-transparent"
            />
            <BorderBeam
              duration={6}
              delay={3}
              size={400}
              borderWidth={2}
              className="from-transparent via-blue-500 to-transparent"
            />
          </div>

          <div className="p-8 rounded-xl bg-white border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="text-4xl mb-4">⏱️</div>
            <h4 className="text-xl font-semibold mb-2">Always Available</h4>
            <p className="text-gray-600">Access anytime, day or night.</p>
            <BorderBeam
              duration={6}
              size={400}
              className="from-transparent via-red-500 to-transparent"
            />
            <BorderBeam
              duration={6}
              delay={3}
              size={400}
              borderWidth={2}
              className="from-transparent via-blue-500 to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
