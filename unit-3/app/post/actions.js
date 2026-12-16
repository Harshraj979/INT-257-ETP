"use server"
export async function likePost(){
    await new Promise((resolve)=>setTimeout(resolve,1000));
    // to simulate error
    //throw new Error("Like failed!");
    return true;
}