import { prisma } from "@/lib/prisma";
import Link from "next/link";
import DeleteButton from "./DeleteButton";

export default async function Employees() {
    const employees = await prisma.employee.findMany({
        orderBy: {
            id: "desc"
        }
    });

    return (
        <div className="p-5">
            <div className="flex justify-between items-center mb-5">
                <h1 className="text-2xl">Employees</h1>

                <Link
                    href="/employees/new"
                    className="bg-blue-500 text-white p-2"
                >
                    Add Employee
                </Link>
            </div>

            <table className="w-full border">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border p-2">ID</th>
                        <th className="border p-2">Name</th>
                        <th className="border p-2">Email</th>
                        <th className="border p-2">Department</th>
                        <th className="border p-2">Salary</th>
                        <th className="border p-2">Joining Date</th>
                        <th className="border p-2">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {employees.map((employee) => (
                        <tr key={employee.id}>
                            <td className="border p-2">{employee.id}</td>
                            <td className="border p-2">{employee.name}</td>
                            <td className="border p-2">{employee.email}</td>
                            <td className="border p-2">{employee.department}</td>
                            <td className="border p-2">{employee.salary}</td>
                            <td className="border p-2">
                                {employee.joiningDate.toLocaleDateString()}
                            </td>

                            <td className="border p-2">
                                <div className="flex gap-2">
                                    <Link
                                        href={`/employees/${employee.id}/edit`}
                                        className="bg-green-500 text-white px-3 py-1"
                                    >
                                        Edit
                                    </Link>

                                    <DeleteButton id={employee.id} />
                                </div>
                            </td>
                        </tr>
                    ))}

                    {employees.length === 0 && (
                        <tr>
                            <td colSpan="7" className="text-center p-4">
                                No employees found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}