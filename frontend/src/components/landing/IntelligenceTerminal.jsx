import { useReveal } from '../../hooks/useReveal';

const SIGNALS = [
    {
        dot: 'var(--cyan)',
        code: 'LIQUIDITY_INFLOW_V3',
        src: 'Source: Tier-1 Exchanges',
        value: '+$240.2M',
        valueColor: 'var(--emerald)',
        time: '0:15 AGO',
    },
    {
        dot: 'var(--lime)',
        code: 'ON_CHAIN_HEURISTICS',
        src: 'Whale wallet rebalancing',
        value: 'STABLE',
        valueColor: 'var(--lime)',
        time: '1:25 AGO',
    },
    {
        dot: 'var(--rust)',
        code: 'VOLATILITY_SPIKE_X',
        src: 'Deviation: 4.2 Sigma',
        value: 'CRITICAL',
        valueColor: 'var(--rust)',
        time: '3:55 AGO',
    },
];

const SignalRow = ({ s }) => (
    <div
        style={{
            display: 'grid',
            gridTemplateColumns: '14px 1fr auto auto',
            alignItems: 'center',
            gap: 16,
            padding: '14px 16px',
            borderBottom: '0.5px solid rgba(255,255,255,0.04)',
        }}
    >
        <span
            style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: s.dot,
                boxShadow: `0 0 8px ${s.dot}`,
            }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span className="mono" style={{ fontSize: 11, color: 'var(--text)', letterSpacing: '0.06em' }}>
                {s.code}
            </span>
            <span style={{ fontSize: 11, color: 'var(--muted)' }}>{s.src}</span>
        </div>
        <span className="mono" style={{ fontSize: 12, fontWeight: 700, color: s.valueColor }}>
            {s.value}
        </span>
        <span className="mono" style={{ fontSize: 9, color: 'var(--dim)', letterSpacing: '0.1em' }}>
            {s.time}
        </span>
    </div>
);

export const IntelligenceTerminal = () => {
    const { ref, visible } = useReveal();

    return (
        <section
            ref={ref}
            id="terminal"
            className={`reveal ${visible ? 'in' : ''}`}
            style={{ padding: '96px 32px' }}
            data-testid="intelligence-terminal"
        >
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                <div style={{ marginBottom: 36 }}>
                    <div
                        className="mono tracking-tag"
                        style={{ fontSize: 10, color: 'var(--dim)', marginBottom: 14 }}
                    >
                        INTELLIGENCE TERMINAL
                    </div>
                    <h2 className="h2-tight" style={{ fontSize: 36, margin: 0 }}>
                        One terminal. <span style={{ color: 'var(--muted)' }}>Every signal that matters.</span>
                    </h2>
                </div>

                <div
                    style={{
                        background: 'var(--card)',
                        border: '0.5px solid rgba(255,255,255,0.12)',
                        borderRadius: 3,
                        overflow: 'hidden',
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '14px 18px',
                            borderBottom: '0.5px solid var(--border)',
                            background: 'rgba(255,255,255,0.015)',
                        }}
                    >
                        <span
                            className="mono"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 8,
                                fontSize: 10,
                                color: 'var(--emerald)',
                                letterSpacing: '0.12em',
                            }}
                        >
                            <span className="pulse-dot" />
                            LIVE RADAR ACTIVE
                        </span>
                        <span
                            className="mono"
                            style={{ fontSize: 10, color: 'var(--dim)', letterSpacing: '0.1em' }}
                        >
                            TPS: 4.2k · LATENCY: 12ms · UPTIME: 99.9%
                        </span>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'minmax(260px, 340px) 1fr',
                            gap: 0,
                        }}
                    >
                        <div
                            style={{
                                padding: '24px 22px',
                                borderLeft: '3px solid var(--emerald)',
                                borderRight: '0.5px solid var(--border)',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 10,
                            }}
                            data-testid="signal-verdict"
                        >
                            <span
                                className="mono"
                                style={{
                                    fontSize: 9,
                                    color: 'var(--dim)',
                                    letterSpacing: '0.16em',
                                }}
                            >
                                SIGNAL VERDICT
                            </span>
                            <span style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em' }}>PREPARE</span>
                            <div style={{ display: 'flex', gap: 6, marginTop: 4, flexWrap: 'wrap' }}>
                                <span
                                    className="mono"
                                    style={{
                                        fontSize: 9,
                                        background: 'rgba(13,190,130,0.1)',
                                        color: 'var(--emerald)',
                                        border: '0.5px solid rgba(13,190,130,0.25)',
                                        padding: '3px 8px',
                                        borderRadius: 2,
                                        letterSpacing: '0.08em',
                                    }}
                                >
                                    CONFIDENCE: 68.4%
                                </span>
                                <span
                                    className="mono"
                                    style={{
                                        fontSize: 9,
                                        background: 'rgba(112,168,72,0.1)',
                                        color: 'var(--lime)',
                                        border: '0.5px solid rgba(112,168,72,0.25)',
                                        padding: '3px 8px',
                                        borderRadius: 2,
                                        letterSpacing: '0.08em',
                                    }}
                                >
                                    THREAT: LOW
                                </span>
                            </div>
                        </div>

                        <div>
                            {SIGNALS.map((s) => (
                                <SignalRow key={s.code} s={s} />
                            ))}
                        </div>
                    </div>

                    <div style={{ padding: '20px 18px', display: 'flex', justifyContent: 'center' }}>
                        <button
                            className="btn-primary"
                            style={{ fontSize: 13, padding: '12px 24px' }}
                            data-testid="terminal-cta"
                        >
                            Access Full Terminal →
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};
