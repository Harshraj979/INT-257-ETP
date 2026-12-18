import { login } from "../actions1";

export default function Login() {
    return (
        <div className="p-5">
            <h1 className="text-2xl font-bold mb-4">Login</h1>

            <form action={login} className="flex flex-col gap-3 w-64">
                <input type="text" name="username" placeholder="Username" className="border p-2" required/>
                <input type="password" name="password" placeholder="Password" className="border p-2" required/>
                <button className="bg-blue-500 text-white p-2"> Login </button>
            </form>
        </div>
    );
}