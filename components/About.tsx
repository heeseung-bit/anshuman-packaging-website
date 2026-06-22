export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div>

            <p className="text-blue-600 font-semibold uppercase tracking-wider mb-3">
              About Us
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Trusted Packaging Solutions 
            </h2>

            <p className="text-gray-700 leading-relaxed text-lg mb-5">
              Anshuman Packaging Solutions is a Pune-based manufacturer
              specializing in protective packaging products made from
              EPE Foam and Thermocol (EPS).
            </p>

            <p className="text-gray-700 leading-relaxed text-lg">
              From foam fitments and cushioning materials to custom
              packaging solutions, we help businesses safeguard their
              products with high-quality packaging tailored to their
              requirements.
            </p>

          </div>

          {/* Right Side Stats */}
          <div className="grid grid-cols-2 gap-6">

            <div className="bg-slate-50 p-8 rounded-2xl shadow-sm">
              <h3 className="text-4xl font-bold text-blue-600">
                10+
              </h3>

              <p className="mt-2 text-gray-700">
                Years of Experience
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl shadow-sm">
              <h3 className="text-4xl font-bold text-blue-600">
                EPE
              </h3>

              <p className="mt-2 text-gray-700">
                Foam Packaging
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl shadow-sm">
              <h3 className="text-4xl font-bold text-blue-600">
                EPS
              </h3>

              <p className="mt-2 text-gray-700">
                Thermocol Solutions
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl shadow-sm">
              <h3 className="text-4xl font-bold text-blue-600">
                Custom
              </h3>

              <p className="mt-2 text-gray-700">
                Packaging Design
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}