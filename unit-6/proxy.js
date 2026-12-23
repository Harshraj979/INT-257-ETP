import {NextResponse} from "next/server";

export function proxy(request){
    const userAgent=request.headers.get("user-agent");
    if(!userAgent){
        return new NextResponse("user-agent header is required",{
            status:400,
        })
    }
    
    //redirect /home to /
    if(request.nextUrl.pathname==="/home"){
        return NextResponse.redirect(new URL("/",request.url));
    }

    // rewrite /old-blog/* to /blog/*
    if(request.nextUrl.pathname.startsWith("/old-blog")){
        const url=request.nextUrl.clone();
        url.pathname=url.pathname.replace("/old-blog","/blog");

        const response=NextResponse.rewrite(url);
        response.headers.set("x-request-time",new Date().toISOString());

        return response;
    }

    const response=NextResponse.next();
    response.headers.set("x-request-time",new Date().toISOString());

    return response;
}