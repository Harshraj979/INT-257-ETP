import { prisma } from "@/lib/prisma";
import { updateEmployee } from "../../actions";
import { notFound } from "next/navigation";

export default async function EditEmployee({ params }) {
    const { id } = await params;
    const employee = await prisma.employee.findUnique({
        where: {
            id: Number(id)
        }
    })
    if (!employee) notFound();

    return (
        <div className="p-5">
            <h1 className="text-2xl mb-4">Edit Employee</h1>
            <form action={updateEmployee} className="flex flex-col gap-3 max-w-md">
                <input type="hidden" name="id" value={employee.id} />

                <input name="name" defaultValue={employee.name} className="border p-2" required/>
                <input name="email" type="email" defaultValue={employee.email} className="border p-2" required/>
                <input name="department" defaultValue={employee.department} className="border p-2" required/>
                <input name="salary" type="number" defaultValue={employee.salary} className="border p-2" required/>
                <label>Joining Date</label>
                <input name="joiningDate" type="date" defaultValue={employee.joiningDate.toISOString().slice(0, 10)}className="border p-2" required/>
                <button className="bg-green-500 text-white p-2">
                    Update Employee
                </button>
            </form>
        </div>
    );
}
