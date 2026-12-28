import Link from "next/link";
import {employees} from "@/lib/employees";

export default function EmployeePage(){
    return(
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-5">Employee Listing</h1>
            {employees.map((employee)=>(
                <div key ={employee.id} className="border p-4 mb-4">
                    <h2 className="font-bold">{employee.name}</h2>
                    <p>{employee.department}</p>
                    <p>{employee.role}</p>

                    <Link href={`/employees/${employee.id}`} className="text-blue-500 underline">View Profile</Link>
                </div>
            ))}
        </div>
    )
}