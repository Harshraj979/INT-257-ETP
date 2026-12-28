"use server"

import { feedbacks } from "./feedback";
import { revalidatePath } from "next/cache";

export async function submitFeedback(formData){
    const employeeId=Number(formData.get("employeeId"));
    const rating=Number(formData.get("rating"));
    const message=formData.get("message");

    if (!employeeId || rating < 1 || rating > 5 || !message || !message.trim()) return;

    const feedback={
        id:Date.now(),
        employeeId,
        rating,
        message
    }

    feedbacks.push(feedback);
    revalidatePath(`/employees/${employeeId}`);
}

