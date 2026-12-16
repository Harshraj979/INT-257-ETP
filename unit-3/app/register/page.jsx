"use client";

import {useActionState} from "react";
import {registerUser} from "./actions";

const initialState={
    errors:{},
    success:false,
    message:""
}

export default function RegisterPage(){
    const [state,formAction]=useActionState(registerUser,initialState);

    return(
        <div>
            <h1>Registration form</h1>
            <form action={formAction}>
                <input type="text" name="name" placeholder="Name" />
                <p>{state.errors?.name}</p>

                <input type="email" name="email" placeholder="Email" />
                <p>{state.errors?.email}</p>

                <input type="password" name="password" placeholder="Password" />
                <p>{state.errors?.password}</p>

                <button type="submit">Register</button>
                {state.success && <p>{state.message}</p>}
            </form>
        </div>
    )
}