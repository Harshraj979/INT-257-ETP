/*
1. Create a patient listing page using sample data.
2. Create a dynamic route for individual patient details.
3. Protect the patient-details page using authentication.
4. Add loading and error UI.
5. Display a message for an invalid patient ID.
*/

import Link from "next/link";
import { patients } from "@/lib/patients";

export default function PatientsPage() {
    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-5">Patient Listing</h1>

            {patients.map((patient) => (
                <div key={patient.id} className="border p-4 mb-4">
                    <h2 className="font-bold">{patient.name}</h2>
                    <p>Age: {patient.age}</p>

                    <Link href={`/patients/${patient.id}`} className="text-blue-500 underline">
                        View Details
                    </Link>
                </div>
            ))}

        </div>
    );
}