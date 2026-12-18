import {SignJWT, jwtVerify} from "jose";
import {cookies} from "next/headers";

const secret=new TextEncoder().encode(process.env.SESSION_SECRET);

export async function createSession(username,role){
    const token=await new SignJWT({username,role})
        .setProtectedHeader({alg:"HS256"})
        .setExpirationTime("1h")
        .sign(secret);

    const cookieStore=await cookies();

    cookieStore.set("session",token,{
        httpOnly:true,
        maxAge:3600,
        path:"/"
    })
}

export async function verifySession(){
    const token=(await cookies()).get("session")?.value;
    if(!token) return null;

    try{
        const {payload}=await jwtVerify(token,secret);
        return payload;
    }
    catch{
        return null;
    }
}