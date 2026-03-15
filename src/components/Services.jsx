import { useScrollReveal, useTilt } from '../hooks/animations';

const services = [
    {
        number: '01',
        title: 'Einzelseiten-Website',
        desc: 'Alles auf einer Seite – schnell, klar und ohne unnötigen Aufwand. Perfekt für lokale Einzelunternehmer.'
    },
    {
        number: '02',
        title: 'Mobil-optimiert',
        desc: 'Über 70% der Besucher kommen vom Handy. Deine Website läuft auf jedem Gerät flüssig und professionell.'
    },
    {
        number: '03',
        title: 'Lokales SEO',
        desc: 'Damit Kunden aus deiner Region dich bei Google finden – mit den richtigen Keywords und Meta-Daten.'
    },
    {
        number: '04',
        title: 'Schnell & sicher',
        desc: 'Moderne Technik, kurze Ladezeiten und HTTPS-Standard. Eine Website, auf die du dich verlassen kannst.'
    },
];

const ServiceCard = ({ s }) => {
    const tiltRef = useTilt(6);
    const [revealRef, visible] = useScrollReveal({ threshold: 0.1 });

    return (
        <div
            ref={(el) => { if (el) { tiltRef.current = el; revealRef.current = el; } }}
            style={{
                padding: '40px 32px',
                background: '#111',
                border: '1px solid var(--border)',
                borderRadius: 8,
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(32px)',
                transition: `opacity 0.6s ease ${parseInt(s.number) * 80}ms, transform 0.6s ease ${parseInt(s.number) * 80}ms`,
                transformOrigin: 'center',
                willChange: 'transform',
                cursor: 'default',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Accent hover glow in top left */}
            <div style={{
                position: 'absolute', top: -60, left: -60,
                width: 160, height: 160, borderRadius: '50%',
                background: 'var(--accent)', opacity: 0.04, filter: 'blur(40px)',
                pointerEvents: 'none',
            }} />
            <div style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 800, marginBottom: 24, letterSpacing: '0.1em' }}>
                {s.number}
            </div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: 14, fontWeight: 700 }}>{s.title}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>{s.desc}</p>
        </div>
    );
};

const Services = () => {
    const [titleRef, titleVisible] = useScrollReveal({ threshold: 0.3 });

    return (
        <section id="leistungen" className="section" style={{ borderTop: '1px solid var(--border)' }}>
            <div className="container">
                <span className="section-label">Leistungen</span>
                <h2
                    ref={titleRef}
                    style={{
                        fontSize: 'clamp(2rem, 4vw, 3.5rem)', maxWidth: 600, marginBottom: 72,
                        opacity: titleVisible ? 1 : 0,
                        transform: titleVisible ? 'translateY(0)' : 'translateY(24px)',
                        transition: 'opacity 0.7s ease, transform 0.7s ease',
                    }}
                >
                    Was du bekommst
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: 20,
                }}>
                    {services.map((s) => <ServiceCard key={s.number} s={s} />)}
                </div>
            </div>
        </section>
    );
};

export default Services;
