"use server";

import { redirect } from "next/navigation";

export async function registerEvent(formData) {

    const name = formData.get("name");
    const email = formData.get("email");

    if (!name || !email || !email.includes("@")) {
        redirect("/events");
    }

    redirect("/events");
}