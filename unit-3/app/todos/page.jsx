
"use client";

import { useState, useEffect } from "react";

export default function TodoPage() {
    const [todos, setTodos] = useState([]);
    const [title, setTitle] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // GET: Fetch all todos
    async function fetchTodos() {
        try {
            const res = await fetch("/api/todos");
            const data = await res.json();

            if (!res.ok) {
                throw new Error("Failed fetching todos");
            }
            setTodos(data);
        }
        catch (err) {
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchTodos();
    }, []);

    // POST: Add todo
    async function addTodo(e) {
        e.preventDefault();

        if (!title.trim()) return;

        const res = await fetch("/api/todos", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title })
        });

        const data = await res.json();

        if (res.ok) {
            setTodos([...todos, data]);
            setTitle("");
        }
        else {
            setError(data.message);
        }
    }

    // PUT: Toggle todo
    async function toggleTodo(todo) {
        const res = await fetch(`/api/todos/${todo.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: todo.title,
                completed: !todo.completed
            })
        });

        const data = await res.json();

        if (res.ok) {
            setTodos(
                todos.map((t) => t.id === todo.id ? data : t)
            );
        }
    }

    // PUT: Edit todo
    async function editTodo(todo) {
        const newTitle = prompt("Enter title", todo.title);

        if (!newTitle || !newTitle.trim()) return;

        const res = await fetch(`/api/todos/${todo.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: newTitle,
                completed: todo.completed
            })
        });

        const data = await res.json();

        if (res.ok) {
            setTodos(
                todos.map((t) => t.id === todo.id ? data : t)
            );
        }
    }

    // DELETE: Remove todo
    async function deleteTodo(id) {
        const res = await fetch(`/api/todos/${id}`, {
            method: "DELETE"
        });

        if (res.ok) {
            setTodos(todos.filter((t) => t.id !== id));
        }
    }

    if (loading) {
        return <p>Loading todos...</p>;
    }

    return (
        <main className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-xl mx-auto bg-white rounded-xl shadow p-6">

                <h1 className="text-3xl font-bold mb-6 text-center">
                    Todo Application
                </h1>

                <form onSubmit={addTodo} className="flex gap-2 mb-6">
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter a new todo..."
                        className="border rounded-lg p-3 flex-1"
                    />

                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-5 rounded-lg"
                    >
                        Add
                    </button>
                </form>

                {error && (
                    <p className="text-red-500 mb-4">{error}</p>
                )}

                <div className="space-y-3">
                    {todos.length === 0 && (
                        <p className="text-gray-500 text-center">
                            No todos available.
                        </p>
                    )}

                    {todos.map((todo) => (
                        <div
                            key={todo.id}
                            className="flex items-center justify-between border p-3 rounded-lg"
                        >
                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    checked={todo.completed}
                                    onChange={() => toggleTodo(todo)}
                                />

                                <span className={todo.completed
                                    ? "line-through text-gray-400"
                                    : "text-gray-800"
                                }>
                                    {todo.title}
                                </span>
                            </div>

                            <div className="flex gap-2">
                                <button
                                    onClick={() => editTodo(todo)}
                                    className="text-blue-600"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => deleteTodo(todo.id)}
                                    className="text-red-600"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <p className="text-gray-500 text-sm mt-6">
                    Total Todos: {todos.length}
                </p>

            </div>
        </main>
    );
}
