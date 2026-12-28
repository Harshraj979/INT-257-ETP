/*
1. Create a Student database model.
2. Display all students.
3. Add a new student.
4. Update and delete student records.
5. Validate student data before database operations.

*/

import { prisma } from "@/lib/prisma";
import { addStudent,updateStudent,deleteStudent } from "@/lib/actions";

export default  async function StudentsPage(){
    const students=await prisma.student.findMany();
    return(
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-5">Student management</h1>

            <form action={addStudent} className="mb-8 space-y-3">
                <input name="name" placeholder="student name" className="border p-2 block" required/><br/>
                <input name="email" type="email" placeholder="student email" className="border p-2 block" required/><br/>
                <input name="course" placeholder="student course" className="border p-2 block" required/><br/>

                <button className="bg-blue-500 text-white p-2">Add Student</button>
            </form>

            {students.map((student)=>(
                <div key={student.id} className="border p-4 mb-4">
                    <p>ID:{student.id}</p>

                    <form action={updateStudent} className="space-y-2">
                        <input type="hidden" name="id" value={student.id}/>
                        <input name="name" defaultValue={student.name} className="border p-2 block" required/>
                        <input name="email" type="email" defaultValue={student.email} className="border p-2 block" required/>
                        <input name="course" defaultValue={student.course} className="border p-2 block" required/>

                        <button className="bg-green-600 text-white p-2">Update</button>
                    </form>

                    <form action={deleteStudent} className="mt-2">
                        <input type="hidden" name="id" value={student.id}/>
                        <button className="bg-red-500 text-white p-2">Delete</button>
                    </form>
                </div>
            ))}
        </div>
    )
}