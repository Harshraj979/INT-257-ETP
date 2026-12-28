"use server";

export async function submitDocument(formData) {

    const name = formData.get("name");
    const email = formData.get("email");
    const file = formData.get("file");

    if (!name || !email || !email.includes("@") || !file || file.size === 0) {
        return { message: "All fields are required" };
    }

    if (file.type !== "application/pdf") {
        return { message: "Only PDF files allowed" };
    }

    if (file.size > 2 * 1024 * 1024) {
        return { message: "File must be below 2MB" };
    }
    return { message: "Document submitted successfully!" };
}