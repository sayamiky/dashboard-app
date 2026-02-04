'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';

// Dynamic import untuk chart components dengan ssr: false untuk menghindari hydration errors
const RevenueChart = dynamic(
    () => import('./components/Charts').then((mod) => mod.RevenueChart),
    { ssr: false }
);

const CategoryChart = dynamic(
    () => import('./components/Charts').then((mod) => mod.CategoryChart),
    { ssr: false }
);

const ProfitChart = dynamic(
    () => import('./components/Charts').then((mod) => mod.ProfitChart),
    { ssr: false }
);

const TrafficChart = dynamic(
    () => import('./components/Charts').then((mod) => mod.TrafficChart),
    { ssr: false }
);

export default function DashboardPage() {
    const [timeRange, setTimeRange] = useState('month');

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200 sticky top-0 z-10 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                Dashboard
                            </h1>
                            <p className="text-gray-600 mt-1">Welcome back! Here's your overview</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <select
                                value={timeRange}
                                onChange={(e) => setTimeRange(e.target.value)}
                                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none bg-white"
                            >
                                <option value="week">Last Week</option>
                                <option value="month">Last Month</option>
                                <option value="year">Last Year</option>
                            </select>
                            <button className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                                Export Data
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {/* Total Revenue Card */}
                    <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-6 border border-gray-100 overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
                        <div className="relative">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl shadow-lg">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <span className="text-green-500 text-sm font-semibold flex items-center">
                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                    </svg>
                                    +12.5%
                                </span>
                            </div>
                            <h3 className="text-gray-600 text-sm font-medium mb-1">Total Revenue</h3>
                            <p className="text-3xl font-bold text-gray-900">$54,239</p>
                            <p className="text-xs text-gray-500 mt-2">Compared to last month</p>
                        </div>
                    </div>

                    {/* Total Orders Card */}
                    <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-6 border border-gray-100 overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
                        <div className="relative">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-lg">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                    </svg>
                                </div>
                                <span className="text-green-500 text-sm font-semibold flex items-center">
                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                    </svg>
                                    +8.2%
                                </span>
                            </div>
                            <h3 className="text-gray-600 text-sm font-medium mb-1">Total Orders</h3>
                            <p className="text-3xl font-bold text-gray-900">1,429</p>
                            <p className="text-xs text-gray-500 mt-2">Compared to last month</p>
                        </div>
                    </div>

                    {/* Active Users Card */}
                    <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-6 border border-gray-100 overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-500/10 to-rose-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
                        <div className="relative">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl shadow-lg">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </svg>
                                </div>
                                <span className="text-green-500 text-sm font-semibold flex items-center">
                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                    </svg>
                                    +15.3%
                                </span>
                            </div>
                            <h3 className="text-gray-600 text-sm font-medium mb-1">Active Users</h3>
                            <p className="text-3xl font-bold text-gray-900">8,549</p>
                            <p className="text-xs text-gray-500 mt-2">Compared to last month</p>
                        </div>
                    </div>

                    {/* Conversion Rate Card */}
                    <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-6 border border-gray-100 overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
                        <div className="relative">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl shadow-lg">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                </div>
                                <span className="text-red-500 text-sm font-semibold flex items-center">
                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                                    </svg>
                                    -2.4%
                                </span>
                            </div>
                            <h3 className="text-gray-600 text-sm font-medium mb-1">Conversion Rate</h3>
                            <p className="text-3xl font-bold text-gray-900">3.24%</p>
                            <p className="text-xs text-gray-500 mt-2">Compared to last month</p>
                        </div>
                    </div>
                </div>

                {/* Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    <RevenueChart />
                    <CategoryChart />
                </div>

                {/* Additional Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <ProfitChart />
                    <TrafficChart />
                </div>

                {/* Recent Activity Table */}
                <div className="mt-6 bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Transactions</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Transaction ID</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Customer</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Product</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    { id: '#TRX-001', customer: 'John Doe', product: 'Laptop Pro 15"', amount: '$1,299', status: 'Completed' },
                                    { id: '#TRX-002', customer: 'Jane Smith', product: 'Wireless Mouse', amount: '$29', status: 'Pending' },
                                    { id: '#TRX-003', customer: 'Bob Johnson', product: 'Keyboard RGB', amount: '$89', status: 'Completed' },
                                    { id: '#TRX-004', customer: 'Alice Brown', product: 'Monitor 27"', amount: '$399', status: 'Completed' },
                                    { id: '#TRX-005', customer: 'Charlie Wilson', product: 'USB-C Cable', amount: '$15', status: 'Cancelled' },
                                ].map((transaction, index) => (
                                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                        <td className="py-4 px-4 text-sm font-medium text-gray-900">{transaction.id}</td>
                                        <td className="py-4 px-4 text-sm text-gray-600">{transaction.customer}</td>
                                        <td className="py-4 px-4 text-sm text-gray-600">{transaction.product}</td>
                                        <td className="py-4 px-4 text-sm font-semibold text-gray-900">{transaction.amount}</td>
                                        <td className="py-4 px-4">
                                            <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${transaction.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                                transaction.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                                    'bg-red-100 text-red-700'
                                                }`}>
                                                {transaction.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}
