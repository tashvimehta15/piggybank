import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { PiggyBank, Eye, EyeOff } from 'lucide-react'

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleLogin = async () => {
        setLoading(true)
        setError('')
        try {
            const res = await axios.post('http://127.0.0.1:5000/api/login', { email, password })
            localStorage.setItem('token', res.data.token)
            navigate('/dashboard')
        } catch {
            setError('Invalid email or password')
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
                flex: 1, background: '#0f172a',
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
                        fontSize: '32px', fontWeight: '800', lineHeight: '1.2',
                        marginBottom: '16px', letterSpacing: '-1px', color: 'white'
                    }}>
                        Your finances,<br />finally under control.
                    </h2>
                    <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: '1.7' }}>
                        Upload your bank statements, track spending across all your cards,
                        and get beautiful insights — all in one place.
                    </p>
                    <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {[
                            'Upload any bank statement CSV',
                            'Track spending by category',
                            'Beautiful charts and insights',
                            'Fully private — your data stays yours'
                        ].map(f => (
                            <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{
                                    width: '6px', height: '6px', background: '#3b82f6',
                                    borderRadius: '50%', flexShrink: 0
                                }} />
                                <span style={{ fontSize: '14px', color: '#cbd5e1' }}>{f}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <p style={{ fontSize: '13px', color: '#475569' }}>© 2026 Piggybank. Free forever.</p>
            </div>

            {/* Right panel */}
            <div style={{
                flex: 1, display: 'flex', alignItems: 'center',
                justifyContent: 'center', padding: '48px'
            }}>
                <div style={{ width: '100%', maxWidth: '400px' }}>
                    <h1 style={{
                        fontSize: '28px', fontWeight: '800', color: '#0f172a',
                        marginBottom: '8px', letterSpacing: '-0.5px'
                    }}>
                        Welcome back
                    </h1>
                    <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '32px' }}>
                        Sign in to your account to continue
                    </p>

                    {error && (
                        <div style={{
                            background: '#fef2f2', border: '1px solid #fecaca',
                            borderRadius: '8px', padding: '12px 16px', marginBottom: '20px',
                            color: '#dc2626', fontSize: '14px'
                        }}>{error}</div>
                    )}

                    <div style={{ marginBottom: '16px' }}>
                        <label style={labelStyle}>Email address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            style={inputStyle}
                        />
                    </div>

                    <div style={{ marginBottom: '24px' }}>
                        <label style={labelStyle}>Password</label>
                        <div style={{ position: 'relative' }}>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="••••••••"
                                onKeyDown={e => e.key === 'Enter' && handleLogin()}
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
                    </div>

                    <button
                        onClick={handleLogin}
                        disabled={loading}
                        style={{
                            width: '100%', padding: '12px', borderRadius: '8px',
                            background: '#3b82f6', color: 'white', fontWeight: '600',
                            fontSize: '14px', border: 'none', cursor: 'pointer',
                            opacity: loading ? 0.7 : 1, fontFamily: 'inherit'
                        }}
                    >
                        {loading ? 'Signing in...' : 'Sign in'}
                    </button>

                    <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: '#64748b' }}>
                        Don't have an account?{' '}
                        <Link to="/signup" style={{ color: '#3b82f6', fontWeight: '600', textDecoration: 'none' }}>
                            Create one
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}