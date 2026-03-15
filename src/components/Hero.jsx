import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useCounter } from '../hooks/animations';

/** Text scramble effect: cycles through random chars before settling */
const useTextScramble = (finalText, delay = 400) => {
    const chars = '!<>-_\\/[]{}—=+*^?#';
    const [display, setDisplay] = useState('');
    useEffect(() => {
        const timeout = setTimeout(() => {
            let iteration = 0;
            const total = finalText.length * 3;
            const interval = setInterval(() => {
                setDisplay(
                    finalText
                        .split('')
                        .map((char, idx) => {
                            if (idx < iteration / 3) return char;
                            return chars[Math.floor(Math.random() * chars.length)];
                        })
                        .join('')
                );
                iteration++;
                if (iteration >= total) {
                    clearInterval(interval);
                    setDisplay(finalText);
                }
            }, 40);
            return () => clearInterval(interval);
        }, delay);
        return () => clearTimeout(timeout);
    }, [finalText]);
    return display;
};

const StatItem = ({ value, suffix, label }) => {
    const [ref, count] = useCounter(value);
    return (
        <div ref={ref} style={{ minWidth: 120 }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1 }}>
                {count}{suffix}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 6, fontWeight: 500 }}>{label}</div>
        </div>
    );
};

const Hero = () => {
    const scrambled = useTextScramble('verkaufen.', 600);

    return (
        <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: 80, position: 'relative', overflow: 'hidden' }}>

            {/* Noise texture overlay */}
            <div style={{
                position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'repeat',
            }} />

            {/* Large faint background number */}
            <div style={{
                position: 'absolute', right: '-5vw', top: '50%', transform: 'translateY(-50%)',
                fontSize: 'clamp(14rem, 25vw, 34rem)', fontWeight: 900, color: 'rgba(255,255,255,0.02)',
                userSelect: 'none', lineHeight: 1, letterSpacing: '-0.05em', zIndex: 0,
                fontVariantNumeric: 'tabular-nums',
            }}>01</div>

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div className="fade-up d1" style={{
                    display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 32,
                    fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.14em',
                    textTransform: 'uppercase', color: 'var(--text-muted)',
                }}>
                    <span style={{ width: 40, height: 1, background: 'var(--accent)', display: 'inline-block' }} />
                    Webdesign für lokale Unternehmen
                </div>

                <h1 className="fade-up d2" style={{
                    fontSize: 'clamp(3.5rem, 7vw + 1rem, 8.5rem)',
                    maxWidth: 1000,
                    lineHeight: 0.95,
                    marginBottom: 40,
                    fontWeight: 900,
                }}>
                    Websites,<br />
                    die&nbsp;<span style={{ color: 'var(--accent)' }}>{scrambled || ' '}</span>
                </h1>

                <p className="fade-up d3" style={{
                    fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: 500,
                    marginBottom: 52, lineHeight: 1.75,
                }}>
                    Schnelle, moderne Einzelseiten-Websites für kleine Unternehmen in der Region — klar, professionell, und ohne Schnickschnack.
                </p>

                <div className="fade-up d4" style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
                    <a href="#kontakt" className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '0.95rem' }}>
                        Projekt starten <ArrowRight size={16} />
                    </a>
                    <a href="#projekte" className="btn btn-ghost" style={{ padding: '16px 32px', fontSize: '0.95rem' }}>
                        Arbeiten ansehen
                    </a>
                </div>

                {/* Stats strip */}
                <div style={{
                    display: 'flex', gap: 56, marginTop: 100, flexWrap: 'wrap',
                    paddingTop: 48, borderTop: '1px solid var(--border)',
                }}>
                    <StatItem value={10} suffix="+" label="Projekte umgesetzt" />
                    <StatItem value={100} suffix="%" label="Kundenzufriedenheit" />
                    <StatItem value={14} suffix=" Tage" label="Durchschn. Lieferzeit" />
                </div>
            </div>
        </section>
    );
};

export default Hero;
