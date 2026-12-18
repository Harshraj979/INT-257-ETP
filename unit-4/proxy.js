/* Q31
import {NextResponse} from "next/server";
import {jwtVerify} from "jose"

const secret=new TextEncoder().encode(process.env.SESSION_SECRET);

export async function proxy(request){
    const token=request.cookies.get("session").value;
    const {pathname}=request.url;

    let isValid=false;
    if(token){
        try{
            await jwtVerify(token,secret);
            isValid=true;
        }
        catch{
            isValid=false;
        }
    }

    if(!isValid && (pathname.startsWith("/dashboard") || pathname.startsWith("/profile1"))){
        return NextResponse.redirect(new URL("/login1",request.url));
    }

    if(session && pathname==="/login1"){
        return NextResponse.redirect(new URL("/dashboard",request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/:path*", "/profile1/:path*", "/login1"]
};
*/

//q32

import {NextResponse} from "next/server";
import {jwtVerify} from "jose";

const secret=new TextEncoder().encode(process.env.SESSION_SECRET);

export async function proxy(request){
    const token=request.cookies.get("session")?.value;
    const path=request.nextUrl.pathname;

    let role=null;

    if(token){
        try{
            const {payload}=await jwtVerify(token,secret);
            role=payload.role;
        }
        catch{}
    }

    if(!role && path !=="/login2"){
        return NextResponse.redirect(new URL("/login2",request.url));
    }
    if(role && path ==="/login2"){
        return NextResponse.redirect(new URL("/dashboard2",request.url));
    }
    if(path.startsWith("/admin2") && role !=="admin"){
        return NextResponse.redirect(new URL("/access-denied",request.url));
    }
    if(path.startsWith("/editor2") && role !=="editor"){
        return NextResponse.redirect(new URL("/access-denied",request.url));
    }

    return NextResponse.next();

}

export const config = {
    matcher: ["/login2", "/admin2/:path*", "/editor2/:path*", "/dashboard2/:path*"]
};