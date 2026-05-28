import { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { PiggyBank, Check, X, Eye, EyeOff } from 'lucide-react'

const countries = [
    'United States', 'United Kingdom', 'India', 'Canada',
    'Australia', 'Singapore', 'UAE', 'Other'
]

export default function Signup() {
    const [form, setForm] = useState({
        first_name: '', last_name: '', email: '',
        password: '', dob: '', phone: '', country: ''
    })
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const passwordChecks = useMemo(() => [
        { label: '8+ characters', met: form.password.length >= 8 },
        { label: 'Has a number', met: /\d/.test(form.password) },
        { label: 'Has special character', met: /[!@#$%^&*(),.?":{}|<>]/.test(form.password) },
    ], [form.password])

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSignup = async () => {
        setLoading(true)
        setError('')
        try {
            await axios.post('http://127.0.0.1:5000/api/signup', form)
            navigate('/login')
        } catch (err) {
            setError(err.response?.data?.error || 'Signup failed')
        } finally {
            setLoading(false)
        }
    }

    const inputStyle = {
        width: '100%', padding: '10px 14px', borderRadius: '8px',
        border: '1px solid #e2e8f0', fontSize: '14px', color: '#0f172a',
        background: 'white', outline: 'none', fontFamily: 'inherit'
    }

    const labelStyle = {
        fontSize: '13px', fontWeight: '600', color: '#374151',
        display: 'block', marginBottom: '6px'
    }

    return (
        <div style={{
            minHeight: '100vh', display: 'flex',
            fontFamily: "'Inter', sans-serif", background: '#f8fafc'
        }}>

            {/* Left panel */}
            <div style={{
                width: '360px', background: '#0f172a', flexShrink: 0,
                display: 'flex', flexDirection: 'column',
                justifyContent: 'space-between', padding: '40px'
            }}>
                <div>
                    <Link to="/" style={{
                        fontSize: '13px', color: '#94a3b8', textDecoration: 'none',
                        display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '32px'
                    }}>
                        ← Back to home
                    </Link>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{
                            width: '28px', height: '28px', background: '#3b82f6',
                            borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <PiggyBank size={16} color="white" />
                        </div>
                        <span style={{ fontSize: '16px', fontWeight: '700', color: 'white' }}>Piggybank</span>
                    </div>
                </div>

                <div>
                    <h2 style={{
                        fontSize: '28px', fontWeight: '800', color: 'white',
                        lineHeight: '1.2', marginBottom: '16px', letterSpacing: '-1px'
                    }}>
                        Start managing your money today.
                    </h2>
                    <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: '1.7' }}>
                        Join Piggybank and get a clear picture of your finances. Free, private, and built for you.
                    </p>
                </div>

                <p style={{ fontSize: '13px', color: '#475569' }}>© 2026 Piggybank. Free forever.</p>
            </div>

            {/* Right panel */}
            <div style={{
                flex: 1, overflowY: 'auto',
                display: 'flex', justifyContent: 'center',
                alignItems: 'flex-start', padding: '48px 48px'
            }}>
                <div style={{ width: '100%', maxWidth: '480px' }}>
                    <h1 style={{
                        fontSize: '28px', fontWeight: '800', color: '#0f172a',
                        marginBottom: '8px', letterSpacing: '-0.5px'
                    }}>
                        Create your account
                    </h1>
                    <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '32px' }}>
                        Already have an account?{' '}
                        <Link to="/login" style={{ color: '#3b82f6', fontWeight: '600', textDecoration: 'none' }}>
                            Sign in
                        </Link>
                    </p>

                    {error && (
                        <div style={{
                            background: '#fef2f2', border: '1px solid #fecaca',
                            borderRadius: '8px', padding: '12px 16px', marginBottom: '20px',
                            color: '#dc2626', fontSize: '14px'
                        }}>{error}</div>
                    )}

                    {/* Name row */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                        <div>
                            <label style={labelStyle}>First name</label>
                            <input
                                name="first_name" value={form.first_name}
                                onChange={handleChange} placeholder="Tashvi"
                                style={inputStyle}
                            />
                        </div>
                        <div>
                            <label style={labelStyle}>Last name</label>
                            <input
                                name="last_name" value={form.last_name}
                                onChange={handleChange} placeholder="Mehta"
                                style={inputStyle}
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div style={{ marginBottom: '16px' }}>
                        <label style={labelStyle}>Email address</label>
                        <input
                            name="email" type="email" value={form.email}
                            onChange={handleChange} placeholder="you@example.com"
                            style={inputStyle}
                        />
                    </div>

                    {/* Password */}
                    <div style={{ marginBottom: '16px' }}>
                        <label style={labelStyle}>Password</label>
                        <div style={{ position: 'relative' }}>
                            <input
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                value={form.password}
                                onChange={handleChange}
                                placeholder="••••••••"
                                style={{ ...inputStyle, paddingRight: '40px' }}
                            />
                            <button
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: 'absolute', right: '12px', top: '50%',
                                    transform: 'translateY(-50%)', background: 'none',
                                    border: 'none', cursor: 'pointer', color: '#94a3b8', padding: 0
                                }}
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                        {form.password && (
                            <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                {passwordChecks.map(check => (
                                    <div key={check.label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        {check.met
                                            ? <Check size={14} color="#22c55e" />
                                            : <X size={14} color="#ef4444" />}
                                        <span style={{ fontSize: '12px', color: check.met ? '#22c55e' : '#94a3b8' }}>
                                            {check.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* DOB */}
                    <div style={{ marginBottom: '16px' }}>
                        <label style={labelStyle}>Date of birth</label>
                        <input
                            name="dob" type="date" value={form.dob}
                            onChange={handleChange} style={inputStyle}
                        />
                    </div>

                    {/* Phone + Country */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
                        <div>
                            <label style={labelStyle}>Phone number</label>
                            <input
                                name="phone" type="tel" value={form.phone}
                                onChange={handleChange} placeholder="+1 555 000 0000"
                                style={inputStyle}
                            />
                        </div>
                        <div>
                            <label style={labelStyle}>Country</label>
                            <select
                                name="country" value={form.country}
                                onChange={handleChange} style={inputStyle}
                            >
                                <option value="">Select country</option>
                                {countries.map(c => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <button
                        onClick={handleSignup}
                        disabled={loading}
                        style={{
                            width: '100%', padding: '12px', borderRadius: '8px',
                            background: '#3b82f6', color: 'white', fontWeight: '600',
                            fontSize: '14px', border: 'none', cursor: 'pointer',
                            opacity: loading ? 0.7 : 1, fontFamily: 'inherit'
                        }}
                    >
                        {loading ? 'Creating account...' : 'Create account'}
                    </button>
                </div>
            </div>
        </div>
    )
}