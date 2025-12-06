import { TrendingUp, PieChart, DollarSign, Calendar } from 'lucide-react';

export default function MyInvestments() {
    const stats = [
        { label: 'Total Invested', value: '$12,450', change: '+12%', icon: DollarSign },
        { label: 'Active Projects', value: '4', change: '+1', icon: PieChart },
        { label: 'Est. Return', value: '18.5%', change: '+2.4%', icon: TrendingUp },
    ];

    const portfolio = [
        {
            name: 'Desert Green Energy',
            invested: 5000,
            currentValue: 5600,
            share: '0.04%',
            date: '2023-10-15',
            state: 'Performing',
            color: 'bg-emerald-500'
        },
        {
            name: 'Oasis AgriTech',
            invested: 2500,
            currentValue: 2650,
            share: '0.02%',
            date: '2023-11-02',
            state: 'Performing',
            color: 'bg-emerald-500'
        },
        {
            name: 'Dune Logistics',
            invested: 3000,
            currentValue: 2900,
            share: '0.01%',
            date: '2023-12-10',
            state: 'Early Stage',
            color: 'bg-amber-500'
        }
    ];

    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-slate-200 pb-6">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-2">My Portfolio</h2>
                    <p className="text-slate-500">Track your investment performance and history.</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn-outline">Download Report</button>
                    <button className="btn-primary">Add Funds</button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.label} className="card p-6 flex items-start justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
                                <h3 className="text-3xl font-bold text-slate-900 mb-2">{stat.value}</h3>
                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                                    {stat.change} vs last month
                                </span>
                            </div>
                            <div className="p-3 bg-slate-50 rounded-xl">
                                <Icon className="w-6 h-6 text-primary" />
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Portfolio Table */}
            <div className="card overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                    <h3 className="text-lg font-bold text-slate-900">Active Investments</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500 font-medium">
                            <tr>
                                <th className="px-6 py-4">Company</th>
                                <th className="px-6 py-4">Invested Date</th>
                                <th className="px-6 py-4">Invested Amount</th>
                                <th className="px-6 py-4">Current Value</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {portfolio.map((item) => (
                                <tr key={item.name} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-900">{item.name}</td>
                                    <td className="px-6 py-4 text-slate-500 flex items-center gap-2">
                                        <Calendar className="w-4 h-4" />
                                        {item.date}
                                    </td>
                                    <td className="px-6 py-4 text-slate-900">${item.invested.toLocaleString()}</td>
                                    <td className="px-6 py-4 text-slate-900 font-medium">${item.currentValue.toLocaleString()}</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-white border border-slate-200 shadow-sm text-slate-700">
                                            <span className={`w-1.5 h-1.5 rounded-full ${item.color}`} />
                                            {item.state}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
