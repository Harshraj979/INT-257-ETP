"use client";

import { deleteEmployee } from "./actions";

export default function DeleteButton({ id }) {
    return (
        <form action={deleteEmployee}
            onSubmit={(e) => {
                if (!window.confirm("Are you sure you want to delete this employee?")) {
                    e.preventDefault();
                }
            }}
        >
            <input type="hidden" name="id" value={id} />

            <button className="bg-red-500 text-white px-3 py-1">
                Delete
            </button>
        </form>
    );
}