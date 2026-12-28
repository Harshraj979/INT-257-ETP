"use client";

import { useState } from "react";

export default function BookingForm() {
    const [message, setMessage] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        setMessage("Appointment booked successfully!");
        e.target.reset();
    }

    return (
        <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4">Book Appointment</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" placeholder="Patient Name" required className="border p-2 w-full rounded"/>
                <input type="email" placeholder="Email" required className="border p-2 w-full rounded"/>
                <input type="date" required min={new Date().toLocaleDateString("en-CA")} className="border p-2 w-full rounded"/>

                <button type="submit" className="bg-green-600 text-white px-5 py-2 rounded"
                >
                    Book Appointment
                </button>

            </form>

            {message && (
                <p className="text-green-600 font-bold mt-4">
                    {message}
                </p>
            )}
        </div>
    );
}