"use client";

export default function Error({ error}) {
    return (
        <div className="p-8">
            <h1 className="text-xl font-bold text-red-500">Something went wrong!</h1>
            <p>{error.message}</p>
        </div>
    );
}