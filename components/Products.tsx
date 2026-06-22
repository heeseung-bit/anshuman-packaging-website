const products = [
  {
    name: "EPE Foam Packaging",
    desc: "Lightweight, shock-absorbing foam packaging designed to protect products during transportation and storage."
  },
  {
    name: "Custom Foam Packaging",
    desc: "Tailor-made foam inserts and packaging solutions manufactured according to your product dimensions."
  },
  {
    name: "Thermocol Packaging",
    desc: "Cost-effective EPS thermocol packaging for electronics, appliances, industrial components and fragile goods."
  }
];

export default function Products() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-extrabold text-center mb-4 text-slate-900">
          Our Products
        </h2>

        <p className="text-center text-gray-700 text-lg mb-12">
          Engineered foam packaging solutions for multiple industries.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {products.map((product) => (
            <div
              key={product.name}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300 border border-gray-100"
            >
              <h3 className="text-xl font-bold mb-3 text-slate-900">
                {product.name}
              </h3>

              <p className="text-gray-700 leading-relaxed">
                {product.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}