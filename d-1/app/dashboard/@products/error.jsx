"use client";

export default function Error({ error, reset }) {
    return (
        <div className="border border-red-500 p-4">
            <p>Products Error: {error.message}</p>
            <button onClick={() => reset()} className="bg-red-500 text-white p-2 mt-2">
                Try Again
            </button>
        </div>
    );
}