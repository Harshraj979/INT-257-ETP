"use server";

import { prisma } from "./prisma";
import {revalidatePath} from "next/cache";

export async function addProduct(formData){
    const name=formData.get("name");
    const price=Number(formData.get("price"));
    const category=formData.get("category");

    if (!name || !price || price <= 0 || !category) return;

    await prisma.product.create({
        data:{name,price,category}
    })

    revalidatePath("/product");
}

export async function updateProduct(formData) {
    const id = Number(formData.get("id"));
    const name = formData.get("name");
    const price = Number(formData.get("price"));
    const category = formData.get("category");

    if (!id || !name || !price || price <= 0 || !category) return;

    await prisma.product.update({
        where: { id },
        data: { name, price, category }
    });

    revalidatePath("/products");
}

export async function deleteProduct(formData) {
    const id = Number(formData.get("id"));
    if (!id) return;

    await prisma.product.delete({
        where: { id }
    });

    revalidatePath("/products");
}