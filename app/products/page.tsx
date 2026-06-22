import Image from "next/image";

const products = [
  {
    name: "Anti Static EPE Foam Packing",
    image: "/images/anti-static-epe-foam-packing.png",
  },
  {
    name: "Anti Static Foam Buffer",
    image: "/images/anti-static-foam-buffer.png",
  },
  {
    name: "Capsule Foam Fitment",
    image: "/images/Capsule-foam-fitment.png",
  },
  {
    name: "Cross Linked Polyethylene Foam Packaging Box",
    image: "/images/cross-linked-polyethylene-foam-packaging-box.png",
  },
  {
    name: "Die Cutting EPE Foam Profile",
    image: "/images/die-cutting-epe-foam-profile.png",
  },
  {
    name: "EPE Foam Box",
    image: "/images/epe-foam-box.png",
  },
  {
    name: "EPE Foam Insert",
    image: "/images/epe-foam-insert.png",
  },
  {
    name: "EPE Foam Packaging Fitment",
    image: "/images/epe-foam-packaging-fitment.png",
  },
  {
    name: "EPE Foam Packing Buffer",
    image: "/images/epe-foam-packing-buffer.png",
  },
  {
    name: "EPE Foam Profile",
    image: "/images/epe-foam-profile.png",
  },
  {
    name: "EPE Foam Tray",
    image: "/images/epe-foam-tray.png",
  },
  {
    name: "EPS Thermocol Fitment",
    image: "/images/eps-thermocol-fitment.png",
  },
  {
    name: "L Shape Corner",
    image: "/images/L-shape-corner.png",
  },
  {
    name: "Polyethylene Foam Packaging Box",
    image: "/images/polyethylene-foam-packaging-box.png",
  },
  {
    name: "Shadow Foam",
    image: "/images/shadow- foam.png",
  },
  {
    name: "Thermocol Packaging Buffer",
    image: "/images/thermocol-packaging-buffer.png",
  },
  {
    name: "Thermocol Packaging",
    image: "/images/thermocol-packaging.png",
  },
  {
    name: "Tool Box Foam",
    image: "/images/tool-box-foam.png",
  },
];

export default function ProductsPage() {
  return (
    <main className="bg-slate-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        <h1 className="text-5xl font-bold text-slate-900 text-center mb-4">
          Our Products
        </h1>

        <p className="text-center text-gray-600 mb-14 text-lg">
          Explore our range of EPE Foam, Thermocol and Custom Foam Packaging
          Solutions.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.name}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
            >
              <Image
                src={product.image}
                alt={product.name}
                width={500}
                height={350}
                className="w-full h-64 object-cover"
              />

              <div className="p-5">
                <h2 className="text-lg font-bold text-blue-900">
                  {product.name}
                </h2>
              </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}