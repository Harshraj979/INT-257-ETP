import Link from "next/link";

export default function EventCard({event}){
    return(
        <div className="border p-5 rounded">
            <h2 className="text-xl font-bold">{event.name}</h2>
            <p>{event.date}</p>
            <p>{event.description}</p>
            <Link 
                href={`/event/${event.id}`}
                className="inline-block bg-blue-600 text-white px-4 py-2 mt-4 rounded">
                View details
            </Link>
        </div>
    )
}