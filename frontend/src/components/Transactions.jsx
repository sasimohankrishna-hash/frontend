export default function Transactions({ data }) {
    return (
        <div className="bg-white p-4 rounded-xl shadow">
            <h2 className="font-bold mb-3">Transactions</h2>

            {data.map((t) => (
                <div key={t.id} className="flex justify-between border-b py-2">
                    <div>
                        <p>{t.name}</p>
                        <p className="text-sm text-gray-500">{t.status}</p>
                    </div>
                    <p>₹{t.amount}</p>
                </div>
            ))}
        </div>
    );
}