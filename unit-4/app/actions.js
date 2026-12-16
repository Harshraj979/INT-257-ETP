"use server"

import {cookies} from "next/headers";
import {redirect} from "next/navigation";

export async function login(formData){
    const email=formData.get("email");
    const password=formData.get("password");

    let role="";

    if (email === "admin@gmail.com" && password === "admin123") {
        role = "admin";
    }
    else if (email === "user@gmail.com" && password === "user123") {
        role = "user";
    }
    if(!role) redirect("/login");

    const cookieStore=await cookies();

    cookieStore.set("role",role,{
        httpOnly:true,
        path:"/",
        maxAge:60*60*8
    })

    redirect(role==="admin"?"/admin":"/dashboard");
}

export async function logout(){
    const cookieStore=await cookies();
    cookieStore.delete("role");
    redirect("/login");
}