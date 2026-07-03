import axios from "axios";

const API = "http://localhost:5000/api/dashboard";

// fallback data (so UI never breaks)
const mockData = {
    stats: {
        totalOrders: 120,
        reportsGenerated: 80,
        totalEarnings: 45000,
        walletBalance: 8200,
    },
    earningsGraph: [
        { date: "Mon", value: 2000 },
        { date: "Tue", value: 3000 },
        { date: "Wed", value: 2500 },
        { date: "Thu", value: 5000 },
        { date: "Fri", value: 4000 },
    ],
    transactions: [
        { id: 1, name: "Report A", amount: 500, status: "Done" },
        { id: 2, name: "Report B", amount: 300, status: "Pending" },
    ],
};

export const fetchDashboard = async () => {
    try {
        const res = await axios.get(API);
        return res.data;
    } catch (err) {
        return mockData;
    }
};