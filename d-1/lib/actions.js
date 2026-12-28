"use server"

import { prisma } from "./prisma"
import {revalidatePath} from "next/cache";

export async function addStudent(formData){
    const name=formData.get("name");
    const email=formData.get("email");
    const course=formData.get("course");

    if(!name || ! email || !email.includes("@") || ! course){
        return;
    }

    await prisma.student.create({
        data:{
            name,email,course
        }
    });
    revalidatePath("/students");
}

export async function updateStudent(formData){
    const id=Number(formData.get("id"));
    const name=formData.get("name");
    const email=formData.get("email");
    const course=formData.get("course");

    if(!id || !name ||  !email ||!email.includes("@") || ! course ){
        return;
    }

    await prisma.student.update({
        where:{id},
        data:{
            name,email,course
        }
    })

    revalidatePath("/students");
}

export async function deleteStudent(formData){
    const id=Number(formData.get("id"));
    if(!id) return;

    await prisma.student.delete({
        where:{id}
    })
    revalidatePath("/students");
}