import { useReveal } from '../../hooks/useReveal';

const CARDS = [
    {
        pct: '30%',
        name: 'Security',
        desc: 'Custody architecture, cold-storage ratio, audit history, incident record.',
        color: '#0dbe82',
    },
    {
        pct: '25%',
        name: 'Proof of Reserves',
        desc: 'Merkle attestation cadence, on-chain holdings, liability transparency.',
        color: '#18b4d4',
    },
    {
        pct: '20%',
        name: 'Compliance',
        desc: 'MiCAR readiness, licensing footprint, KYC/AML maturity.',
        color: '#70a848',
    },
    {
        pct: '15%',
        name: 'Liquidity',
        desc: 'Order-book depth, spread quality, real-volume verification.',
        color: '#e8703a',
    },
    {
        pct: '10%',
        name: 'Track Record',
        desc: 'Years live, downtime, regulatory actions, user reports.',
        color: 'rgba(255,255,255,0.55)',
    },
];

const SIGNAL = {
    name: 'Signal Layer',
    desc: 'Pre-incident signals — staff movements, on-chain patterns, regulatory radar. Intelligence subscribers only.',
};

const Card = ({ pct, name, desc, color }) => (
    <div
        className="card card-hover"
        style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8, minHeight: 168 }}
    >
        <span className="mono" style={{ fontSize: 22, fontWeight: 700, color }}>
            {pct}
        </span>
        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>{name}</span>
        <span style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.5 }}>{desc}</span>
    </div>
);

export const ScoreMethodology = () => {
    const { ref, visible } = useReveal();

    return (
        <section
            ref={ref}
            id="methodology"
            className={`reveal ${visible ? 'in' : ''}`}
            style={{ padding: '96px 32px', background: 'var(--bg-alt)' }}
            data-testid="score-methodology"
        >
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                <h2 className="h2-tight" style={{ fontSize: 36, margin: '0 0 14px' }}>
                    Scored by algorithm. <span style={{ color: 'var(--muted)' }}>Not by who pays us.</span>
                </h2>
                <p style={{ fontSize: 15, color: 'var(--muted)', maxWidth: 620, margin: '0 0 36px', lineHeight: 1.55 }}>
                    C<span style={{ color: 'var(--cyan)' }}>0</span>insiglieri Score is calculated across 5
                    independent dimensions. Sponsored placement does not affect organic ranking.
                </p>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                        gap: 14,
                    }}
                >
                    {CARDS.map((c) => (
                        <Card key={c.name} {...c} />
                    ))}

                    <div
                        className="card-hover"
                        style={{
                            padding: 18,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 8,
                            minHeight: 168,
                            background: 'rgba(24,180,212,0.03)',
                            border: '0.5px solid rgba(24,180,212,0.2)',
                            borderRadius: 3,
                            transition: 'all 150ms ease',
                        }}
                        data-testid="signal-layer-card"
                    >
                        <span className="mono" style={{ fontSize: 22, fontWeight: 700, color: 'var(--cyan)' }}>
                            +
                        </span>
                        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--cyan)' }}>{SIGNAL.name}</span>
                        <span style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.5 }}>{SIGNAL.desc}</span>
                    </div>
                </div>
            </div>
        </section>
    );
};
