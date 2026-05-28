import { useState } from 'react'
import { User, Lock, Bell, ChevronRight } from 'lucide-react'

export default function Settings() {
    const [activeSection, setActiveSection] = useState('profile')
    const [profile, setProfile] = useState({
        first_name: '', last_name: '', email: '', phone: ''
    })
    const [passwords, setPasswords] = useState({
        current: '', new_password: '', confirm: ''
    })
    const [profileMsg, setProfileMsg] = useState('')
    const [passwordMsg, setPasswordMsg] = useState('')

    const inputStyle = {
        width: '100%', padding: '10px 14px', borderRadius: '8px',
        border: '1px solid #e2e8f0', fontSize: '14px', color: '#0f172a',
        background: 'rgba(255,255,255,0.8)', outline: 'none', fontFamily: 'inherit'
    }

    const labelStyle = {
        fontSize: '13px', fontWeight: '600', color: '#374151',
        display: 'block', marginBottom: '6px'
    }

    const sections = [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'security', label: 'Security', icon: Lock },
        { id: 'preferences', label: 'Preferences', icon: Bell },
    ]

    return (
        <div>
            <div style={{ marginBottom: '24px' }}>
                <h1 style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a', letterSpacing: '-0.5px' }}>Settings</h1>
                <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>
                    Manage your account and preferences
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '20px' }}>

                {/* Sidebar */}
                <div className="glass-card" style={{ padding: '8px', height: 'fit-content' }}>
                    {sections.map(({ id, label, icon: Icon }) => (
                        <button
                            key={id}
                            onClick={() => setActiveSection(id)}
                            style={{
                                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                padding: '10px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                                background: activeSection === id ? 'rgba(239,246,255,0.9)' : 'transparent',
                                color: activeSection === id ? '#3b82f6' : '#374151',
                                fontFamily: 'inherit', marginBottom: '2px'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <Icon size={16} />
                                <span style={{ fontSize: '14px', fontWeight: '600' }}>{label}</span>
                            </div>
                            <ChevronRight size={14} color="#94a3b8" />
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div>
                    {activeSection === 'profile' && (
                        <div className="glass-card">
                            <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a', marginBottom: '4px' }}>
                                Profile Information
                            </h2>
                            <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '24px' }}>
                                Update your personal details
                            </p>

                            {profileMsg && (
                                <div style={{ background: 'rgba(240,253,244,0.9)', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '10px 14px', marginBottom: '16px', color: '#15803d', fontSize: '13px' }}>
                                    {profileMsg}
                                </div>
                            )}

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                                <div>
                                    <label style={labelStyle}>First name</label>
                                    <input value={profile.first_name} onChange={e => setProfile({ ...profile, first_name: e.target.value })} placeholder="Your first name" style={inputStyle} />
                                </div>
                                <div>
                                    <label style={labelStyle}>Last name</label>
                                    <input value={profile.last_name} onChange={e => setProfile({ ...profile, last_name: e.target.value })} placeholder="Your last name" style={inputStyle} />
                                </div>
                            </div>
                            <div style={{ marginBottom: '16px' }}>
                                <label style={labelStyle}>Email address</label>
                                <input type="email" value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} placeholder="your@email.com" style={inputStyle} />
                            </div>
                            <div style={{ marginBottom: '24px' }}>
                                <label style={labelStyle}>Phone number</label>
                                <input type="tel" value={profile.phone} onChange={e => setProfile({ ...profile, phone: e.target.value })} placeholder="+1 555 000 0000" style={inputStyle} />
                            </div>
                            <button
                                onClick={() => setProfileMsg('Profile updated successfully')}
                                style={{ padding: '10px 24px', borderRadius: '8px', background: '#3b82f6', color: 'white', fontWeight: '600', fontSize: '14px', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
                            >
                                Save changes
                            </button>
                        </div>
                    )}

                    {activeSection === 'security' && (
                        <div className="glass-card">
                            <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a', marginBottom: '4px' }}>
                                Security
                            </h2>
                            <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '24px' }}>
                                Update your password
                            </p>

                            {passwordMsg && (
                                <div style={{ background: 'rgba(240,253,244,0.9)', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '10px 14px', marginBottom: '16px', color: '#15803d', fontSize: '13px' }}>
                                    {passwordMsg}
                                </div>
                            )}

                            <div style={{ marginBottom: '16px' }}>
                                <label style={labelStyle}>Current password</label>
                                <input type="password" value={passwords.current} onChange={e => setPasswords({ ...passwords, current: e.target.value })} placeholder="••••••••" style={inputStyle} />
                            </div>
                            <div style={{ marginBottom: '16px' }}>
                                <label style={labelStyle}>New password</label>
                                <input type="password" value={passwords.new_password} onChange={e => setPasswords({ ...passwords, new_password: e.target.value })} placeholder="••••••••" style={inputStyle} />
                            </div>
                            <div style={{ marginBottom: '24px' }}>
                                <label style={labelStyle}>Confirm new password</label>
                                <input type="password" value={passwords.confirm} onChange={e => setPasswords({ ...passwords, confirm: e.target.value })} placeholder="••••••••" style={inputStyle} />
                            </div>
                            <button
                                onClick={() => {
                                    if (passwords.new_password !== passwords.confirm) {
                                        setPasswordMsg('Passwords do not match')
                                        return
                                    }
                                    setPasswordMsg('Password updated successfully')
                                    setPasswords({ current: '', new_password: '', confirm: '' })
                                }}
                                style={{ padding: '10px 24px', borderRadius: '8px', background: '#3b82f6', color: 'white', fontWeight: '600', fontSize: '14px', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
                            >
                                Update password
                            </button>
                        </div>
                    )}

                    {activeSection === 'preferences' && (
                        <div className="glass-card">
                            <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a', marginBottom: '4px' }}>
                                Preferences
                            </h2>
                            <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '24px' }}>
                                Customize your experience
                            </p>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={labelStyle}>Currency</label>
                                <select style={inputStyle}>
                                    <option value="USD">USD — US Dollar</option>
                                    <option value="GBP">GBP — British Pound</option>
                                    <option value="EUR">EUR — Euro</option>
                                    <option value="INR">INR — Indian Rupee</option>
                                    <option value="CAD">CAD — Canadian Dollar</option>
                                    <option value="AUD">AUD — Australian Dollar</option>
                                </select>
                            </div>
                            <div style={{ marginBottom: '24px' }}>
                                <label style={labelStyle}>Date format</label>
                                <select style={inputStyle}>
                                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                                </select>
                            </div>
                            <button
                                style={{ padding: '10px 24px', borderRadius: '8px', background: '#3b82f6', color: 'white', fontWeight: '600', fontSize: '14px', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
                            >
                                Save preferences
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}