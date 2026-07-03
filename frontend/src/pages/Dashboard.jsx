import { useEffect, useState } from "react";
import { fetchDashboard } from "../api/dashboard";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import EarningsChart from "../components/EarningsChart";
import Transactions from "../components/Transactions";

export default function Dashboard() {
    const [data, setData] = useState(null);

    useEffect(() => {
        fetchDashboard().then(setData);
    }, []);

    if (!data) return <div className="p-6">Loading...</div>;

    return (
        <div className="flex">
            <Sidebar />

            <div className="flex-1">
                <Header />

                {/* STATS */}
                <div className="p-6 grid grid-cols-4 gap-4">
                    <StatCard title="Orders" value={data.stats.totalOrders} />
                    <StatCard title="Reports" value={data.stats.reportsGenerated} />
                    <StatCard title="Earnings" value={data.stats.totalEarnings} />
                    <StatCard title="Wallet" value={data.stats.walletBalance} />
                </div>

                {/* CHART + TABLE */}
                <div className="p-6 grid grid-cols-2 gap-6">
                    <EarningsChart data={data.earningsGraph} />
                    <Transactions data={data.transactions} />
                </div>
            </div>
        </div>
    );
}