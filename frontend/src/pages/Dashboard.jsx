import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
    const [transactions, setTransactions] = useState([])
    const [summary, setSummary] = useState({})
    const [error, setError] = useState('')
    const [form, setForm] = useState({ date: '', description: '', amount: '', category: '' })
    const navigate = useNavigate()
    const token = localStorage.getItem('token')

    const fetchTransactions = () => {
        axios.get('http://127.0.0.1:5000/api/transactions', {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(res => setTransactions(res.data))
            .catch(() => setError('Could not load transactions'))
    }

    const fetchSummary = () => {
        axios.get('http://127.0.0.1:5000/api/summary', {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(res => setSummary(res.data))
            .catch(() => { })
    }

    useEffect(() => {
        if (!token) { navigate('/login'); return }
        fetchTransactions()
        fetchSummary()
    }, [])

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

    const handleAddTransaction = async () => {
        if (!form.date || !form.description || !form.amount || !form.category) {
            setError('All fields are required')
            return
        }
        try {
            await axios.post('http://127.0.0.1:5000/api/transactions', {
                ...form,
                amount: parseFloat(form.amount)
            }, {
                headers: { Authorization: `Bearer ${token}` }
            })
            setForm({ date: '', description: '', amount: '', category: '' })
            setError('')
            fetchTransactions()
            fetchSummary()
        } catch {
            setError('Could not save transaction')
        }
    }

    const handleLogout = () => {
        localStorage.removeItem('token')
        navigate('/login')
    }

    const inputStyle = {
        padding: '8px', borderRadius: '6px',
        border: '1px solid #ccc', fontSize: '14px'
    }

    return (
        <div style={{ maxWidth: '750px', margin: '40px auto', fontFamily: 'sans-serif', padding: '0 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1>🐷 Piggybank</h1>
                <button onClick={handleLogout} style={{ padding: '8px 16px', cursor: 'pointer' }}>Log out</button>
            </div>

            {/* Spending Summary */}
            {Object.keys(summary).length > 0 && (
                <div style={{ marginBottom: '30px' }}>
                    <h2>Monthly Summary</h2>
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        {Object.entries(summary).map(([category, amount]) => (
                            <div key={category} style={{ background: '#fff3f3', borderRadius: '8px', padding: '12px 20px', minWidth: '120px' }}>
                                <div style={{ fontSize: '12px', color: '#888' }}>{category}</div>
                                <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#ff6b6b' }}>${Math.abs(amount).toFixed(2)}</div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Add Transaction Form */}
            <h2>Add Transaction</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '30px' }}>
                <input name="date" type="date" value={form.date} onChange={handleChange} style={inputStyle} />
                <input name="description" placeholder="Description" value={form.description} onChange={handleChange} style={{ ...inputStyle, flex: 1 }} />
                <input name="amount" type="number" placeholder="Amount (- for expense)" value={form.amount} onChange={handleChange} style={{ ...inputStyle, width: '140px' }} />
                <select name="category" value={form.category} onChange={handleChange} style={inputStyle}>
                    <option value="">Category</option>
                    <option value="Groceries">Groceries</option>
                    <option value="Transport">Transport</option>
                    <option value="Subscriptions">Subscriptions</option>
                    <option value="Dining">Dining</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Income">Income</option>
                    <option value="Other">Other</option>
                </select>
                <button onClick={handleAddTransaction} style={{ padding: '8px 16px', background: '#ff6b6b', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
                    Add
                </button>
            </div>

            {/* Transactions Table */}
            <h2>Your Transactions</h2>
            {transactions.length === 0 ? (
                <p>No transactions yet.</p>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid #ccc' }}>
                            <th style={{ textAlign: 'left', padding: '8px' }}>Date</th>
                            <th style={{ textAlign: 'left', padding: '8px' }}>Description</th>
                            <th style={{ textAlign: 'left', padding: '8px' }}>Category</th>
                            <th style={{ textAlign: 'right', padding: '8px' }}>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.map(t => (
                            <tr key={t.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '8px' }}>{t.date}</td>
                                <td style={{ padding: '8px' }}>{t.description}</td>
                                <td style={{ padding: '8px' }}>{t.category}</td>
                                <td style={{ padding: '8px', textAlign: 'right', color: t.amount < 0 ? 'red' : 'green' }}>
                                    {t.amount < 0 ? '-' : '+'}${Math.abs(t.amount).toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    )
}

export default Dashboard