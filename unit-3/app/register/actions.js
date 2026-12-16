
"use server";

export async function registerUser(prevState, formData) {
    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");

    const errors = {};

    if (!name || !name.trim()) {
        errors.name = "Name is required";
    }

    if (!email || !email.includes("@")) {
        errors.email = "Invalid email";
    }

    if (!password || password.length < 6) {
        errors.password = "Password must be at least 6 characters long";
    }

    if (Object.keys(errors).length > 0) {
        return {
            errors,
            success: false
        };
    }
    return {
        errors: {},
        success: true,
        message: "Registration successful"
    };
}
