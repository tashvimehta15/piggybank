import { useEffect, useState } from 'react'
import axios from 'axios'
import {
    PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from 'recharts'
import {
    TrendingDown, TrendingUp, Wallet, Tag,
    Plus, Upload, CreditCard, CheckCircle, Circle, X
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const COLORS = ['#3b82f6', '#06b6d4', '#8b5cf6', '#22c55e', '#f59e0b', '#ef4444', '#ec4899']

export default function Overview() {
    const [overview, setOverview] = useState(null)
    const [summary, setSummary] = useState({})
    const [monthly, setMonthly] = useState([])
    const [recent, setRecent] = useState([])
    const [loading, setLoading] = useState(true)
    const [showWelcome, setShowWelcome] = useState(false)
    const [checklist, setChecklist] = useState({
        addedCard: false,
        addedTransaction: false,
        categorized: false
    })
    const navigate = useNavigate()
    const token = localStorage.getItem('token')

    const dismissWelcome = () => {
        setShowWelcome(false)
        localStorage.setItem('pb_welcome_dismissed', 'true')
    }

    useEffect(() => {
        const headers = { Authorization: `Bearer ${token}` }
        Promise.all([
            axios.get('http://127.0.0.1:5000/api/overview', { headers }),
            axios.get('http://127.0.0.1:5000/api/summary', { headers }),
            axios.get('http://127.0.0.1:5000/api/monthly-summary', { headers }),
            axios.get('http://127.0.0.1:5000/api/transactions', { headers }),
        ]).then(([ov, sum, mon, trans]) => {
            setOverview(ov.data)
            setSummary(sum.data)
            setMonthly(mon.data)
            setRecent(trans.data.slice(0, 5))

            const hasTransactions = trans.data.length > 0
            const hasCategorized = Object.keys(sum.data).length > 0
            const isNewUser = !hasTransactions
            const dismissed = localStorage.getItem('pb_welcome_dismissed') === 'true'

            if (isNewUser && !dismissed) setShowWelcome(true)

            setChecklist({
                addedCard: localStorage.getItem('pb_added_card') === 'true',
                addedTransaction: hasTransactions,
                categorized: hasCategorized
            })

            setLoading(false)
        }).catch(() => setLoading(false))
    }, [])

    const donutData = Object.entries(summary).map(([name, value]) => ({
        name, value: Math.abs(value)
    }))

    const allDone = checklist.addedCard && checklist.addedTransaction && checklist.categorized

    const statCards = [
        {
            label: 'Total Spent',
            value: `$${overview?.total_spent?.toFixed(2) || '0.00'}`,
            icon: TrendingDown, color: '#ef4444', bg: 'rgba(254,242,242,0.8)'
        },
        {
            label: 'Total Income',
            value: `$${overview?.total_income?.toFixed(2) || '0.00'}`,
            icon: TrendingUp, color: '#22c55e', bg: 'rgba(240,253,244,0.8)'
        },
        {
            label: 'Net Balance',
            value: `$${overview?.net_balance?.toFixed(2) || '0.00'}`,
            icon: Wallet, color: '#3b82f6', bg: 'rgba(239,246,255,0.8)'
        },
        {
            label: 'Top Category',
            value: overview?.top_category || 'N/A',
            icon: Tag, color: '#8b5cf6', bg: 'rgba(245,243,255,0.8)'
        },
    ]

    if (loading) return (
        <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            height: '400px', color: '#64748b', fontSize: '14px'
        }}>
            Loading your data...
        </div>
    )

    return (
        <div>

            {/* Welcome Modal */}
            {showWelcome && (
                <div style={{
                    position: 'fixed', inset: 0,
                    background: 'rgba(15,23,42,0.6)',
                    backdropFilter: 'blur(4px)',
                    zIndex: 1000,
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                    <div className="glass-card" style={{
                        maxWidth: '480px', width: '90%',
                        padding: '40px', position: 'relative'
                    }}>
                        <button
                            onClick={dismissWelcome}
                            style={{
                                position: 'absolute', top: '16px', right: '16px',
                                background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8'
                            }}
                        >
                            <X size={20} />
                        </button>

                        <div style={{
                            width: '48px', height: '48px', background: '#eff6ff',
                            borderRadius: '12px', display: 'flex', alignItems: 'center',
                            justifyContent: 'center', marginBottom: '20px'
                        }}>
                            <Wallet size={24} color="#3b82f6" />
                        </div>

                        <h2 style={{
                            fontSize: '22px', fontWeight: '800', color: '#0f172a',
                            marginBottom: '8px', letterSpacing: '-0.5px'
                        }}>
                            Welcome to Piggybank!
                        </h2>
                        <p style={{
                            color: '#64748b', fontSize: '14px',
                            lineHeight: '1.7', marginBottom: '28px'
                        }}>
                            Let's get you set up. Complete these steps to get the most out of your dashboard.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
                            {[
                                {
                                    label: 'Add your first card',
                                    desc: 'Track spending per card',
                                    done: checklist.addedCard,
                                    to: '/dashboard/cards'
                                },
                                {
                                    label: 'Add a transaction',
                                    desc: 'Upload a statement or add manually',
                                    done: checklist.addedTransaction,
                                    to: '/dashboard/transactions'
                                },
                                {
                                    label: 'View your spending summary',
                                    desc: 'See your categories come to life',
                                    done: checklist.categorized,
                                    to: '/dashboard/analytics'
                                },
                            ].map(step => (
                                <div
                                    key={step.label}
                                    onClick={() => { dismissWelcome(); navigate(step.to) }}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: '14px',
                                        padding: '14px 16px', borderRadius: '10px', cursor: 'pointer',
                                        background: step.done ? 'rgba(240,253,244,0.8)' : 'rgba(248,250,252,0.8)',
                                        border: `1px solid ${step.done ? '#bbf7d0' : '#e2e8f0'}`,
                                        transition: 'all 0.15s'
                                    }}
                                >
                                    {step.done
                                        ? <CheckCircle size={20} color="#22c55e" />
                                        : <Circle size={20} color="#cbd5e1" />}
                                    <div>
                                        <p style={{
                                            fontSize: '14px', fontWeight: '600',
                                            color: step.done ? '#15803d' : '#0f172a'
                                        }}>{step.label}</p>
                                        <p style={{ fontSize: '12px', color: '#94a3b8' }}>{step.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={dismissWelcome}
                            style={{
                                width: '100%', padding: '12px', borderRadius: '8px',
                                background: '#3b82f6', color: 'white', fontWeight: '600',
                                fontSize: '14px', border: 'none', cursor: 'pointer'
                            }}
                        >
                            Get started →
                        </button>
                    </div>
                </div>
            )}

            {/* Header */}
            <div style={{ marginBottom: '24px' }}>
                <h1 style={{
                    fontSize: '22px', fontWeight: '800',
                    color: '#0f172a', letterSpacing: '-0.5px'
                }}>Overview</h1>
                <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>
                    Your financial summary at a glance
                </p>
            </div>

            {/* Onboarding checklist */}
            {!allDone && (
                <div className="glass-card" style={{ marginBottom: '24px' }}>
                    <div style={{
                        display: 'flex', justifyContent: 'space-between',
                        alignItems: 'center', marginBottom: '14px'
                    }}>
                        <h2 style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a' }}>
                            Getting started
                        </h2>
                        <span style={{ fontSize: '12px', color: '#94a3b8' }}>
                            {Object.values(checklist).filter(Boolean).length} of 3 done
                        </span>
                    </div>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        {[
                            { label: 'Add a card', done: checklist.addedCard, icon: CreditCard, to: '/dashboard/cards' },
                            { label: 'Add transaction', done: checklist.addedTransaction, icon: Plus, to: '/dashboard/transactions' },
                            { label: 'View analytics', done: checklist.categorized, icon: Tag, to: '/dashboard/analytics' },
                        ].map(step => (
                            <button
                                key={step.label}
                                onClick={() => navigate(step.to)}
                                style={{
                                    flex: 1, display: 'flex', alignItems: 'center', gap: '8px',
                                    padding: '10px 14px', borderRadius: '8px', border: 'none',
                                    background: step.done ? 'rgba(240,253,244,0.9)' : 'rgba(239,246,255,0.9)',
                                    cursor: 'pointer',
                                    color: step.done ? '#15803d' : '#1d4ed8',
                                    fontFamily: 'inherit'
                                }}
                            >
                                {step.done
                                    ? <CheckCircle size={16} />
                                    : <step.icon size={16} />}
                                <span style={{ fontSize: '13px', fontWeight: '600' }}>{step.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Summary cards */}
            <div style={{
                display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '16px', marginBottom: '24px'
            }}>
                {statCards.map(({ label, value, icon: Icon, color, bg }) => (
                    <div key={label} className="glass-card" style={{ padding: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <p style={{
                                    fontSize: '11px', color: '#64748b', fontWeight: '700',
                                    marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px'
                                }}>
                                    {label}
                                </p>
                                <p style={{
                                    fontSize: '24px', fontWeight: '800',
                                    color: '#0f172a', letterSpacing: '-1px'
                                }}>
                                    {value}
                                </p>
                            </div>
                            <div style={{
                                width: '40px', height: '40px', borderRadius: '10px',
                                background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                <Icon size={20} color={color} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts row */}
            <div style={{
                display: 'grid', gridTemplateColumns: '1fr 1fr',
                gap: '16px', marginBottom: '24px'
            }}>

                {/* Donut chart */}
                <div className="glass-card">
                    <h2 style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a', marginBottom: '16px' }}>
                        Spending by Category
                    </h2>
                    {donutData.length === 0 ? (
                        <div style={{
                            height: '200px', display: 'flex', alignItems: 'center',
                            justifyContent: 'center', color: '#94a3b8', fontSize: '14px'
                        }}>
                            No expense data yet
                        </div>
                    ) : (
                        <>
                            <ResponsiveContainer width="100%" height={200}>
                                <PieChart>
                                    <Pie
                                        data={donutData} cx="50%" cy="50%"
                                        innerRadius={55} outerRadius={85}
                                        paddingAngle={3} dataKey="value"
                                    >
                                        {donutData.map((_, i) => (
                                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip formatter={(v) => `$${v.toFixed(2)}`} />
                                </PieChart>
                            </ResponsiveContainer>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                                {donutData.map((item, i) => (
                                    <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                        <div style={{
                                            width: '8px', height: '8px', borderRadius: '50%',
                                            background: COLORS[i % COLORS.length]
                                        }} />
                                        <span style={{ fontSize: '11px', color: '#64748b' }}>{item.name}</span>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>

                {/* Bar chart */}
                <div className="glass-card">
                    <h2 style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a', marginBottom: '16px' }}>
                        Income vs Expenses
                    </h2>
                    {monthly.length === 0 ? (
                        <div style={{
                            height: '200px', display: 'flex', alignItems: 'center',
                            justifyContent: 'center', color: '#94a3b8', fontSize: '14px'
                        }}>
                            No monthly data yet
                        </div>
                    ) : (
                        <ResponsiveContainer width="100%" height={220}>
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
                    )}
                </div>
            </div>

            {/* Recent transactions + Quick actions */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' }}>

                {/* Recent transactions */}
                <div className="glass-card">
                    <div style={{
                        display: 'flex', justifyContent: 'space-between',
                        alignItems: 'center', marginBottom: '16px'
                    }}>
                        <h2 style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a' }}>
                            Recent Transactions
                        </h2>
                        <button
                            onClick={() => navigate('/dashboard/transactions')}
                            style={{
                                fontSize: '13px', color: '#3b82f6', background: 'none',
                                border: 'none', cursor: 'pointer', fontWeight: '600'
                            }}
                        >
                            View all →
                        </button>
                    </div>
                    {recent.length === 0 ? (
                        <div style={{ padding: '32px', textAlign: 'center', color: '#94a3b8', fontSize: '14px' }}>
                            No transactions yet. Add one to get started.
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {recent.map(t => (
                                <div key={t.id} style={{
                                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                    padding: '12px', background: 'rgba(248,250,252,0.8)', borderRadius: '8px'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div style={{
                                            width: '36px', height: '36px', borderRadius: '8px',
                                            background: t.amount < 0 ? 'rgba(254,242,242,0.9)' : 'rgba(240,253,244,0.9)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontSize: '14px', fontWeight: '700',
                                            color: t.amount < 0 ? '#ef4444' : '#22c55e'
                                        }}>
                                            {t.amount < 0 ? '↓' : '↑'}
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>
                                                {t.description}
                                            </p>
                                            <p style={{ fontSize: '12px', color: '#94a3b8' }}>
                                                {t.category} · {t.date}
                                            </p>
                                        </div>
                                    </div>
                                    <span style={{
                                        fontSize: '14px', fontWeight: '700',
                                        color: t.amount < 0 ? '#ef4444' : '#22c55e'
                                    }}>
                                        {t.amount < 0 ? '-' : '+'}${Math.abs(t.amount).toFixed(2)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Quick actions */}
                <div className="glass-card">
                    <h2 style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a', marginBottom: '16px' }}>
                        Quick Actions
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {[
                            { label: 'Add Transaction', icon: Plus, color: '#3b82f6', bg: 'rgba(239,246,255,0.9)', to: '/dashboard/transactions' },
                            { label: 'Upload Statement', icon: Upload, color: '#22c55e', bg: 'rgba(240,253,244,0.9)', to: '/dashboard/transactions' },
                            { label: 'Manage Cards', icon: CreditCard, color: '#8b5cf6', bg: 'rgba(245,243,255,0.9)', to: '/dashboard/cards' },
                        ].map(({ label, icon: Icon, color, bg, to }) => (
                            <button
                                key={label}
                                onClick={() => navigate(to)}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: '12px',
                                    padding: '14px', borderRadius: '8px',
                                    border: '1px solid rgba(226,232,240,0.6)',
                                    background: 'rgba(255,255,255,0.6)',
                                    cursor: 'pointer', textAlign: 'left', width: '100%',
                                    transition: 'all 0.15s', fontFamily: 'inherit'
                                }}
                            >
                                <div style={{
                                    width: '36px', height: '36px', borderRadius: '8px',
                                    background: bg, display: 'flex', alignItems: 'center',
                                    justifyContent: 'center', flexShrink: 0
                                }}>
                                    <Icon size={18} color={color} />
                                </div>
                                <span style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>
                                    {label}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}