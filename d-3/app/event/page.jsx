import Link from "next/link";
import { events } from "../lib/events";

export default function Events() {
    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-4">
                Upcoming Events
            </h1>

            {events.map((event) => (
                <div key={event.id} className="border p-4 mb-3">

                    <h2 className="font-bold">{event.name}</h2>

                    <p>{event.date}</p>

                    <Link
                        href={`/events/${event.id}`}
                        className="text-blue-500"
                    >
                        View Details
                    </Link>

                </div>
            ))}
        </div>
    );
}