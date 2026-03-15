import { ArrowRight } from 'lucide-react';
import { useScrollReveal, useTilt } from '../hooks/animations';

const plans = [
    {
        name: 'Starter',
        price: '990',
        desc: 'Für den ersten professionellen Auftritt.',
        features: ['1 Einzelseite', 'Mobil-optimiert', 'Kontaktformular', 'Lokales SEO', '1 Jahr Hosting inklusive'],
    },
    {
        name: 'Standard',
        price: '1.890',
        popular: true,
        desc: 'Mehr Inhalt, mehr Wirkung.',
        features: ['Bis zu 5 Abschnitte', 'Galerie / Referenzen', 'Google Maps Integration', 'Analyse-Einrichtung', 'Priority-Support'],
    },
    {
        name: 'Premium',
        price: 'Anfrage',
        desc: 'Für anspruchsvollere Projekte.',
        features: ['Unbegrenzte Seiten', 'CMS / Blog', 'Online-Shop', 'Custom-Design', 'Persönliche Betreuung'],
    },
];

const PlanCard = ({ p, index }) => {
    const tiltRef = useTilt(5);
    const [revealRef, visible] = useScrollReveal({ threshold: 0.1 });

    return (
        <div
            ref={(el) => {
                if (el) {
                    tiltRef.current = el;
                    revealRef.current = el;
                }
            }}
            style={{
                padding: '40px 32px',
                background: p.popular ? 'rgba(232,255,72,0.04)' : 'transparent',
                border: p.popular ? '2px solid var(--accent)' : '1px solid var(--border)',
                borderRadius: 8,
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                transformOrigin: 'center',
                transition: `opacity 0.6s ease ${index * 120}ms, transform 0.6s ease ${index * 120}ms`,
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.97)',
                willChange: 'transform',
            }}
        >
            {p.popular && (
                <div style={{
                    position: 'absolute', top: -13, left: 24,
                    background: 'var(--accent)', color: '#000',
                    padding: '4px 14px', borderRadius: 2,
                    fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase',
                }}>
                    Empfohlen
                </div>
            )}

            <div style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 8 }}>{p.name}</div>
            <div style={{ fontSize: p.price === 'Anfrage' ? '2rem' : '3.2rem', fontWeight: 900, letterSpacing: '-0.04em', marginBottom: 8, lineHeight: 1 }}>
                {p.price === 'Anfrage' ? 'Auf Anfrage' : `€${p.price}`}
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 32 }}>{p.desc}</p>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 40, flex: 1 }}>
                {p.features.map(f => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.9rem' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '1rem', lineHeight: 1 }}>✓</span>
                        {f}
                    </li>
                ))}
            </ul>

            <a href="#kontakt" className={`btn ${p.popular ? 'btn-primary' : 'btn-ghost'}`} style={{ justifyContent: 'center' }}>
                {p.price === 'Anfrage' ? 'Kontakt aufnehmen' : 'Jetzt starten'} <ArrowRight size={14} />
            </a>
        </div>
    );
};

const Pricing = () => {
    const [titleRef, titleVisible] = useScrollReveal({ threshold: 0.2 });

    return (
        <section id="preise" className="section" style={{ borderTop: '1px solid var(--border)' }}>
            <div className="container">
                <span className="section-label">Preise</span>
                <h2
                    ref={titleRef}
                    style={{
                        fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: 16,
                        opacity: titleVisible ? 1 : 0,
                        transform: titleVisible ? 'translateY(0)' : 'translateY(24px)',
                        transition: 'opacity 0.7s ease, transform 0.7s ease',
                    }}
                >
                    Transparent. Fair. Fertig.
                </h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: 80, fontSize: '1rem', maxWidth: 500 }}>
                    Keine versteckten Kosten. Du weisst von Anfang an, was du bekommst.
                </p>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: 24,
                }}>
                    {plans.map((p, i) => <PlanCard key={p.name} p={p} index={i} />)}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
