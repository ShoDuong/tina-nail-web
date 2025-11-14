import GlowBackground from "./GlowBackground";

export default function Service() {
  return (
    <GlowBackground
      glow1={{ top: "150px", right: "20px" }}
      glow2={{ bottom: "120px", left: "80px" }}
    >
      <section id="service" className="py-20 text-rose-900">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-greatvibes text-5xl text-center text-rose-700">
            Our
          </h2>
          <h2 className="text-center text-4xl font-bold text-rose-700 mb-12">
            Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-rose-700 mb-4">Pedicure</h3>
              <ul className="space-y-4 text-rose-700 text-lg">
                <li className="border-b border-rose-200 pb-2">Deluxe Pedicure</li>
                <li className="border-b border-rose-200 pb-2">Regular Pedicure</li>
                <li className="border-b border-rose-200 pb-2">Jelly Pedi (Add-On)</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-rose-700 mb-4">Nails</h3>
              <ul className="space-y-4 text-rose-700 text-lg">
                <li className="border-b border-rose-200 pb-2">Full Set Acrylic</li>
                <li className="border-b border-rose-200 pb-2">Polish Change</li>
                <li className="border-b border-rose-200 pb-2">Manicure</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-rose-700 mb-4">Waxing</h3>
              <ul className="space-y-4 text-rose-700 text-lg">
                <li className="border-b border-rose-200 pb-2">Eyebrow Wax</li>
                <li className="border-b border-rose-200 pb-2">Tint</li>
                <li className="border-b border-rose-200 pb-2">Full Face Wax</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </GlowBackground>
  );
}
