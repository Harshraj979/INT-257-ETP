/*
1. Create a patient listing page using sample data.
2. Create a dynamic route for individual patient details.
3. Protect the patient-details page using authentication.
4. Add loading and error UI.
5. Display a message for an invalid patient ID.
*/

import { login } from "@/lib/actions1";

export default function LoginPage(){
    return(
        <div className="p-8">
        <h1 className="text-2xl font-bold mb-5">Login</h1>

        <form action={login} className="space-y-3">
            <input name="username" placeholder="Username" className="border p-2 block" required/>
            <input name="password" type="password" placeholder="password" className="border p-2 block" required/>

            <button className="bg-blue-500 text-white p-2">Login</button>
        </form>

            <p className="mt-3 text-gray-600">
                Username: admin | Password: 123456
            </p>
        </div>
    )
}