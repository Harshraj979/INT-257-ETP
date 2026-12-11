"use client";

export default function Error({ error }) {
  return (
    <div className="p-8 max-w-xl mx-auto">
      <h2 className="text-xl font-bold text-red-600">Something went wrong!</h2>
      <p className="text-gray-700 mt-2">
        {error.message || "Failed to load products."}
      </p>
      <a
        href="/products"
        className="inline-block mt-4 px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
      >
        Try Again
      </a>
    </div>
  );
}
