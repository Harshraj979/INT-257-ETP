"use client";

import { useState } from "react";

export default function ApplicationForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    function submitForm(e) {
        e.preventDefault();

        if (name === "" || !email.includes("@")) {
            setMessage("Please enter valid details");
            return;
        }

        setMessage("Application submitted successfully!");
    }

    return (
        <form onSubmit={submitForm} className="mt-6 border p-4 rounded">

            <h2 className="text-xl font-bold mb-3">
                Apply for Job
            </h2>

            <input
                className="border p-2 w-full mb-3"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                className="border p-2 w-full mb-3"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <button className="bg-blue-600 text-white p-2 rounded">
                Submit Application
            </button>

            <p className="mt-3">{message}</p>

        </form>
    );
}