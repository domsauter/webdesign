import { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Leistungen', href: '#leistungen' },
    { label: 'Projekte', href: '#projekte' },
    { label: 'Preise', href: '#preise' },
  ];

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '20px 0',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      background: scrolled ? 'rgba(10,10,10,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Logo */}
        <a href="#" style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.04em', zIndex: 110 }}>
          dom<span style={{ color: 'var(--accent)' }}>web</span>
        </a>

        {/* Desktop nav */}
        <nav style={{ display: 'flex', gap: '36px', alignItems: 'center' }} className="desktop-nav">
          {links.map(l => (
            <a key={l.href} href={l.href} style={{
              fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)',
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.target.style.color = 'var(--text)'}
              onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
            >
              {l.label}
            </a>
          ))}
          <a href="#kontakt" className="btn btn-primary" style={{ padding: '10px 20px', fontSize: '0.85rem' }}>
            Kontakt
          </a>
        </nav>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} className="hamburger"
          style={{ background: 'transparent', color: 'var(--text)', display: 'none', zIndex: 110 }}>
          <span style={{ display: 'block', width: 22, height: 2, background: 'currentColor', marginBottom: 5, transition: 'all 0.2s', transform: open ? 'translateY(7px) rotate(45deg)' : 'none' }} />
          <span style={{ display: 'block', width: 22, height: 2, background: 'currentColor', opacity: open ? 0 : 1, transition: 'opacity 0.2s' }} />
          <span style={{ display: 'block', width: 22, height: 2, background: 'currentColor', marginTop: 5, transition: 'all 0.2s', transform: open ? 'translateY(-7px) rotate(-45deg)' : 'none' }} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          position: 'fixed', inset: 0, background: 'var(--bg)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 40, zIndex: 105
        }}>
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ fontSize: '2rem', fontWeight: 700 }}>
              {l.label}
            </a>
          ))}
          <a href="#kontakt" onClick={() => setOpen(false)} className="btn btn-primary">Kontakt</a>
        </div>
      )}

      <style>{`
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
