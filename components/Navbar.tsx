import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-blue-900">
          Anshuman Packaging Solutions
        </h1>

        <div className="flex gap-6 text-gray-700">
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href="#about">About</Link>
          <Link href="#contact">Contact</Link>
        </div>

      </div>
    </nav>
  );
}