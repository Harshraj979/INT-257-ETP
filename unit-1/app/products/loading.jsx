export default function Loading() {
  return (
    <div className="p-8 max-w-xl mx-auto">
      <h2 className="text-xl font-semibold animate-pulse">Loading products...</h2>
      <p className="text-gray-500 mt-1">Please wait while we fetch the catalog.</p>
    </div>
  );
}