import { Link } from 'react-router-dom'
import { Upload, CreditCard, BarChart2, Lock, Zap, Plus, ArrowRight, Check } from 'lucide-react'

export default function Landing() {
    return (
        <div style={{ fontFamily: "'Inter', sans-serif", color: '#0f172a', background: '#ffffff', width: '100%' }}>

            {/* NAVBAR */}
            <nav style={{
                position: 'sticky', top: 0, zIndex: 100,
                background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(8px)',
                borderBottom: '1px solid #e2e8f0',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '0 80px', height: '60px', width: '100%'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '26px', height: '26px', background: '#3b82f6', borderRadius: '6px' }} />
                    <span style={{ fontSize: '16px', fontWeight: '700', letterSpacing: '-0.3px' }}>Piggybank</span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <Link to="/login" style={{
                        padding: '8px 18px', borderRadius: '6px', textDecoration: 'none',
                        color: '#0f172a', fontWeight: '500', fontSize: '14px',
                        border: '1px solid #e2e8f0'
                    }}>Log in</Link>
                    <Link to="/signup" style={{
                        padding: '8px 18px', borderRadius: '6px', textDecoration: 'none',
                        background: '#3b82f6', color: 'white', fontWeight: '600', fontSize: '14px'
                    }}>Get started</Link>
                </div>
            </nav>

            {/* HERO */}
            <section style={{
                width: '100%', padding: '120px 80px 100px',
                background: 'linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)',
                borderBottom: '1px solid #e2e8f0'
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
                    <div>
                        <div style={{
                            display: 'inline-flex', background: '#eff6ff', borderRadius: '4px',
                            padding: '4px 12px', fontSize: '11px', fontWeight: '700',
                            color: '#3b82f6', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '24px'
                        }}>
                            Personal Finance Dashboard
                        </div>
                        <h1 style={{
                            fontSize: '60px', fontWeight: '800', lineHeight: '1.05',
                            letterSpacing: '-3px', marginBottom: '20px', color: '#0f172a'
                        }}>
                            Understand<br />your money,<br />
                            <span style={{ color: '#3b82f6' }}>finally.</span>
                        </h1>
                        <p style={{
                            fontSize: '17px', color: '#64748b', lineHeight: '1.7',
                            marginBottom: '36px', maxWidth: '420px'
                        }}>
                            Upload your bank statements, track spending across all your cards,
                            and get clear insights — without syncing a single account.
                        </p>
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                            <Link to="/signup" style={{
                                display: 'inline-flex', alignItems: 'center', gap: '8px',
                                padding: '14px 28px', borderRadius: '8px', textDecoration: 'none',
                                background: '#3b82f6', color: 'white', fontWeight: '600', fontSize: '15px'
                            }}>
                                Start for free <ArrowRight size={16} />
                            </Link>
                            <Link to="/login" style={{
                                padding: '14px 28px', borderRadius: '8px', textDecoration: 'none',
                                color: '#0f172a', fontWeight: '600', fontSize: '15px',
                                border: '1px solid #e2e8f0', background: 'white'
                            }}>Log in</Link>
                        </div>
                        <div style={{ marginTop: '32px', display: 'flex', gap: '24px' }}>
                            {['No bank syncing', '100% private', 'Free forever'].map(t => (
                                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#64748b' }}>
                                    <Check size={14} color="#22c55e" />
                                    {t}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Dashboard preview card */}
                    <div style={{
                        background: 'white', borderRadius: '12px', padding: '24px',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.08)', border: '1px solid #e2e8f0'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <span style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a' }}>Monthly Overview</span>
                            <span style={{ fontSize: '11px', color: '#94a3b8', background: '#f8fafc', padding: '4px 8px', borderRadius: '4px' }}>May 2026</span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
                            {[
                                { label: 'Total Spent', value: '$2,840', color: '#ef4444', bg: '#fef2f2' },
                                { label: 'Income', value: '$5,200', color: '#22c55e', bg: '#f0fdf4' },
                                { label: 'Savings', value: '$2,360', color: '#3b82f6', bg: '#eff6ff' },
                                { label: 'Top Category', value: 'Dining', color: '#8b5cf6', bg: '#f5f3ff' },
                            ].map(card => (
                                <div key={card.label} style={{ background: card.bg, borderRadius: '8px', padding: '14px' }}>
                                    <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '4px' }}>{card.label}</div>
                                    <div style={{ fontSize: '20px', fontWeight: '800', color: card.color }}>{card.value}</div>
                                </div>
                            ))}
                        </div>
                        <div style={{ background: '#f8fafc', borderRadius: '8px', padding: '14px' }}>
                            <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '12px' }}>Spending by category</div>
                            {[
                                { name: 'Dining', pct: 35, color: '#3b82f6' },
                                { name: 'Transport', pct: 22, color: '#06b6d4' },
                                { name: 'Shopping', pct: 28, color: '#8b5cf6' },
                                { name: 'Groceries', pct: 15, color: '#22c55e' },
                            ].map(item => (
                                <div key={item.name} style={{ marginBottom: '8px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                                        <span style={{ color: '#374151' }}>{item.name}</span>
                                        <span style={{ color: '#64748b' }}>{item.pct}%</span>
                                    </div>
                                    <div style={{ height: '4px', background: '#e2e8f0', borderRadius: '2px' }}>
                                        <div style={{ width: `${item.pct}%`, height: '100%', background: item.color, borderRadius: '2px' }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* STATS */}
            <section style={{ width: '100%', borderBottom: '1px solid #e2e8f0' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
                    {[
                        { number: '100%', label: 'Private & secure', color: '#3b82f6' },
                        { number: '< 3s', label: 'Statement upload', color: '#22c55e' },
                        { number: '0', label: 'Ads, ever', color: '#8b5cf6' },
                        { number: 'Free', label: 'Always', color: '#06b6d4' },
                    ].map((s, i) => (
                        <div key={s.label} style={{
                            padding: '40px', textAlign: 'center',
                            borderRight: i < 3 ? '1px solid #e2e8f0' : 'none'
                        }}>
                            <div style={{ fontSize: '36px', fontWeight: '800', color: s.color, letterSpacing: '-1px' }}>{s.number}</div>
                            <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>{s.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section style={{ width: '100%', padding: '100px 80px', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <p style={{ fontSize: '11px', fontWeight: '700', color: '#3b82f6', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '10px' }}>How it works</p>
                    <h2 style={{ fontSize: '40px', fontWeight: '800', letterSpacing: '-2px', marginBottom: '60px', maxWidth: '500px', lineHeight: '1.1' }}>
                        Up and running in 4 steps
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px' }}>
                        {[
                            { step: '01', title: 'Create your account', desc: 'Sign up in under a minute. No credit card, no setup fees, no nonsense.' },
                            { step: '02', title: 'Add your cards', desc: 'Add your credit and debit cards by name and bank. No syncing required.' },
                            { step: '03', title: 'Upload a statement', desc: 'Download a CSV from your bank and upload it. We read and import everything.' },
                            { step: '04', title: 'Get your insights', desc: 'See charts, summaries, and breakdowns across all your spending instantly.' },
                        ].map((item, i) => (
                            <div key={item.step} style={{ borderTop: `2px solid ${i === 0 ? '#3b82f6' : '#e2e8f0'}`, paddingTop: '24px' }}>
                                <div style={{ fontSize: '11px', fontWeight: '700', color: '#94a3b8', marginBottom: '16px', letterSpacing: '1px' }}>{item.step}</div>
                                <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '10px', color: '#0f172a' }}>{item.title}</h3>
                                <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.7' }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FEATURES */}
            <section style={{ width: '100%', padding: '100px 80px', borderBottom: '1px solid #e2e8f0' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <p style={{ fontSize: '11px', fontWeight: '700', color: '#3b82f6', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '10px' }}>Features</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px' }}>
                        <h2 style={{ fontSize: '40px', fontWeight: '800', letterSpacing: '-2px', maxWidth: '400px', lineHeight: '1.1' }}>
                            Everything you need in one place
                        </h2>
                        <p style={{ color: '#64748b', fontSize: '15px', maxWidth: '300px', lineHeight: '1.7', textAlign: 'right' }}>
                            No bank syncing required. Upload your statement and get instant insights.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: '#e2e8f0', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
                        {[
                            { Icon: Upload, color: '#3b82f6', bg: '#eff6ff', title: 'Statement Upload', desc: 'Upload any bank statement CSV. We automatically read, categorize, and import every transaction using Pandas.' },
                            { Icon: CreditCard, color: '#22c55e', bg: '#f0fdf4', title: 'Card Management', desc: 'Add your credit and debit cards by name and bank. View spending per card in a clean tabbed interface.' },
                            { Icon: BarChart2, color: '#8b5cf6', bg: '#f5f3ff', title: 'Spending Charts', desc: 'Donut charts, line graphs, monthly bar comparisons. See your finances visually, not just as numbers.' },
                            { Icon: Lock, color: '#06b6d4', bg: '#ecfeff', title: 'Fully Private', desc: 'Your data lives only in your account. We never sell, share, or access your financial information.' },
                            { Icon: Zap, color: '#f59e0b', bg: '#fffbeb', title: 'Smart Summaries', desc: 'Powered by Pandas — instant spending breakdowns by category, month, and card with a single upload.' },
                            { Icon: Plus, color: '#ef4444', bg: '#fef2f2', title: 'Manual Entry', desc: 'Add transactions manually anytime. Full control over your data, your way.' },
                        ].map(({ Icon, color, bg, title, desc }) => (
                            <div key={title} style={{ background: 'white', padding: '36px' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                                    <Icon size={20} color={color} />
                                </div>
                                <h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '8px', color: '#0f172a' }}>{title}</h3>
                                <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.7' }}>{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* WHY PIGGYBANK */}
            <section style={{ width: '100%', padding: '100px 80px', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
                    <div>
                        <p style={{ fontSize: '11px', fontWeight: '700', color: '#3b82f6', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '10px' }}>Why Piggybank</p>
                        <h2 style={{ fontSize: '40px', fontWeight: '800', letterSpacing: '-2px', marginBottom: '20px', lineHeight: '1.1' }}>
                            Built different from other finance apps
                        </h2>
                        <p style={{ color: '#64748b', fontSize: '15px', lineHeight: '1.7', marginBottom: '32px' }}>
                            Most finance apps want access to your bank account. Piggybank doesn't. You download your statement CSV from your bank and upload it here. Your credentials never touch our servers.
                        </p>
                        {[
                            'No bank login required — ever',
                            'Your data never leaves your account',
                            'No subscription, no hidden fees',
                            'Works with any bank worldwide',
                            'Built with Python, Pandas, and React',
                        ].map(point => (
                            <div key={point} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                                <div style={{ width: '20px', height: '20px', background: '#eff6ff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <Check size={12} color="#3b82f6" />
                                </div>
                                <span style={{ fontSize: '14px', color: '#374151' }}>{point}</span>
                            </div>
                        ))}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        {[
                            { title: 'Upload CSV', desc: 'Download from your bank, upload here. Done in seconds.', color: '#eff6ff', accent: '#3b82f6' },
                            { title: 'Auto Categorize', desc: 'Every transaction gets a category automatically.', color: '#f0fdf4', accent: '#22c55e' },
                            { title: 'See Charts', desc: 'Beautiful donut, line, and bar charts of your spending.', color: '#f5f3ff', accent: '#8b5cf6' },
                            { title: 'Stay Private', desc: 'Zero bank access. Your credentials are never shared.', color: '#ecfeff', accent: '#06b6d4' },
                        ].map(card => (
                            <div key={card.title} style={{ background: card.color, borderRadius: '10px', padding: '24px' }}>
                                <div style={{ fontSize: '15px', fontWeight: '700', color: card.accent, marginBottom: '8px' }}>{card.title}</div>
                                <div style={{ fontSize: '13px', color: '#64748b', lineHeight: '1.6' }}>{card.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ width: '100%', padding: '100px 80px', background: '#0f172a' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ fontSize: '48px', fontWeight: '800', letterSpacing: '-2px', color: 'white', lineHeight: '1.1', marginBottom: '16px', maxWidth: '500px' }}>
                            Ready to take control of your money?
                        </h2>
                        <p style={{ color: '#94a3b8', fontSize: '16px', lineHeight: '1.7' }}>
                            Free, private, and built for people who want clarity over their finances.
                        </p>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-end' }}>
                        <Link to="/signup" style={{
                            display: 'inline-flex', alignItems: 'center', gap: '8px',
                            padding: '16px 32px', borderRadius: '8px', textDecoration: 'none',
                            background: '#3b82f6', color: 'white', fontWeight: '700', fontSize: '15px', whiteSpace: 'nowrap'
                        }}>
                            Create free account <ArrowRight size={16} />
                        </Link>
                        <Link to="/login" style={{
                            padding: '16px 32px', borderRadius: '8px', textDecoration: 'none',
                            color: '#94a3b8', fontWeight: '500', fontSize: '14px', textAlign: 'center'
                        }}>Already have an account? Log in</Link>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer style={{
                width: '100%', padding: '24px 80px', background: '#0f172a',
                borderTop: '1px solid #1e293b',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '20px', height: '20px', background: '#3b82f6', borderRadius: '4px' }} />
                    <span style={{ color: '#94a3b8', fontSize: '14px', fontWeight: '600' }}>Piggybank</span>
                </div>
                <span style={{ fontSize: '13px', color: '#475569' }}>Built with Python, Flask, React & Pandas</span>
            </footer>

        </div>
    )
}