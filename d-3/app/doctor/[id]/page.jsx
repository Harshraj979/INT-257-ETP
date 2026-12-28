import {doctors} from "@/lib/doctors";
import BookingForm from "@/components/BookingForm";
import {notFound} from "next/navigation";

export default async function DoctorPage({params}){
    const {id}=await params;
    const doctor=doctors.find((item)=>item.id===id);

    if(!doctor) notFound();

    return(
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-4">{doctor.name}</h1>
            <p>{doctor.specialization}</p>
            <p>{doctor.availabilitiy}</p>

            <BookingForm/>
        </div>
    )
}