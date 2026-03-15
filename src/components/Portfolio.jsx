import { useScrollReveal } from '../hooks/animations';

const projects = [
    {
        id: 1, title: 'Bäckerei Müller', tag: 'Einzelseite', year: '2025',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&auto=format&fit=crop&q=85',
    },
    {
        id: 2, title: 'Physiotherapie Kern', tag: 'Gesundheit', year: '2025',
        image: 'https://images.unsplash.com/photo-1573883431205-98b5f10aaedb?w=900&auto=format&fit=crop&q=85',
    },
    {
        id: 3, title: 'Elektriker Vogt', tag: 'Handwerk', year: '2026',
        image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=900&auto=format&fit=crop&q=85',
    },
];

const ProjectRow = ({ p, index }) => {
    const [ref, visible] = useScrollReveal({ threshold: 0.1 });
    const [hovered, setHovered] = useState(false);
    const previewRef = useRef(null);

    const onMouseMove = (e) => {
        if (!previewRef.current) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        previewRef.current.style.left = `${x + 24}px`;
        previewRef.current.style.top = `${y - 80}px`;
    };

    return (
        <div
            ref={ref}
            style={{
                display: 'grid',
                gridTemplateColumns: '40px 1fr auto auto',
                alignItems: 'center',
                padding: '28px 0',
                borderTop: '1px solid var(--border)',
                gap: 32,
                cursor: 'pointer',
                position: 'relative',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateX(0)' : 'translateX(-20px)',
                transition: `opacity 0.5s ease ${index * 100}ms, transform 0.5s ease ${index * 100}ms`,
                overflow: 'visible',
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onMouseMove={onMouseMove}
        >
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 700 }}>0{p.id}</span>

            <h3 style={{
                fontSize: 'clamp(1.2rem, 2vw, 2rem)', fontWeight: 700,
                transition: 'color 0.2s',
                color: hovered ? 'var(--accent)' : 'var(--text)',
            }}>
                {p.title}
            </h3>

            <span style={{
                padding: '4px 12px', border: '1px solid var(--border)',
                borderRadius: 2, fontSize: '0.75rem', color: 'var(--text-muted)',
                transition: 'border-color 0.2s, color 0.2s',
                ...(hovered ? { borderColor: 'var(--accent)', color: 'var(--accent)' } : {}),
            }}>{p.tag}</span>

            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', minWidth: 40, textAlign: 'right' }}>
                {p.year}
            </span>

            {/* Floating image preview on hover */}
            <div
                ref={previewRef}
                style={{
                    position: 'absolute',
                    width: 240,
                    height: 160,
                    borderRadius: 8,
                    overflow: 'hidden',
                    pointerEvents: 'none',
                    opacity: hovered ? 1 : 0,
                    transform: hovered ? 'scale(1) rotate(-1deg)' : 'scale(0.9) rotate(0deg)',
                    transition: 'opacity 0.3s ease, transform 0.4s cubic-bezier(0.16,1,0.3,1)',
                    zIndex: 10,
                    border: '1px solid var(--border)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
                }}
            >
                <img
                    src={p.image}
                    alt={p.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
            </div>

            {/* Bottom lime accent bar */}
            <div style={{
                position: 'absolute', left: 0, bottom: 0, height: 1,
                width: hovered ? '100%' : '0%',
                background: 'var(--accent)',
                transition: 'width 0.4s cubic-bezier(0.16,1,0.3,1)',
            }} />
        </div>
    );
};

// Need useState and useRef at the top
import { useState, useRef } from 'react';

const Portfolio = () => {
    const [titleRef, titleVisible] = useScrollReveal({ threshold: 0.3 });

    return (
        <section id="projekte" className="section" style={{ borderTop: '1px solid var(--border)' }}>
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64, flexWrap: 'wrap', gap: 16 }}>
                    <div>
                        <span className="section-label">Projekte</span>
                        <h2
                            ref={titleRef}
                            style={{
                                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                                opacity: titleVisible ? 1 : 0,
                                transform: titleVisible ? 'translateY(0)' : 'translateY(24px)',
                                transition: 'opacity 0.7s ease, transform 0.7s ease',
                            }}
                        >
                            Ausgewählte Arbeiten
                        </h2>
                    </div>
                </div>

                <div>
                    {projects.map((p, i) => <ProjectRow key={p.id} p={p} index={i} />)}
                    <div style={{ borderTop: '1px solid var(--border)' }} />
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
