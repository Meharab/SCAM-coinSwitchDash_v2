import AdminLayout from "../components/Adminlayout";
import StatsCard from "../components/StatsCard";
import StatusBadge from "../components/Statusbadge";
import {
    ArrowLeftRight,
    Users,
    Coins,
    TrendingUp,
    ArrowUpRight,
    ArrowDownRight,
} from "lucide-react";

const recentTransactions = [
    { id: "TXN-001", user: "User #4521", type: "Deposit", amount: "₹25,000", status: "pending", time: "2 min ago" },
    { id: "TXN-002", user: "User #3892", type: "Sell", amount: "₹12,500", status: "approved", time: "5 min ago" },
    { id: "TXN-003", user: "User #7201", type: "P2P", amount: "₹8,750", status: "rejected", time: "12 min ago" },
    { id: "TXN-004", user: "User #1045", type: "Deposit", amount: "₹50,000", status: "approved", time: "18 min ago" },
    { id: "TXN-005", user: "User #6334", type: "Sell", amount: "₹3,200", status: "pending", time: "25 min ago" },
];

const AdminHome = () => {
    return (
        <AdminLayout title="Dashboard" subtitle="Overview of your crypto exchange">

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatsCard
                    title="Total Transactions"
                    value="12,847"
                    change="+12.5% from last week"
                    changeType="positive"
                    icon={ArrowLeftRight}
                />
                <StatsCard
                    title="Active Users"
                    value="3,428"
                    change="+8.2% from last week"
                    changeType="positive"
                    icon={Users}
                />
                <StatsCard
                    title="Token Value"
                    value="₹45.20"
                    change="-2.1% from yesterday"
                    changeType="negative"
                    icon={Coins}
                />
                <StatsCard
                    title="Total Volume"
                    value="₹2.4Cr"
                    change="+18.7% from last week"
                    changeType="positive"
                    icon={TrendingUp}
                />
            </div>

            {/* Charts + Quick Stats */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">

                {/* Chart */}
                <div className="lg:col-span-2 rounded-xl border border-[#e5e7eb] bg-white p-6">
                    <h3 className="text-base font-semibold text-[#111827]">
                        Transaction Volume
                    </h3>
                    <p className="text-xs text-[#6b7280]">Last 7 days</p>

                    <div className="mt-6 flex items-end gap-2 h-48">
                        {[65, 45, 78, 52, 88, 72, 95].map((height, i) => (
                            <div key={i} className="flex flex-1 flex-col items-center gap-2">
                                <div
                                    className="w-full rounded-t-md bg-[#93c5fd] relative"
                                    style={{ height: `${height}%` }}
                                >
                                    <div
                                        className="absolute bottom-0 left-0 right-0 rounded-t-md bg-[#2563eb]"
                                        style={{ height: `${height * 0.6}%` }}
                                    />
                                </div>
                                <span className="text-[10px] text-[#6b7280]">
                                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="rounded-xl border border-[#e5e7eb] bg-white p-6">
                    <h3 className="text-base font-semibold text-[#111827]">
                        Quick Stats
                    </h3>
                    <p className="text-xs text-[#6b7280]">Today's summary</p>

                    <div className="mt-6 space-y-4">
                        <div className="flex items-center justify-between rounded-lg bg-[#f3f4f6] p-3">
                            <div className="flex items-center gap-3">
                                <ArrowUpRight className="h-4 w-4 text-[#16a34a]" />
                                <div>
                                    <p className="text-sm font-medium text-[#111827]">Deposits</p>
                                    <p className="text-xs text-[#6b7280]">142 today</p>
                                </div>
                            </div>
                            <span className="text-sm font-bold text-[#16a34a]">₹18.2L</span>
                        </div>

                        <div className="flex items-center justify-between rounded-lg bg-[#f3f4f6] p-3">
                            <div className="flex items-center gap-3">
                                <ArrowDownRight className="h-4 w-4 text-[#f59e0b]" />
                                <div>
                                    <p className="text-sm font-medium text-[#111827]">Withdrawals</p>
                                    <p className="text-xs text-[#6b7280]">89 today</p>
                                </div>
                            </div>
                            <span className="text-sm font-bold text-[#f59e0b]">₹9.7L</span>
                        </div>

                        <div className="flex items-center justify-between rounded-lg bg-[#f3f4f6] p-3">
                            <div className="flex items-center gap-3">
                                <ArrowLeftRight className="h-4 w-4 text-[#3b82f6]" />
                                <div>
                                    <p className="text-sm font-medium text-[#111827]">P2P Trades</p>
                                    <p className="text-xs text-[#6b7280]">56 today</p>
                                </div>
                            </div>
                            <span className="text-sm font-bold text-[#3b82f6]">₹5.3L</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Transactions */}
            <div className="mt-6 rounded-xl border border-[#e5e7eb] bg-white">
                <div className="flex items-center justify-between border-b border-[#e5e7eb] p-5">
                    <div>
                        <h3 className="text-base font-semibold text-[#111827]">
                            Recent Transactions
                        </h3>
                        <p className="text-xs text-[#6b7280]">
                            Latest pending and processed transactions
                        </p>
                    </div>
                    <button className="rounded-lg bg-[#e0e7ff] px-4 py-2 text-xs font-medium text-[#2563eb] hover:bg-[#c7d2fe]">
                        View All
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-[#e5e7eb]">
                                {["ID", "User", "Type", "Amount", "Status", "Time"].map((h) => (
                                    <th
                                        key={h}
                                        className="px-5 py-3 text-left text-xs font-medium uppercase text-[#6b7280]"
                                    >
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-[#e5e7eb]">
                            {recentTransactions.map((tx) => (
                                <tr key={tx.id} className="hover:bg-[#f9fafb]">
                                    <td className="px-5 py-3 text-sm font-medium text-[#2563eb]">
                                        {tx.id}
                                    </td>
                                    <td className="px-5 py-3 text-sm text-[#111827]">
                                        {tx.user}
                                    </td>
                                    <td className="px-5 py-3 text-sm text-[#111827]">
                                        {tx.type}
                                    </td>
                                    <td className="px-5 py-3 text-sm font-medium text-[#111827]">
                                        {tx.amount}
                                    </td>
                                    <td className="px-5 py-3">
                                        <StatusBadge status={tx.status} />
                                    </td>
                                    <td className="px-5 py-3 text-sm text-[#6b7280]">
                                        {tx.time}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
};

export default AdminHome;
