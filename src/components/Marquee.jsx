/**
 * Horizontal auto-scrolling marquee strip.
 */
const items = [
    'Webdesign', 'UI/UX', 'React', 'Einzelseite', 'SEO', 'Branding', 'Conversion',
    'Responsive', 'Performance', 'Zürich', 'Lokale Kunden', 'Webdesign', 'UI/UX', 'React',
    'Einzelseite', 'SEO', 'Branding', 'Conversion', 'Responsive', 'Performance',
];

const Marquee = () => (
    <div style={{
        overflow: 'hidden',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        padding: '18px 0',
        whiteSpace: 'nowrap',
    }}>
        <div style={{ display: 'inline-flex', animation: 'marquee 25s linear infinite', gap: 0 }}>
            {[...items, ...items].map((item, i) => (
                <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 24, paddingRight: 24 }}>
                    <span style={{
                        fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em',
                        textTransform: 'uppercase', color: i % 5 === 0 ? 'var(--accent)' : 'var(--text-muted)'
                    }}>
                        {item}
                    </span>
                    <span style={{ color: 'var(--border)', fontSize: '1rem' }}>◆</span>
                </span>
            ))}
        </div>
        <style>{`
      @keyframes marquee {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
    `}</style>
    </div>
);

export default Marquee;
