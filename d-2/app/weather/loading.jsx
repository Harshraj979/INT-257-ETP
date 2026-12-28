export default function Loading() {
    return (
        <div className="p-10 text-center">
            <h2 className="text-2xl font-bold">
                Loading Weather Data...
            </h2>

            <p className="mt-2 text-gray-500">
                Please wait while we fetch weather information.
            </p>
        </div>
    );
}