"use client";

import { useState } from "react";

export default function RegisterForm() {
    const [message, setMessage] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;

        if (name.trim() === "" || !email.includes("@")) {
            setMessage("Please enter valid details");
            return;
        }
        setMessage("Registration successful!");
        form.reset();
    }

    return (
        <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4">
                Event Registration
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" name="name" placeholder="Student Name" required className="border p-2 w-full rounded"/>
                <input type="email" name="email" placeholder="Student Email" required className="border p-2 w-full rounded"/>

                <button type="submit" className="bg-green-600 text-white px-5 py-2 rounded">
                    Register
                </button>

            </form>

            {message && (
                <p className="mt-4 font-bold text-green-600">
                    {message}
                </p>
            )}

        </div>
    );
}