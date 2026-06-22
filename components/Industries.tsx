const industries = [
  "Electronics",
  "Automotive",
  "Medical Equipment",
  "Industrial Machinery",
  "Defense",
  "Consumer Products",
  "Fragile Products"
];

export default function Industries() {
  return (
    <section className="py-20">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Industries We Serve
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {industries.map((industry) => (
            <div
              key={industry}
              className="border rounded-xl p-8 text-center"
            >
              <h3 className="font-semibold text-xl">
                {industry}
              </h3>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}