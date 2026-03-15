import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const Contact = () => {
    const [sent, setSent] = useState(false);

    const onSubmit = (e) => {
        e.preventDefault();
        setSent(true);
        setTimeout(() => setSent(false), 4000);
        e.target.reset();
    };

    const inputStyle = {
        width: '100%',
        background: 'var(--bg-surface)',
        border: '1px solid var(--border)',
        borderRadius: 4,
        padding: '14px 16px',
        color: 'var(--text)',
        fontFamily: 'var(--font)',
        fontSize: '0.95rem',
        outline: 'none',
        transition: 'border-color 0.2s',
    };

    return (
        <section id="kontakt" className="section" style={{ borderTop: '1px solid var(--border)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }} className="contact-grid">

                    {/* Left */}
                    <div>
                        <span className="section-label">Kontakt</span>
                        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: 24 }}>
                            Bereit für deinen<br />
                            <span style={{ color: 'var(--accent)' }}>neuen Auftritt?</span>
                        </h2>
                        <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, maxWidth: 400, marginBottom: 48 }}>
                            Schreib mir kurz, was du brauchst — und ich melde mich innerhalb von 24 Stunden mit einem kostenlosen Angebot.
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>hello@domweb.ch</div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Zürich, Schweiz</div>
                        </div>
                    </div>

                    {/* Form */}
                    <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="form-row">
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 8, fontWeight: 600, letterSpacing: '0.05em' }}>NAME</label>
                                <input type="text" required style={inputStyle}
                                    onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 8, fontWeight: 600, letterSpacing: '0.05em' }}>EMAIL</label>
                                <input type="email" required style={inputStyle}
                                    onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                                />
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 8, fontWeight: 600, letterSpacing: '0.05em' }}>DEIN PROJEKT</label>
                            <textarea rows={5} required style={{ ...inputStyle, resize: 'vertical' }}
                                onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                                onBlur={e => e.target.style.borderColor = 'var(--border)'}
                                placeholder="Was machst du? Was brauchst du?"
                            />
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }} disabled={sent}>
                            {sent ? 'Gesendet ✓' : <><ArrowRight size={16} /> Anfrage senden</>}
                        </button>
                    </form>
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </section>
    );
};

export default Contact;
