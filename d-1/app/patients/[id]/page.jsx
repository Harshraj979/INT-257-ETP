import { patients } from "@/lib/patients";
import { isAuthenticated } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function PatientDetails({ params }) {
    const authenticated = await isAuthenticated();
    if (!authenticated) redirect("/login");

    const { id } = await params;

    const patient = patients.find((p) => p.id === Number(id));

    if (!patient) {
        return (
            <div className="p-8">
                <h1 className="text-2xl font-bold text-red-500">
                    Patient Not Found!
                </h1>

                <Link href="/patients" className="text-blue-500 underline">
                    Back to Patients
                </Link>
            </div>
        );
    }

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-5">
                Patient Details
            </h1>

            <p>ID: {patient.id}</p>
            <p>Name: {patient.name}</p>
            <p>Age: {patient.age}</p>
            <p>Disease: {patient.disease}</p>

            <Link href="/patients" className="text-blue-500 underline">
                Back to Patients
            </Link>

        </div>
    );
}