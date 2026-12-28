import { events } from "@/lib/events";
import { registerEvent } from "../actions";
import { notFound } from "next/navigation";

export default async function EventDetails({ params, searchParams }) {
    const { id } = await params;
    const { message } = await searchParams;

    const event = events.find((e) => e.id === Number(id));

    if (!event) {
        notFound();
    }

    return (
        <div className="p-8">

            <h1 className="text-2xl font-bold">
                {event.name}
            </h1>

            <p>{event.date}</p>
            <p>{event.description}</p>

            <h2 className="text-xl font-bold mt-6">
                Register for Event
            </h2>

            <form action={registerEvent} className="space-y-3 mt-3">

                <input
                    type="hidden"
                    name="eventId"
                    value={event.id}
                />

                <input
                    name="name"
                    placeholder="Your Name"
                    required
                    className="border p-2 block"
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    required
                    className="border p-2 block"
                />

                <button className="bg-blue-500 text-white p-2">
                    Register
                </button>

            </form>

            {message && (
                <p className="mt-4 text-green-600">{message}</p>
            )}

        </div>
    );
}