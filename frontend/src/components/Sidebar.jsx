export default function Sidebar() {
    return (
        <div className="w-64 h-screen bg-white shadow p-4">
            <h1 className="text-xl font-bold mb-6">Dashboard</h1>

            <ul className="space-y-3">
                <li>Dashboard</li>
                <li>Reports</li>
                <li>Wallet</li>
                <li>Customers</li>
            </ul>
        </div>
    );
}