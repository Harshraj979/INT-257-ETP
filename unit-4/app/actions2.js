"use server";

import {createSession} from "@/lib/session1";
import {cookies} from "next/headers";
import {redirect} from "next/navigation";

const users={
    harsh: { password: "12345", role: "admin" },
    rahul: { password: "12345", role: "editor" },
    aman: { password: "12345", role: "user" }
}

export async function login(formData){
    const username=formData.get("username");
    const password=formData.get("password");

    const user=users[username];

    if(!user || user.password !== password) redirect("/login2");
    
    await createSession(username,user.role);
    redirect("/dashboard2");
}

export async function logout(){
    (await cookies()).delete("session");
    redirect("/login2");
}