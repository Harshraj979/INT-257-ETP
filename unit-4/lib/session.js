import {SignJWT,jwtVerify} from "jose";
import {cookies} from "next/headers";

const secret=new TextEncoder().encode(process.env.SESSION_SECRET);

//creating session
export async function createSession(username){
    const token=await new SignJWT({username})
        .setProtectedHeader({alg:"HS256"})
        .setIssuedAt()
        .setExpirationTime("1h")
        .sign(secret)

    const cookieStore=await cookies();

    cookieStore.set("session",token,{
        httpOnly:true,
        path:"/",
        maxAge:60*60
    });
}

//verifying tokem
export async function verifySession(){
    const cookieStore=await cookies();
    const token=cookieStore.get("session")?.value;

    if(!token) return null;

    try{
        const {payload}=await jwtVerify(token,secret);
        return payload;
    }
    catch{
        return null;
    }
}

//deleting session
export async function deleteSession(){
    const cookieStore=await cookies();
    cookieStore.delete("session");
}