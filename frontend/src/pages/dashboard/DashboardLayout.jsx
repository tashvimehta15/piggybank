import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import {
    LayoutDashboard, Wallet, CreditCard, ArrowLeftRight,
    BarChart2, Settings, LogOut, Menu, X, PiggyBank
} from 'lucide-react'

const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Overview', end: true },
    { to: '/dashboard/accounts', icon: Wallet, label: 'Accounts' },
    { to: '/dashboard/cards', icon: CreditCard, label: 'Cards' },
    { to: '/dashboard/transactions', icon: ArrowLeftRight, label: 'Transactions' },
    { to: '/dashboard/analytics', icon: BarChart2, label: 'Analytics' },
    { to: '/dashboard/settings', icon: Settings, label: 'Settings' },
]

export default function DashboardLayout() {
    const [collapsed, setCollapsed] = useState(false)
    const navigate = useNavigate()

    const handleLogout = () => {
        localStorage.removeItem('token')
        navigate('/login')
    }

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'Inter', sans-serif" }}>

            {/* Sidebar */}
            <aside style={{
                width: collapsed ? '64px' : '220px',
                background: '#ffffff',
                borderRight: '1px solid #e2e8f0',
                display: 'flex',
                flexDirection: 'column',
                transition: 'width 0.2s ease',
                flexShrink: 0,
                position: 'sticky',
                top: 0,
                height: '100vh',
                overflow: 'hidden'
            }}>
                {/* Logo */}
                <div style={{
                    padding: '20px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    borderBottom: '1px solid #e2e8f0',
                    minHeight: '60px'
                }}>
                    <div style={{
                        width: '28px', height: '28px', background: '#3b82f6',
                        borderRadius: '6px', display: 'flex', alignItems: 'center',
                        justifyContent: 'center', flexShrink: 0
                    }}>
                        <PiggyBank size={16} color="white" />
                    </div>
                    {!collapsed && (
                        <span style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', whiteSpace: 'nowrap' }}>
                            Piggybank
                        </span>
                    )}
                </div>

                {/* Nav items */}
                <nav style={{ flex: 1, padding: '12px 8px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    {navItems.map(({ to, icon: Icon, label, end }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={end}
                            style={({ isActive }) => ({
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                padding: '9px 10px',
                                borderRadius: '6px',
                                textDecoration: 'none',
                                fontSize: '14px',
                                fontWeight: isActive ? '600' : '500',
                                color: isActive ? '#3b82f6' : '#64748b',
                                background: isActive ? '#eff6ff' : 'transparent',
                                transition: 'all 0.15s',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden'
                            })}
                        >
                            <Icon size={18} style={{ flexShrink: 0 }} />
                            {!collapsed && label}
                        </NavLink>
                    ))}
                </nav>

                {/* Logout */}
                <div style={{ padding: '12px 8px', borderTop: '1px solid #e2e8f0' }}>
                    <button
                        onClick={handleLogout}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '10px',
                            padding: '9px 10px', borderRadius: '6px', width: '100%',
                            background: 'none', border: 'none', cursor: 'pointer',
                            fontSize: '14px', fontWeight: '500', color: '#ef4444',
                            whiteSpace: 'nowrap', overflow: 'hidden'
                        }}
                    >
                        <LogOut size={18} style={{ flexShrink: 0 }} />
                        {!collapsed && 'Log out'}
                    </button>
                </div>
            </aside>

            {/* Main content */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>

                {/* Topbar */}
                <header style={{
                    height: '60px', background: '#ffffff',
                    borderBottom: '1px solid #e2e8f0',
                    display: 'flex', alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 24px', position: 'sticky', top: 0, zIndex: 10
                }}>
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', padding: '4px' }}
                    >
                        {collapsed ? <Menu size={20} /> : <X size={20} />}
                    </button>
                    <div style={{
                        width: '32px', height: '32px', background: '#3b82f6',
                        borderRadius: '50%', display: 'flex', alignItems: 'center',
                        justifyContent: 'center', color: 'white', fontSize: '13px', fontWeight: '600'
                    }}>
                        P
                    </div>
                </header>

                {/* Page content */}
                <main style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
                    <Outlet />
                </main>
            </div>
        </div>
    )
}