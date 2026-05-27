import { useMemo } from 'react';

const Particles = () => {
    const particles = useMemo(() => {
        return Array.from({ length: 18 }).map((_, i) => {
            const top = Math.random() * 100;
            const left = Math.random() * 100;
            const dx = (Math.random() - 0.5) * 80;
            const dy = (Math.random() - 0.5) * 80;
            const dur = 8 + Math.random() * 10;
            const delay = Math.random() * 6;
            const opacity = 0.2 + Math.random() * 0.2;
            return { i, top, left, dx, dy, dur, delay, opacity };
        });
    }, []);

    return (
        <>
            {particles.map((p) => (
                <span
                    key={p.i}
                    className="particle"
                    style={{
                        top: `${p.top}%`,
                        left: `${p.left}%`,
                        opacity: p.opacity,
                        '--dx': `${p.dx}px`,
                        '--dy': `${p.dy}px`,
                        animation: `float-particle ${p.dur}s ease-in-out ${p.delay}s infinite`,
                    }}
                />
            ))}
        </>
    );
};

export const Hero = () => {
    return (
        <section
            id="top"
            style={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '120px 32px 80px',
                overflow: 'hidden',
            }}
            data-testid="hero-section"
        >
            <div className="hero-mesh" aria-hidden="true" />
            <div className="dot-grid" aria-hidden="true" />
            <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }} aria-hidden="true">
                <Particles />
            </div>

            <div style={{ position: 'relative', zIndex: 3, textAlign: 'center', maxWidth: 720 }}>
                <div
                    className="mono"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: 10,
                        background: 'rgba(24,180,212,0.08)',
                        border: '0.5px solid rgba(24,180,212,0.2)',
                        color: 'var(--cyan)',
                        padding: '4px 14px',
                        borderRadius: 3,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                    }}
                    data-testid="hero-pill"
                >
                    <span className="pulse-dot" />
                    LIVE · EU MARKET INTELLIGENCE · 60+ EXCHANGES TRACKED
                </div>

                <h1
                    className="h1-tight"
                    style={{
                        fontSize: 'clamp(40px, 7vw, 64px)',
                        margin: '32px 0 24px',
                        color: 'var(--text)',
                    }}
                    data-testid="hero-headline"
                >
                    All Signal.
                    <br />
                    <span style={{ color: 'var(--cyan)' }}>0</span> Guess.
                </h1>

                <p
                    style={{
                        fontSize: 18,
                        color: 'var(--muted)',
                        maxWidth: 520,
                        margin: '0 auto 40px',
                        lineHeight: 1.55,
                    }}
                    data-testid="hero-subline"
                >
                    Real-time intelligence for crypto exchanges operating in the EU market. Regulatory signals.
                    Competitor moves. BD opportunities.
                </p>

                <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button
                        className="btn-primary"
                        style={{ fontSize: 13, padding: '12px 24px' }}
                        data-testid="hero-cta-dashboard"
                    >
                        Open Dashboard →
                    </button>
                    <button
                        className="btn-outline-cyan"
                        style={{ fontSize: 13, padding: '12px 24px' }}
                        data-testid="hero-cta-scores"
                    >
                        View Exchange Scores →
                    </button>
                </div>

                <div
                    className="mono scroll-hint"
                    style={{
                        marginTop: 96,
                        fontSize: 10,
                        color: 'var(--dim)',
                        letterSpacing: '0.2em',
                    }}
                    data-testid="hero-scroll-hint"
                >
                    ↓ SCROLL
                </div>
            </div>
        </section>
    );
};
