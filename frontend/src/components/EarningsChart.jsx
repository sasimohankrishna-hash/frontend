import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

export default function EarningsChart({ data }) {
    return (
        <div className="bg-white p-4 rounded-xl shadow">
            <h2 className="font-bold mb-3">Earnings Chart</h2>

            <ResponsiveContainer width="100%" height={250}>
                <LineChart data={data}>
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#4f46e5" />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}