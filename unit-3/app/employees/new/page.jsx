import { addEmployee } from "../actions";

export default function NewEmployee(){
    return(
        <div className="p-5">
            <h1 className="text-2xl mb-4">Add Employee</h1>
            <form action={addEmployee} className="flex flex-col gap-3 max-w-md">
                <input name="name" placeholder="name" className="border p-2" required/>
                <input name="email" type="email" placeholder="email" className="border p-2" required/>
                <input name="department" placeholder="department" className="border p-2" required/>
                <input name="salary" type="number" placeholder="salary" className="border p-2" required/>
                <label>Joining Date</label>
                <input name="joiningDate" type="date" className="border p-2" required/>
                <button className="bg-blue-500 text-white p-2">Add Employee</button>
            </form>
        </div>
    )
}