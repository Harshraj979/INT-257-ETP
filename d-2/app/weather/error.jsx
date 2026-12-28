"use client";

export default function Error({ error, reset }) {

    return (
        <div className="p-10 text-center">

            <h2 className="text-2xl font-bold text-red-600">
                Something went wrong!
            </h2>

            <p className="my-3">
                {error.message}
            </p>

            <button
                onClick={() => reset()}
                className="bg-blue-500 text-white p-2 rounded"
            >
                Try Again
            </button>

        </div>
    );
}