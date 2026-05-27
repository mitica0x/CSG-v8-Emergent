const ITEMS = [
    { label: 'LIVE', live: true },
    'LAST SCAN: 06:00 UTC',
    '9 GAPS DETECTED',
    'T1 GAPS: 16',
    'EU SCORE: 2%',
    'LATENCY: 12ms',
    'SIGNAL: PREPARE',
    '60+ EXCHANGES TRACKED',
    'UPTIME: 99.9%',
];

const Track = () => (
    <div style={{ display: 'inline-flex', alignItems: 'center' }}>
        {ITEMS.map((it, idx) => {
            const isObj = typeof it === 'object';
            return (
                <span
                    key={idx}
                    className="mono"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '0 28px',
                        fontSize: 11,
                        color: isObj ? 'var(--emerald)' : 'var(--dim)',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        whiteSpace: 'nowrap',
                    }}
                >
                    {isObj && <span className="pulse-dot" />}
                    {isObj ? it.label : it}
                    <span style={{ color: 'var(--dim)', marginLeft: 28 }}>·</span>
                </span>
            );
        })}
    </div>
);

export const StatsTicker = () => {
    return (
        <section
            style={{
                background: '#0a0d1a',
                borderTop: '0.5px solid var(--border)',
                borderBottom: '0.5px solid var(--border)',
                padding: '14px 0',
                overflow: 'hidden',
            }}
            data-testid="stats-ticker"
        >
            <div className="marquee">
                <div className="marquee-track">
                    <Track />
                    <Track />
                </div>
            </div>
        </section>
    );
};
