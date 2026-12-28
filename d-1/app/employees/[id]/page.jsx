import { employees } from "@/lib/employees";
import { feedbacks } from "@/lib/feedback";
import { submitFeedback } from "@/lib/actions2";
import Link from "next/link";

export default async function EmployeeProfile({ params }) {
    const { id } = await params;
    const employee = employees.find((e) => e.id === Number(id));

    if (!employee) return <h1>Employee Not found</h1>

    const employeeFeedback = feedbacks.filter((f) => f.employeeId === Number(id));

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-4">Employee Profile</h1>
            <p>Name: {employee.name}</p>
            <p>department: {employee.department}</p>
            <p>Role: {employee.role}</p>

            <hr className="my-5" />
            <h2 className="text-2xl font-bold mb-3">Give feedback</h2>

            <form action={submitFeedback}>
                <input type="hidden" name="employeeId" value={employee.id} />
                <input type="number" name="rating" placeholder="Enter rating 1-5" min={1} max={5} className="border p-2 block mb-3" required />
                <input type="text" name="message" placeholder="enter messafe" className="border p-2 block mb-3" required />

                <button className="bg-blue-500 text-white p-2">Submit</button>
            </form>

            <hr className="my-5" />

            <h2 className="text-xl font-bold mb-3">Submitted Feedback</h2>

            {employeeFeedback.length === 0 ? (
                <p>No feedback submitted yet.</p>
            ) : (
                employeeFeedback.map((feedback) => (
                    <div key={feedback.id} className="border p-3 mb-3">
                        <p>Rating: {feedback.rating}/5</p>
                        <p>Feedback: {feedback.message}</p>
                    </div>
                ))
            )}

            <Link
                href="/employees"
                className="text-blue-500 underline block mt-5"
            >
                Back to Employees
            </Link>



        </div>
    )
}