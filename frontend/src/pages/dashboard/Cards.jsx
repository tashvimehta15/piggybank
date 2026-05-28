import { useEffect, useState } from 'react'
import axios from 'axios'
import { Plus, CreditCard, Trash2, X, Upload } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const CARD_COLORS = [
    { label: 'Blue', value: '#3b82f6' },
    { label: 'Purple', value: '#8b5cf6' },
    { label: 'Green', value: '#22c55e' },
    { label: 'Red', value: '#ef4444' },
    { label: 'Navy', value: '#0f172a' },
    { label: 'Teal', value: '#06b6d4' },
]

export default function Cards() {
    const [cards, setCards] = useState([])
    const [loading, setLoading] = useState(true)
    const [showModal, setShowModal] = useState(false)
    const [form, setForm] = useState({
        name: '', bank: '', card_type: 'credit',
        last_four: '', color: '#3b82f6'
    })
    const [formError, setFormError] = useState('')
    const [adding, setAdding] = useState(false)
    const token = localStorage.getItem('token')
    const navigate = useNavigate()

    const fetchCards = () => {
        axios.get('http://127.0.0.1:5000/api/cards', {
            headers: { Authorization: `Bearer ${token}` }
        }).then(res => {
            setCards(res.data)
            setLoading(false)
        }).catch(() => setLoading(false))
    }

    useEffect(() => { fetchCards() }, [])

    const handleAdd = async () => {
        if (!form.name || !form.bank) {
            setFormError('Card name and bank are required')
            return
        }
        if (form.last_four && form.last_four.length !== 4) {
            setFormError('Last 4 digits must be exactly 4 numbers')
            return
        }
        setAdding(true)
        setFormError('')
        try {
            await axios.post('http://127.0.0.1:5000/api/cards', form, {
                headers: { Authorization: `Bearer ${token}` }
            })
            localStorage.setItem('pb_added_card', 'true')
            setForm({ name: '', bank: '', card_type: 'credit', last_four: '', color: '#3b82f6' })
            setShowModal(false)
            fetchCards()
        } catch (err) {
            setFormError(err.response?.data?.error || 'Failed to add card')
        } finally {
            setAdding(false)
        }
    }

    const handleDelete = async (id) => {
        if (!confirm('Delete this card?')) return
        try {
            await axios.delete(`http://127.0.0.1:5000/api/cards/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            })
            fetchCards()
        } catch { }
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
                    <h1 style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a', letterSpacing: '-0.5px' }}>Cards</h1>
                    <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>
                        {cards.length} card{cards.length !== 1 ? 's' : ''} added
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
                    <Plus size={16} /> Add Card
                </button>
            </div>

            {/* Empty state */}
            {!loading && cards.length === 0 && (
                <div className="glass-card" style={{ padding: '64px', textAlign: 'center' }}>
                    <div style={{
                        width: '64px', height: '64px', background: 'rgba(239,246,255,0.9)',
                        borderRadius: '16px', display: 'flex', alignItems: 'center',
                        justifyContent: 'center', margin: '0 auto 20px'
                    }}>
                        <CreditCard size={32} color="#3b82f6" />
                    </div>
                    <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>
                        No cards yet
                    </h2>
                    <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>
                        Add your credit and debit cards to track spending per card.
                    </p>
                    <button
                        onClick={() => setShowModal(true)}
                        style={{
                            padding: '10px 24px', borderRadius: '8px', border: 'none',
                            background: '#3b82f6', color: 'white', fontWeight: '600',
                            fontSize: '14px', cursor: 'pointer', fontFamily: 'inherit'
                        }}
                    >
                        Add your first card
                    </button>
                </div>
            )}

            {/* Cards grid */}
            {cards.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                    {cards.map(card => (
                        <div key={card.id} className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>

                            {/* Card visual */}
                            <div style={{
                                background: `linear-gradient(135deg, ${card.color}, ${card.color}cc)`,
                                padding: '24px', position: 'relative', minHeight: '160px',
                                display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
                            }}>
                                {/* Decorative circles */}
                                <div style={{
                                    position: 'absolute', top: '-20px', right: '-20px',
                                    width: '120px', height: '120px', borderRadius: '50%',
                                    background: 'rgba(255,255,255,0.1)'
                                }} />
                                <div style={{
                                    position: 'absolute', bottom: '-30px', right: '40px',
                                    width: '80px', height: '80px', borderRadius: '50%',
                                    background: 'rgba(255,255,255,0.08)'
                                }} />

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div>
                                        <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>
                                            {card.bank}
                                        </p>
                                        <p style={{ fontSize: '16px', fontWeight: '700', color: 'white' }}>{card.name}</p>
                                    </div>
                                    <div style={{
                                        background: 'rgba(255,255,255,0.2)', borderRadius: '8px',
                                        padding: '6px 10px', fontSize: '11px', fontWeight: '700',
                                        color: 'white', textTransform: 'uppercase'
                                    }}>
                                        {card.card_type}
                                    </div>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                                    <p style={{ fontSize: '18px', fontWeight: '700', color: 'white', letterSpacing: '3px' }}>
                                        •••• •••• •••• {card.last_four || '••••'}
                                    </p>
                                    <CreditCard size={28} color="rgba(255,255,255,0.6)" />
                                </div>
                            </div>

                            {/* Card info */}
                            <div style={{ padding: '20px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                                    <div>
                                        <p style={{ fontSize: '11px', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>
                                            Total Spent
                                        </p>
                                        <p style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a', letterSpacing: '-1px' }}>
                                            ${card.total_spent.toFixed(2)}
                                        </p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <p style={{ fontSize: '11px', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>
                                            Transactions
                                        </p>
                                        <p style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a', letterSpacing: '-1px' }}>
                                            {card.transaction_count}
                                        </p>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button
                                        onClick={() => navigate('/dashboard/transactions')}
                                        style={{
                                            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            gap: '6px', padding: '9px', borderRadius: '8px',
                                            border: '1px solid #e2e8f0', background: 'rgba(248,250,252,0.9)',
                                            cursor: 'pointer', fontSize: '13px', fontWeight: '600',
                                            color: '#374151', fontFamily: 'inherit'
                                        }}
                                    >
                                        <Upload size={14} /> Upload Statement
                                    </button>
                                    <button
                                        onClick={() => handleDelete(card.id)}
                                        style={{
                                            padding: '9px 12px', borderRadius: '8px',
                                            border: '1px solid #fecaca', background: 'rgba(254,242,242,0.9)',
                                            cursor: 'pointer', color: '#ef4444', fontFamily: 'inherit'
                                        }}
                                    >
                                        <Trash2 size={15} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Add Card Modal */}
            {showModal && (
                <div style={{
                    position: 'fixed', inset: 0,
                    background: 'rgba(15,23,42,0.5)',
                    backdropFilter: 'blur(4px)',
                    zIndex: 1000,
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                    <div className="glass-card" style={{ width: '100%', maxWidth: '460px', padding: '32px', position: 'relative' }}>
                        <button
                            onClick={() => { setShowModal(false); setFormError('') }}
                            style={{
                                position: 'absolute', top: '16px', right: '16px',
                                background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8'
                            }}
                        >
                            <X size={20} />
                        </button>

                        <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a', marginBottom: '24px' }}>
                            Add New Card
                        </h2>

                        {formError && (
                            <div style={{
                                background: '#fef2f2', border: '1px solid #fecaca',
                                borderRadius: '8px', padding: '10px 14px', marginBottom: '16px',
                                color: '#dc2626', fontSize: '13px'
                            }}>{formError}</div>
                        )}

                        <div style={{ marginBottom: '16px' }}>
                            <label style={labelStyle}>Card name</label>
                            <input
                                value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value })}
                                placeholder="e.g. Chase Sapphire, Amex Gold"
                                style={inputStyle}
                            />
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={labelStyle}>Bank</label>
                            <input
                                value={form.bank}
                                onChange={e => setForm({ ...form, bank: e.target.value })}
                                placeholder="e.g. Chase, Bank of America"
                                style={inputStyle}
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                            <div>
                                <label style={labelStyle}>Card type</label>
                                <select
                                    value={form.card_type}
                                    onChange={e => setForm({ ...form, card_type: e.target.value })}
                                    style={inputStyle}
                                >
                                    <option value="credit">Credit</option>
                                    <option value="debit">Debit</option>
                                    <option value="prepaid">Prepaid</option>
                                </select>
                            </div>
                            <div>
                                <label style={labelStyle}>Last 4 digits (optional)</label>
                                <input
                                    value={form.last_four}
                                    onChange={e => setForm({ ...form, last_four: e.target.value.slice(0, 4) })}
                                    placeholder="1234"
                                    maxLength={4}
                                    style={inputStyle}
                                />
                            </div>
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label style={labelStyle}>Card color</label>
                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                {CARD_COLORS.map(c => (
                                    <button
                                        key={c.value}
                                        onClick={() => setForm({ ...form, color: c.value })}
                                        style={{
                                            width: '32px', height: '32px', borderRadius: '50%',
                                            background: c.value, border: form.color === c.value
                                                ? '3px solid #0f172a' : '3px solid transparent',
                                            cursor: 'pointer', transition: 'all 0.15s'
                                        }}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Card preview */}
                        <div style={{
                            background: `linear-gradient(135deg, ${form.color}, ${form.color}cc)`,
                            borderRadius: '10px', padding: '16px 20px', marginBottom: '24px',
                            position: 'relative', overflow: 'hidden'
                        }}>
                            <div style={{ position: 'absolute', top: '-15px', right: '-15px', width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
                            <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)', marginBottom: '4px', fontWeight: '600' }}>
                                {form.bank || 'Bank Name'}
                            </p>
                            <p style={{ fontSize: '14px', fontWeight: '700', color: 'white', marginBottom: '12px' }}>
                                {form.name || 'Card Name'}
                            </p>
                            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.8)', letterSpacing: '2px' }}>
                                •••• •••• •••• {form.last_four || '••••'}
                            </p>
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
                            {adding ? 'Adding...' : 'Add Card'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}