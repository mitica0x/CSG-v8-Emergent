import { useEffect, useState } from 'react';

const links = ['Compare', 'Products', 'About', 'Advertise'];

export const Nav = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav
            className={`nav-bar ${scrolled ? 'scrolled' : ''}`}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                height: 64,
                zIndex: 50,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 48px',
            }}
            data-testid="main-nav"
        >
            <a href="#top" style={{ fontSize: 14, fontWeight: 700, letterSpacing: '-0.01em' }} data-testid="brand-logo">
                CoinSiglieri
            </a>

            <div style={{ display: 'flex', gap: 36 }} data-testid="nav-links">
                {links.map((l) => (
                    <a
                        key={l}
                        href={`#${l.toLowerCase()}`}
                        className="mono tracking-tag"
                        style={{ fontSize: 11, color: 'var(--muted)', transition: 'color 150ms ease' }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}
                        data-testid={`nav-link-${l.toLowerCase()}`}
                    >
                        {l}
                    </a>
                ))}
            </div>

            <button
                className="btn-primary"
                style={{ fontSize: 12, padding: '8px 18px' }}
                data-testid="nav-cta-open-intelligence"
            >
                Open Intelligence →
            </button>
        </nav>
    );
};
