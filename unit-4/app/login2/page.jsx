import { login } from "../actions2";

export default function Login() {
    return (
        <form action={login} className="flex flex-col gap-3 p-5 w-64">
            <input name="username" placeholder="Username" className="border p-2" required />
            <input name="password" type="password" placeholder="Password" className="border p-2" required />
            <button className="bg-blue-500 text-white p-2">Login</button>
        </form>
    );
}