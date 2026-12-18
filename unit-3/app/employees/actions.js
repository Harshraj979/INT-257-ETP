"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function addEmployee(formData) {
    const name = formData.get("name");
    const email = formData.get("email");
    const department = formData.get("department");
    const salary = Number(formData.get("salary"));
    const joiningDate = new Date(formData.get("joiningDate"));

    await prisma.employee.create({
        data: {
            name,
            email,
            department,
            salary,
            joiningDate
        }
    });

    revalidatePath("/employees");
    redirect("/employees");
}

export async function updateEmployee(formData) {
    const id = Number(formData.get("id"));

    await prisma.employee.update({
        where: { id },
        data: {
            name: formData.get("name"),
            email: formData.get("email"),
            department: formData.get("department"),
            salary: Number(formData.get("salary")),
            joiningDate: new Date(formData.get("joiningDate"))
        }
    });

    revalidatePath("/employees");
    redirect("/employees");
}

export async function deleteEmployee(formData) {
    const id = Number(formData.get("id"));

    await prisma.employee.delete({
        where: { id }
    });

    revalidatePath("/employees");
    redirect("/employees");
}