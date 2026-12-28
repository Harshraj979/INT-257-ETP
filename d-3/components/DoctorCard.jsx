import Link from "next/link";

export default function DoctorCard({doctor}){
    return(
        <div className="border p-5 rounded shadow">
            <h2 className="text-xl font-bold">{doctor.name}</h2>
            <p>{doctor.specialization}</p>
            <p>{doctor.availability}</p>

            <Link 
                href={`/doctor/${doctor.id}`}
                className="inline-block bg-blue-600 text-white px-4 py-2 mt-4 rounded"
            >
                View Details
            </Link>
        </div>
    )
}