const Footer = () => (
    <footer style={{ borderTop: '1px solid var(--border)', padding: '48px 0' }}>
        <div className="container" style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 24
        }}>
            <a href="#" style={{ fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.04em' }}>
                dom<span style={{ color: 'var(--accent)' }}>web</span>
            </a>

            <nav style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
                {[
                    { label: 'Leistungen', href: '#leistungen' },
                    { label: 'Projekte', href: '#projekte' },
                    { label: 'Preise', href: '#preise' },
                    { label: 'Kontakt', href: '#kontakt' },
                ].map(l => (
                    <a key={l.href} href={l.href} style={{ fontSize: '0.85rem', color: 'var(--text-muted)', transition: 'color 0.2s' }}
                        onMouseEnter={e => e.target.style.color = 'var(--text)'}
                        onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
                    >{l.label}</a>
                ))}
            </nav>

            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                © {new Date().getFullYear()} Dom Web Agency
            </span>
        </div>
    </footer>
);

export default Footer;
