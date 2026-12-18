//1. Create a login form that checks hardcoded credentials in a Server Action. On success, set an httpOnly cookie named session using cookies() from next/headers.
//  Create a /profile page that reads the cookie and shows the logged-in user. Add a Logout action that deletes the cookie.

//2. Improve Q29 by creating a signed session token using the jose library (JWT with expiry of 1 hour) stored in the cookie. 
// Write helper functions createSession, verifySession, and deleteSession in lib/session.js.
"use server"
/*

import {cookies} from "next/headers";
import {redirect} from "next/navigation";

export async function login(formData){
    const username=formData.get("username");
    const password=formData.get("password");

    if(username==="harsh" && password==="12345"){
        const cookieStore=await cookies();
        cookieStore.set("session",username,{
            httpOnly:true,
            path:"/",
            maxAge:60*60*8
        });
        redirect("/profile1");
    }
    redirect("/login1");
}

export async function logout(){
    const cookieStore=await cookies();
    cookieStore.delete("session");
    redirect("/login1");
}
*/

import {redirect} from "next/navigation";
import {createSession,deleteSession} from "@/lib/session";

export async function login(formData){
    const username=formData.get("username");
    const password=formData.get("password");

    if(username==="harsh" && password==="12345"){
        await createSession(username);
        redirect("/profile1");
    }
    redirect("/login1");
}

export async function logout(){
    await deleteSession();
    redirect("/login1");
}