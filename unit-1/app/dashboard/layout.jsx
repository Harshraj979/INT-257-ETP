import Link from "next/link";

export default function DashboardLayout({ children }) {
    return (
        <div className="flex min-h-screen">
            <aside className="w-64 bg-gray-900 text-white p-6">
                <h2 className="text-2xl font-bold mb-8">
                    Dashboard
                </h2>

                <nav className="flex flex-col gap-4">
                    <Link href="/dashboard" className="hover:text-blue-400">
                        Home
                    </Link>

                    <Link href="/dashboard/profile" className="hover:text-blue-400">
                        Profile
                    </Link>

                    <Link href="/dashboard/settings" className="hover:text-blue-400">
                        Settings
                    </Link>
                </nav>
            </aside>
            
            <main className="flex-1 bg-gray-100 p-8">
                {children}
            </main>

        </div>
    )
}