import {cookies} from "next/headers";
import {redirect} from "next/navigation";
import {logout} from "../actions1";
import { verifySession } from "../../lib/session";

export default  async function Profile(){
    //const cookieStore=await cookies();
    //const username=cookieStore.get("session")?.value;

    //if(!username) redirect("/login1");

    const user=await verifySession();
    if(!user) redirect("/login1");

    return(
        <div className="p-5">
            <h1 className="text-2xl font-bold">
                {/*Welcome {username}!*/}
                Welcome {user.username}!
            </h1>

            <form action={logout}>
                <button className="bg-red-500 text-white p-2 mt-4">Logout</button>
            </form>
        </div>
    )
}