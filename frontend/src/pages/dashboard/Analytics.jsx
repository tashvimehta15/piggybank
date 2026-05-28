import { useEffect, useState } from 'react'
import axios from 'axios'
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
    PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line
} from 'recharts'

const COLORS = ['#3b82f6', '#06b6d4', '#8b5cf6', '#22c55e', '#f59e0b', '#ef4444', '#ec4899']

export default function Analytics() {
    const [summary, setSummary] = useState({})
    const [monthly, setMonthly] = useState([])
    const [loading, setLoading] = useState(true)
    const token = localStorage.getItem('token')

    useEffect(() => {
        const headers = { Authorization: `Bearer ${token}` }
        Promise.all([
            axios.get('http://127.0.0.1:5000/api/summary', { headers }),
            axios.get('http://127.0.0.1:5000/api/monthly-summary', { headers }),
        ]).then(([sum, mon]) => {
            setSummary(sum.data)
            setMonthly(mon.data)
            setLoading(false)
        }).catch(() => setLoading(false))
    }, [])

    const donutData = Object.entries(summary).map(([name, value]) => ({
        name, value: Math.abs(value)
    })).sort((a, b) => b.value - a.value)

    const totalSpent = donutData.reduce((sum, d) => sum + d.value, 0)

    if (loading) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '400px', color: '#64748b' }}>
            Loading analytics...
        </div>
    )

    const isEmpty = donutData.length === 0 && monthly.length === 0

    return (
        <div>
            {/* Header */}
            <div style={{ marginBottom: '24px' }}>
                <h1 style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a', letterSpacing: '-0.5px' }}>Analytics</h1>
                <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>
                    Visualize your spending patterns and trends
                </p>
            </div>

            {isEmpty ? (
                <div className="glass-card" style={{ padding: '64px', textAlign: 'center' }}>
                    <div style={{ fontSize: '48px', marginBottom: '16px' }}>📊</div>
                    <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>
                        No data yet
                    </h2>
                    <p style={{ color: '#64748b', fontSize: '14px' }}>
                        Add transactions or upload a statement to see your analytics.
                    </p>
                </div>
            ) : (
                <>
                    {/* Monthly line chart */}
                    {monthly.length > 0 && (
                        <div className="glass-card" style={{ marginBottom: '20px' }}>
                            <h2 style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a', marginBottom: '4px' }}>
                                Monthly Spending Trend
                            </h2>
                            <p style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '20px' }}>
                                Income vs expenses over time
                            </p>
                            <ResponsiveContainer width="100%" height={260}>
                                <LineChart data={monthly}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                                    <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                                    <Tooltip formatter={(v) => `$${v.toFixed(2)}`} />
                                    <Legend />
                                    <Line type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={2} dot={{ r: 4 }} name="Income" />
                                    <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} name="Expenses" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    )}

                    {/* Donut + Bar side by side */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>

                        {/* Donut */}
                        {donutData.length > 0 && (
                            <div className="glass-card">
                                <h2 style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a', marginBottom: '4px' }}>
                                    Spending by Category
                                </h2>
                                <p style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '16px' }}>
                                    Total: ${totalSpent.toFixed(2)}
                                </p>
                                <ResponsiveContainer width="100%" height={220}>
                                    <PieChart>
                                        <Pie data={donutData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
                                            {donutData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                                        </Pie>
                                        <Tooltip formatter={(v) => `$${v.toFixed(2)}`} />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                                    {donutData.map((item, i) => (
                                        <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: COLORS[i % COLORS.length] }} />
                                                <span style={{ fontSize: '13px', color: '#374151' }}>{item.name}</span>
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <span style={{ fontSize: '13px', fontWeight: '600', color: '#0f172a' }}>${item.value.toFixed(2)}</span>
                                                <span style={{ fontSize: '11px', color: '#94a3b8' }}>
                                                    {((item.value / totalSpent) * 100).toFixed(0)}%
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Bar chart */}
                        {monthly.length > 0 && (
                            <div className="glass-card">
                                <h2 style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a', marginBottom: '4px' }}>
                                    Monthly Comparison
                                </h2>
                                <p style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '16px' }}>
                                    Side by side income vs spending
                                </p>
                                <ResponsiveContainer width="100%" height={280}>
                                    <BarChart data={monthly}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                                        <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                                        <Tooltip formatter={(v) => `$${v.toFixed(2)}`} />
                                        <Legend />
                                        <Bar dataKey="income" fill="#22c55e" radius={[4, 4, 0, 0]} name="Income" />
                                        <Bar dataKey="expenses" fill="#ef4444" radius={[4, 4, 0, 0]} name="Expenses" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        )}
                    </div>

                    {/* Top categories ranked */}
                    {donutData.length > 0 && (
                        <div className="glass-card">
                            <h2 style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a', marginBottom: '4px' }}>
                                Top Spending Categories
                            </h2>
                            <p style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '20px' }}>
                                Ranked by total amount spent
                            </p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                {donutData.map((item, i) => (
                                    <div key={item.name}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <span style={{ fontSize: '12px', fontWeight: '700', color: '#94a3b8', width: '20px' }}>
                                                    #{i + 1}
                                                </span>
                                                <span style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>{item.name}</span>
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                <span style={{ fontSize: '13px', fontWeight: '700', color: '#0f172a' }}>
                                                    ${item.value.toFixed(2)}
                                                </span>
                                                <span style={{ fontSize: '12px', color: '#94a3b8', width: '36px', textAlign: 'right' }}>
                                                    {((item.value / totalSpent) * 100).toFixed(0)}%
                                                </span>
                                            </div>
                                        </div>
                                        <div style={{ height: '6px', background: 'rgba(226,232,240,0.8)', borderRadius: '3px', overflow: 'hidden' }}>
                                            <div style={{
                                                height: '100%', borderRadius: '3px',
                                                background: COLORS[i % COLORS.length],
                                                width: `${(item.value / totalSpent) * 100}%`,
                                                transition: 'width 0.6s ease'
                                            }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    )
}