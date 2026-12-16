import prisma from "@/lib/prisma";
import { addStudent,updateStudent,deleteStudent } from "./actions";

export default async function StudentPage(){
    const students=await prisma.student.findMany();

    return(
        <div className="p-6">
            <h1 className="text-2xl font-bold">Student Management</h1>
            <h2 className="font-bold mt-5">Add Student</h2>

            <form action={addStudent}>
                <input name="name" placeholder="Name" required />
                <input name="course" placeholder="Course" required />
                <input name="email" type="email" placeholder="Email" required />
                <button>Add Student</button>
            </form>

            {students.map((student)=>(
                <div key={student.id} className="border p-3 mt-3">
                    <p>{student.name}-{student.course}-{student.email}</p>

                    <form action={updateStudent}>
                        <input type="hidden" name="id" value={student.id} />
                        <input name="name" defaultValue={student.name} required />
                        <input name="course" defaultValue={student.course} required />
                        <input name="email" defaultValue={student.email} type="email" required />
                        <button>Update</button>
                    </form>

                    <form action={deleteStudent}>
                        <input type="hidden" name="id" value={student.id} />
                        <button>Delete</button>
                    </form>

                </div>   
            ))}



        </div>
    )
}