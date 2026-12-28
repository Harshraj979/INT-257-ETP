import { doctors } from "@/lib/doctors";
import DoctorCard from "@/components/DoctorCard";

export default function Home(){
    return(
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Hospital management system</h1>
            <h2 className="text-2xl font-bold mb-4">Available doctors</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {doctors.map((doctor) => (
                    <DoctorCard key={doctor.id} doctor={doctor} />
                ))}

            </div>

        </div>
    )
}