import Link from "next/link";
export default function Hero() {
  return (
    <section className="bg-slate-900 text-white">

      <div className="max-w-7xl mx-auto px-6 py-28">

       <h1 className="text-6xl font-bold leading-tight">
   Anshuman Packaging <br/>
  Solutions <br />
  
</h1>

        <p className="mt-6 text-xl text-gray-300 max-w-2xl">
  Manufacturers of EPE Foam and Thermocol (EPS)
  packaging solutions for industrial, commercial
  and fragile products.
</p>

        <div className="mt-10 flex gap-4">

          <Link
  href="/#contact-form"
  className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition"
>
  Request Quote
</Link>

          <Link
  href="/products"
  className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition"
>
  View Products
</Link>

        </div>

      </div>

    </section>
  );
}