"use server"

import {cookies} from "next/headers";
import {redirect} from "next/navigation";

export async function login(formData){
    const username=formData.get("username");
    const password=formData.get("password");

    if(username==="admin" && password==="123456"){
        const cookieStore=await cookies();
        cookieStore.set("patient-auth",true,{
            httpOnly:true,
            sameSite:"lax",
            maxAge:60*60*8,
            path:"/"
        })
        redirect("/patients");
    }
    redirect("/login");
}