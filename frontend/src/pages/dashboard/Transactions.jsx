import { useEffect, useState, useMemo } from 'react'
import axios from 'axios'
import { Plus, Upload, Search, X, Download, ChevronLeft, ChevronRight } from 'lucide-react'

const CATEGORIES = ['Groceries', 'Transport', 'Subscriptions', 'Dining', 'Shopping', 'Income', 'Housing', 'Health', 'Other']

export default function Transactions() {
    const [transactions, setTransactions] = useState([])
    const [loading, setLoading] = useState(true)
    const [showAddModal, setShowAddModal] = useState(false)
    const [showUploadModal, setShowUploadModal] = useState(false)
    const [search, setSearch] = useState('')
    const [filterCategory, setFilterCategory] = useState('')
    const [page, setPage] = useState(1)
    const [uploadFile, setUploadFile] = useState(null)
    const [uploadStatus, setUploadStatus] = useState('')
    const [uploading, setUploading] = useState(false)
    const [form, setForm] = useState({
        date: '', description: '', amount: '', category: 'auto', type: 'expense'
    })
    const [formError, setFormError] = useState('')
    const [adding, setAdding] = useState(false)
    const token = localStorage.getItem('token')
    const PER_PAGE = 10

    const fetchTransactions = () => {
        axios.get('http://127.0.0.1:5000/api/transactions', {
            headers: { Authorization: `Bearer ${token}` }
        }).then(res => {
            setTransactions(res.data)
            setLoading(false)
        })
    }

    useEffect(() => { fetchTransactions() }, [])

    const filtered = useMemo(() => {
        return transactions.filter(t => {
            const matchSearch = t.description.toLowerCase().includes(search.toLowerCase()) ||
                t.category.toLowerCase().includes(search.toLowerCase())
            const matchCategory = !filterCategory || t.category === filterCategory
            return matchSearch && matchCategory
        })
    }, [transactions, search, filterCategory])

    const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)
    const totalPages = Math.ceil(filtered.length / PER_PAGE)

    const handleAdd = async () => {
        if (!form.date || !form.description || !form.amount) {
            setFormError('Date, description and amount are required')
            return
        }
        setAdding(true)
        setFormError('')
        try {
            const amount = form.type === 'expense'
                ? -Math.abs(parseFloat(form.amount))
                : Math.abs(parseFloat(form.amount))

            await axios.post('http://127.0.0.1:5000/api/transactions', {
                date: form.date,
                description: form.description,
                amount,
                category: form.category
            }, { headers: { Authorization: `Bearer ${token}` } })

            setForm({ date: '', description: '', amount: '', category: 'auto', type: 'expense' })
            setShowAddModal(false)
            fetchTransactions()
        } catch {
            setFormError('Failed to add transaction')
        } finally {
            setAdding(false)
        }
    }

    const handleUpload = async () => {
        if (!uploadFile) return
        setUploading(true)
        setUploadStatus('')
        const formData = new FormData()
        formData.append('file', uploadFile)
        try {
            const res = await axios.post('http://127.0.0.1:5000/api/upload-statement', formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            })
            setUploadStatus(`✓ ${res.data.message}`)
            fetchTransactions()
            setTimeout(() => {
                setShowUploadModal(false)
                setUploadFile(null)
                setUploadStatus('')
            }, 2000)
        } catch (err) {
            setUploadStatus(`✗ ${err.response?.data?.error || 'Upload failed'}`)
        } finally {
            setUploading(false)
        }
    }

    const exportCSV = () => {
        const headers = ['Date', 'Description', 'Category', 'Amount']
        const rows = filtered.map(t => [t.date, t.description, t.category, t.amount])
        const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
        const blob = new Blob([csv], { type: 'text/csv' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'piggybank-transactions.csv'
        a.click()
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
                    <h1 style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a', letterSpacing: '-0.5px' }}>Transactions</h1>
                    <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>{transactions.length} total transactions</p>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={exportCSV} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '9px 16px', borderRadius: '8px', border: '1px solid #e2e8f0', background: 'rgba(255,255,255,0.8)', cursor: 'pointer', fontSize: '13px', fontWeight: '600', color: '#374151' }}>
                        <Download size={15} /> Export CSV
                    </button>
                    <button onClick={() => setShowUploadModal(true)} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '9px 16px', borderRadius: '8px', border: 'none', background: 'rgba(240,253,244,0.9)', cursor: 'pointer', fontSize: '13px', fontWeight: '600', color: '#15803d' }}>
                        <Upload size={15} /> Upload Statement
                    </button>
                    <button onClick={() => setShowAddModal(true)} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '9px 16px', borderRadius: '8px', border: 'none', background: '#3b82f6', cursor: 'pointer', fontSize: '13px', fontWeight: '600', color: 'white' }}>
                        <Plus size={15} /> Add Transaction
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="glass-card" style={{ marginBottom: '16px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{ position: 'relative', flex: 1 }}>
                    <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                    <input
                        value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
                        placeholder="Search transactions..."
                        style={{ ...inputStyle, paddingLeft: '36px' }}
                    />
                </div>
                <select
                    value={filterCategory} onChange={e => { setFilterCategory(e.target.value); setPage(1) }}
                    style={{ ...inputStyle, width: '180px' }}
                >
                    <option value="">All categories</option>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                {(search || filterCategory) && (
                    <button onClick={() => { setSearch(''); setFilterCategory(''); setPage(1) }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', display: 'flex', alignItems: 'center' }}>
                        <X size={16} />
                    </button>
                )}
            </div>

            {/* Table */}
            <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid rgba(226,232,240,0.8)' }}>
                            {['Date', 'Description', 'Category', 'Amount'].map(h => (
                                <th key={h} style={{ padding: '14px 20px', textAlign: h === 'Amount' ? 'right' : 'left', fontSize: '11px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={4} style={{ padding: '48px', textAlign: 'center', color: '#94a3b8' }}>Loading...</td></tr>
                        ) : paginated.length === 0 ? (
                            <tr><td colSpan={4} style={{ padding: '48px', textAlign: 'center', color: '#94a3b8' }}>
                                {search || filterCategory ? 'No transactions match your filters' : 'No transactions yet. Add one or upload a statement.'}
                            </td></tr>
                        ) : paginated.map((t, i) => (
                            <tr key={t.id} style={{ borderBottom: i < paginated.length - 1 ? '1px solid rgba(226,232,240,0.5)' : 'none', transition: 'background 0.1s' }}
                                onMouseEnter={e => e.currentTarget.style.background = 'rgba(248,250,252,0.8)'}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                            >
                                <td style={{ padding: '14px 20px', fontSize: '13px', color: '#64748b' }}>{t.date}</td>
                                <td style={{ padding: '14px 20px', fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>{t.description}</td>
                                <td style={{ padding: '14px 20px' }}>
                                    <span style={{
                                        display: 'inline-block', padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600',
                                        background: 'rgba(239,246,255,0.9)', color: '#3b82f6'
                                    }}>{t.category}</span>
                                </td>
                                <td style={{ padding: '14px 20px', textAlign: 'right', fontSize: '14px', fontWeight: '700', color: t.amount < 0 ? '#ef4444' : '#22c55e' }}>
                                    {t.amount < 0 ? '-' : '+'}${Math.abs(t.amount).toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px', borderTop: '1px solid rgba(226,232,240,0.8)' }}>
                        <span style={{ fontSize: '13px', color: '#64748b' }}>
                            Showing {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length}
                        </span>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #e2e8f0', background: 'white', cursor: page === 1 ? 'not-allowed' : 'pointer', opacity: page === 1 ? 0.5 : 1 }}>
                                <ChevronLeft size={15} />
                            </button>
                            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #e2e8f0', background: 'white', cursor: page === totalPages ? 'not-allowed' : 'pointer', opacity: page === totalPages ? 0.5 : 1 }}>
                                <ChevronRight size={15} />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Add Transaction Modal */}
            {showAddModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.5)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="glass-card" style={{ width: '100%', maxWidth: '460px', padding: '32px', position: 'relative' }}>
                        <button onClick={() => { setShowAddModal(false); setFormError('') }} style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}>
                            <X size={20} />
                        </button>
                        <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a', marginBottom: '24px' }}>Add Transaction</h2>

                        {formError && (
                            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '10px 14px', marginBottom: '16px', color: '#dc2626', fontSize: '13px' }}>
                                {formError}
                            </div>
                        )}

                        {/* Expense / Income toggle */}
                        <div style={{ display: 'flex', background: 'rgba(241,245,249,0.9)', borderRadius: '8px', padding: '4px', marginBottom: '20px' }}>
                            {['expense', 'income'].map(type => (
                                <button key={type} onClick={() => setForm({ ...form, type })} style={{
                                    flex: 1, padding: '8px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: '600',
                                    background: form.type === type ? 'white' : 'transparent',
                                    color: form.type === type ? (type === 'expense' ? '#ef4444' : '#22c55e') : '#94a3b8',
                                    boxShadow: form.type === type ? '0 1px 4px rgba(0,0,0,0.1)' : 'none'
                                }}>
                                    {type === 'expense' ? '↓ Expense' : '↑ Income'}
                                </button>
                            ))}
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={labelStyle}>Date</label>
                            <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} style={inputStyle} />
                        </div>
                        <div style={{ marginBottom: '16px' }}>
                            <label style={labelStyle}>Description</label>
                            <input placeholder="e.g. Netflix, Whole Foods..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} style={inputStyle} />
                        </div>
                        <div style={{ marginBottom: '16px' }}>
                            <label style={labelStyle}>Amount</label>
                            <input type="number" placeholder="0.00" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} style={inputStyle} />
                        </div>
                        <div style={{ marginBottom: '24px' }}>
                            <label style={labelStyle}>Category</label>
                            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={inputStyle}>
                                <option value="auto">Auto-detect from description</option>
                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>

                        <button onClick={handleAdd} disabled={adding} style={{ width: '100%', padding: '12px', borderRadius: '8px', background: '#3b82f6', color: 'white', fontWeight: '600', fontSize: '14px', border: 'none', cursor: 'pointer', opacity: adding ? 0.7 : 1 }}>
                            {adding ? 'Adding...' : 'Add Transaction'}
                        </button>
                    </div>
                </div>
            )}

            {/* Upload Statement Modal */}
            {showUploadModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.5)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="glass-card" style={{ width: '100%', maxWidth: '460px', padding: '32px', position: 'relative' }}>
                        <button onClick={() => { setShowUploadModal(false); setUploadFile(null); setUploadStatus('') }} style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}>
                            <X size={20} />
                        </button>
                        <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>Upload Bank Statement</h2>
                        <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '24px', lineHeight: '1.6' }}>
                            Upload a CSV file exported from your bank. We'll automatically read, categorize, and import all transactions.
                        </p>

                        <div
                            onClick={() => document.getElementById('csv-input').click()}
                            style={{
                                border: '2px dashed #e2e8f0', borderRadius: '10px', padding: '32px',
                                textAlign: 'center', cursor: 'pointer', marginBottom: '16px',
                                background: uploadFile ? 'rgba(240,253,244,0.8)' : 'rgba(248,250,252,0.8)',
                                transition: 'all 0.2s'
                            }}
                        >
                            <Upload size={24} color={uploadFile ? '#22c55e' : '#94a3b8'} style={{ margin: '0 auto 8px' }} />
                            <p style={{ fontSize: '14px', fontWeight: '600', color: uploadFile ? '#15803d' : '#374151' }}>
                                {uploadFile ? uploadFile.name : 'Click to select CSV file'}
                            </p>
                            <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>
                                Supports CSV files from any bank
                            </p>
                            <input
                                id="csv-input" type="file" accept=".csv"
                                style={{ display: 'none' }}
                                onChange={e => setUploadFile(e.target.files[0])}
                            />
                        </div>

                        <div style={{ background: 'rgba(239,246,255,0.8)', borderRadius: '8px', padding: '14px', marginBottom: '20px' }}>
                            <p style={{ fontSize: '12px', color: '#3b82f6', fontWeight: '600', marginBottom: '4px' }}>CSV format tips</p>
                            <p style={{ fontSize: '12px', color: '#64748b', lineHeight: '1.6' }}>
                                Your CSV should have columns for date, description/narration, and amount. Download your statement directly from your bank's website.
                            </p>
                        </div>

                        {uploadStatus && (
                            <div style={{
                                padding: '10px 14px', borderRadius: '8px', marginBottom: '16px', fontSize: '13px', fontWeight: '600',
                                background: uploadStatus.startsWith('✓') ? 'rgba(240,253,244,0.9)' : 'rgba(254,242,242,0.9)',
                                color: uploadStatus.startsWith('✓') ? '#15803d' : '#dc2626',
                                border: `1px solid ${uploadStatus.startsWith('✓') ? '#bbf7d0' : '#fecaca'}`
                            }}>
                                {uploadStatus}
                            </div>
                        )}

                        <button
                            onClick={handleUpload}
                            disabled={!uploadFile || uploading}
                            style={{ width: '100%', padding: '12px', borderRadius: '8px', background: '#3b82f6', color: 'white', fontWeight: '600', fontSize: '14px', border: 'none', cursor: uploadFile ? 'pointer' : 'not-allowed', opacity: !uploadFile || uploading ? 0.6 : 1 }}
                        >
                            {uploading ? 'Importing...' : 'Import Transactions'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}