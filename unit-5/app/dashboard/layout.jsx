export default function DashboardLayout({children,analytics,notifications}){
    return(
        <div className="p-5">
            <h1 className="text-2xl font-bold mb-5">Dashboard</h1>
            <div className="grid grid-cols-3 gap-4">
                <div className="border p-4 rounded">
                    {children}
                </div>
                <div className="border p-4 rounded">
                    {analytics}
                </div>
                <div className="border p-4 rounded">
                    {notifications}
                </div>
            </div>
        </div>
    )
}