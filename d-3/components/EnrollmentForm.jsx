import { enrollAction } from "@/lib/actions";

export default function EnrollmentForm() {
    return (
        <form action={enrollAction} className="border p-4 mt-5">
            <h2 className="font-bold">Enroll Now</h2>

            <input
                name="name"
                placeholder="Enter Name"
                className="border p-2 w-full my-2"
            />

            <input
                name="email"
                placeholder="Enter Email"
                className="border p-2 w-full my-2"
            />

            <button className="bg-blue-600 text-white p-2">
                Enroll
            </button>

        </form>
    );
}