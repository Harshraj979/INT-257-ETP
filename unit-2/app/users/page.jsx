// Create a page that fetches a list of users from https://jsonplaceholder.typicode.com/users using a Server Component with async/await. 
// Display the name, email, and city of each user in a Bootstrap or Tailwind styled card layout. Add a page title using the Metadata API.

export const metadata={
    title:"Users List",
    description:"List of users fetched from JSONplaceholder API"
}

export default async function getUsers(){
    const res=await fetch("https://jsonplaceholder.typicode.com/users",{ cache: "force-cache" });
    if(!res.ok){
        throw new Error("Failed to fetch users");
    }
    const users=await res.json();

    return(
        <div className="min-h-screen bg-gray-100 p-8">
            <h1 className="text-3xl font-bold text-center mb-8">
                Users List
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {users.map((user) => (
                    <div key={user.id} className="rounded-lg bg-white p-6 shadow">
                        <h2 className="text-xl font-semibold">{user.name}</h2>
                        <p className="text-gray-600">{user.email}</p>
                        <p className="text-gray-600">{user.address.city}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}