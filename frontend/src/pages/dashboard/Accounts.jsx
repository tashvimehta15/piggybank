import { useEffect, useState } from 'react'
import axios from 'axios'
import { Plus, Wallet, Trash2, X, TrendingUp, TrendingDown } from 'lucide-react'

const ACCOUNT_TYPES = ['Checking', 'Savings', 'Investment', 'Money Market', 'CD']
const CURRENCIES = ['USD', 'GBP', 'EUR', 'INR', 'CAD', 'AUD', 'SGD', 'AED']
const ACCOUNT_COLORS = [
    { label: 'Blue', value: '#3b82f6' },
    { label: 'Green', value: '#22c55e' },
    { label: 'Purple', value: '#8b5cf6' },
    { label: 'Teal', value: '#06b6d4' },
    { label: 'Navy', value: '#0f172a' },
    { label: 'Orange', value: '#f59e0b' },
]

export default function Accounts() {
    const [accounts, setAccounts] = useState([])
    const [showModal, setShowModal] = useState(false)
    const [form, setForm] = useState({
        name: '', bank: '', type: 'Checking',
        currency: 'USD', balance: '', color: '#3b82f6'
    })
    const [formError, setFormError] = useState('')
    const [adding, setAdding] = useState(false)

    const totalBalance = accounts.reduce((sum, a) => sum + a.balance, 0)

    const handleAdd = async () => {
        if (!form.name || !form.bank || !form.balance) {
            setFormError('Name, bank and balance are required')
            return
        }
        setAdding(true)
        setFormError('')
        try {
            const newAccount = {
                id: Date.now(),
                name: form.name,
                bank: form.bank,
                type: form.type,
                currency: form.currency,
                balance: parseFloat(form.balance),
                color: form.color,
                lastUpdated: new Date().toISOString().split('T')[0]
            }
            setAccounts([...accounts, newAccount])
            setForm({ name: '', bank: '', type: 'Checking', currency: 'USD', balance: '', color: '#3b82f6' })
            setShowModal(false)
        } catch {
            setFormError('Failed to add account')
        } finally {
            setAdding(false)
        }
    }

    const handleDelete = (id) => {
        if (!confirm('Delete this account?')) return
        setAccounts(accounts.filter(a => a.id !== id))
    }

    const inputStyle = {
        width: '100%', padding: '10px 14px', borderRadius: '8px',
        border: '1px solid #e2e8f0', fontSize: '14px', color: '#0f172a',
        background: 'rgba(255,255,255,0.8)', outline: 'none', fontFamily: 'inherit'
    }

    const labelStyle = {
        fontSize: '13px', fontWeight: '600', color: '#374151',
        display: 'block', marginBottom: '6px'
    }

    return (
        <div>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                    <h1 style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a', letterSpacing: '-0.5px' }}>Accounts</h1>
                    <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>
                        {accounts.length} account{accounts.length !== 1 ? 's' : ''} · Total balance ${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    style={{
                        display: 'flex', alignItems: 'center', gap: '6px',
                        padding: '10px 18px', borderRadius: '8px', border: 'none',
                        background: '#3b82f6', color: 'white', fontWeight: '600',
                        fontSize: '14px', cursor: 'pointer', fontFamily: 'inherit'
                    }}
                >
                    <Plus size={16} /> Add Account
                </button>
            </div>

            {/* Total balance card */}
            {accounts.length > 0 && (
                <div className="glass-card" style={{
                    marginBottom: '20px', padding: '24px',
                    background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))'
                }}>
                    <p style={{ fontSize: '12px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>
                        Total Net Worth
                    </p>
                    <p style={{ fontSize: '40px', fontWeight: '800', color: '#0f172a', letterSpacing: '-2px' }}>
                        ${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </p>
                    <p style={{ fontSize: '13px', color: '#64748b', marginTop: '8px' }}>
                        Across {accounts.length} account{accounts.length !== 1 ? 's' : ''}
                    </p>
                </div>
            )}

            {/* Empty state */}
            {accounts.length === 0 && (
                <div className="glass-card" style={{ padding: '64px', textAlign: 'center' }}>
                    <div style={{
                        width: '64px', height: '64px', background: 'rgba(239,246,255,0.9)',
                        borderRadius: '16px', display: 'flex', alignItems: 'center',
                        justifyContent: 'center', margin: '0 auto 20px'
                    }}>
                        <Wallet size={32} color="#3b82f6" />
                    </div>
                    <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>
                        No accounts yet
                    </h2>
                    <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>
                        Add your bank accounts to track your total net worth.
                    </p>
                    <button
                        onClick={() => setShowModal(true)}
                        style={{
                            padding: '10px 24px', borderRadius: '8px', border: 'none',
                            background: '#3b82f6', color: 'white', fontWeight: '600',
                            fontSize: '14px', cursor: 'pointer', fontFamily: 'inherit'
                        }}
                    >
                        Add your first account
                    </button>
                </div>
            )}

            {/* Accounts grid */}
            {accounts.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                    {accounts.map(account => (
                        <div key={account.id} className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>

                            {/* Top color bar */}
                            <div style={{
                                height: '6px',
                                background: `linear-gradient(90deg, ${account.color}, ${account.color}80)`
                            }} />

                            <div style={{ padding: '20px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div style={{
                                            width: '40px', height: '40px', borderRadius: '10px',
                                            background: `${account.color}20`,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                                        }}>
                                            <Wallet size={20} color={account.color} />
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a' }}>{account.name}</p>
                                            <p style={{ fontSize: '12px', color: '#94a3b8' }}>{account.bank}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleDelete(account.id)}
                                        style={{
                                            padding: '6px', borderRadius: '6px', border: '1px solid #fecaca',
                                            background: 'rgba(254,242,242,0.9)', cursor: 'pointer', color: '#ef4444'
                                        }}
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>

                                {/* Balance */}
                                <div style={{ marginBottom: '16px' }}>
                                    <p style={{ fontSize: '11px', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>
                                        Balance
                                    </p>
                                    <p style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a', letterSpacing: '-1px' }}>
                                        {account.currency} {account.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                    </p>
                                </div>

                                {/* Meta */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '14px', borderTop: '1px solid rgba(226,232,240,0.6)' }}>
                                    <div>
                                        <p style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '2px' }}>Type</p>
                                        <span style={{
                                            display: 'inline-block', padding: '2px 8px', borderRadius: '20px',
                                            background: `${account.color}15`, color: account.color,
                                            fontSize: '12px', fontWeight: '600'
                                        }}>
                                            {account.type}
                                        </span>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <p style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '2px' }}>Last updated</p>
                                        <p style={{ fontSize: '12px', fontWeight: '600', color: '#374151' }}>{account.lastUpdated}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Add Account Modal */}
            {showModal && (
                <div style={{
                    position: 'fixed', inset: 0,
                    background: 'rgba(15,23,42,0.5)',
                    backdropFilter: 'blur(4px)',
                    zIndex: 1000,
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                    <div className="glass-card" style={{ width: '100%', maxWidth: '480px', padding: '32px', position: 'relative' }}>
                        <button
                            onClick={() => { setShowModal(false); setFormError('') }}
                            style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
                        >
                            <X size={20} />
                        </button>

                        <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a', marginBottom: '24px' }}>
                            Add Account
                        </h2>

                        {formError && (
                            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '10px 14px', marginBottom: '16px', color: '#dc2626', fontSize: '13px' }}>
                                {formError}
                            </div>
                        )}

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                            <div>
                                <label style={labelStyle}>Account name</label>
                                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Main Checking" style={inputStyle} />
                            </div>
                            <div>
                                <label style={labelStyle}>Bank</label>
                                <input value={form.bank} onChange={e => setForm({ ...form, bank: e.target.value })} placeholder="e.g. Chase" style={inputStyle} />
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                            <div>
                                <label style={labelStyle}>Account type</label>
                                <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} style={inputStyle}>
                                    {ACCOUNT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                                </select>
                            </div>
                            <div>
                                <label style={labelStyle}>Currency</label>
                                <select value={form.currency} onChange={e => setForm({ ...form, currency: e.target.value })} style={inputStyle}>
                                    {CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={labelStyle}>Current balance</label>
                            <input
                                type="number" value={form.balance}
                                onChange={e => setForm({ ...form, balance: e.target.value })}
                                placeholder="0.00" style={inputStyle}
                            />
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label style={labelStyle}>Color</label>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                {ACCOUNT_COLORS.map(c => (
                                    <button
                                        key={c.value}
                                        onClick={() => setForm({ ...form, color: c.value })}
                                        style={{
                                            width: '32px', height: '32px', borderRadius: '50%',
                                            background: c.value, border: form.color === c.value
                                                ? '3px solid #0f172a' : '3px solid transparent',
                                            cursor: 'pointer'
                                        }}
                                    />
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={handleAdd}
                            disabled={adding}
                            style={{
                                width: '100%', padding: '12px', borderRadius: '8px',
                                background: '#3b82f6', color: 'white', fontWeight: '600',
                                fontSize: '14px', border: 'none', cursor: 'pointer',
                                opacity: adding ? 0.7 : 1, fontFamily: 'inherit'
                            }}
                        >
                            {adding ? 'Adding...' : 'Add Account'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}