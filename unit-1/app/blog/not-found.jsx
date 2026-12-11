export default function NotFound() {
  return (
    <div className="text-center mt-16">
      <h1 className="text-3xl font-bold text-red-500">
        Post Not Found!
      </h1>

      <p className="mt-3 text-gray-600">
        The requested blog post does not exist.
      </p>
    </div>
  );
}