"use server";

export async function enrollAction(formData) {
    const name = formData.get("name");
    const email = formData.get("email");

    if (!name || !email || !email.includes("@")) {
        return "Invalid details";
    }

    return "Enrollment successful!";
}