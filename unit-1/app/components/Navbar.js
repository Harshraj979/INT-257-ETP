import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center bg-gray-900 text-white px-8 py-4">
      <h2 className="text-xl font-bold">MyApp</h2>

      <div className="flex gap-6">
        <Link href="/" className="hover:text-blue-400">
          Home
        </Link>

        <Link href="/about" className="hover:text-blue-400">
          About
        </Link>
      </div>
    </nav>
  );
}