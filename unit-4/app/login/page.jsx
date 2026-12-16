import { login } from "../actions";

export default function Login() {
    return (
        <div>
            <h1>Login</h1>

            <form action={login}>
                <input name="email" placeholder="Email" required />
                <input name="password" type="password" placeholder="Password" required />
                <button>Login</button>
            </form>
        </div>
    );
}
