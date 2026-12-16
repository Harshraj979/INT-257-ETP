//Connect a Next.js app to a database (SQLite or MongoDB) using Prisma or Mongoose. 
// Implement full CRUD for a Student model (name, course, email) with a page to list, add, edit, and delete students.

"use server";

import prisma from "../../lib/prisma";
import {revalidatePath} from "next/cache"

//create
export async function addStudent(formData){
    await prisma.student.create({
        data:{
            name:formData.get("name"),
            course:formData.get("course"),
            email:formData.get("email"),
        }
    })
    revalidatePath("/students");
}

//insert
export async function updateStudent(formData){
    const id=Number(formData.get("id"));

    await prisma.student.update({
        where:{id},
        data:{
            name:formData.get("name"),
            course:formData.get("course"),
            email:formData.get("email")
        }
    })
    revalidatePath("/students");
}

//delete

export async function deleteStudent(formData){
    const id=Number(formData.get("id"));
    await prisma.student.delete({
        where:{id}
    })
    revalidatePath("/students");
}