import { useReveal } from '../../hooks/useReveal';

const Chip = ({ label, color, rgb }) => (
    <span
        className="mono"
        style={{
            fontSize: 10,
            color,
            background: `rgba(${rgb}, 0.08)`,
            border: `0.5px solid rgba(${rgb}, 0.25)`,
            padding: '5px 12px',
            borderRadius: 3,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
        }}
    >
        {label}
    </span>
);

export const AdvertiseCTA = () => {
    const { ref, visible } = useReveal();

    return (
        <section
            ref={ref}
            id="advertise"
            className={`reveal ${visible ? 'in' : ''}`}
            style={{ padding: '96px 32px', background: 'var(--bg-alt)' }}
            data-testid="advertise-cta"
        >
            <div
                style={{
                    maxWidth: 1100,
                    margin: '0 auto',
                    background: 'var(--card)',
                    border: '0.5px solid rgba(24,180,212,0.2)',
                    borderRadius: 3,
                    padding: 48,
                }}
            >
                <div
                    className="mono tracking-tag"
                    style={{ fontSize: 10, color: 'var(--cyan)', marginBottom: 14 }}
                >
                    ADVERTISING & PARTNERSHIPS
                </div>
                <h2 className="h2-tight" style={{ fontSize: 32, margin: '0 0 14px', maxWidth: 720 }}>
                    Reach the people who run crypto exchanges.
                </h2>
                <p style={{ fontSize: 15, color: 'var(--muted)', maxWidth: 620, margin: '0 0 28px', lineHeight: 1.55 }}>
                    CoinSiglieri is where EU market operators and CMOs monitor the field. Your brand, in the room where
                    decisions are made.
                </p>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
                    <Chip label="Featured Placement" color="var(--rust)" rgb="232,112,58" />
                    <Chip label="Match Engine Priority" color="var(--cyan)" rgb="24,180,212" />
                    <Chip label="Sponsored Article" color="var(--lime)" rgb="112,168,72" />
                </div>

                <div
                    className="mono"
                    style={{
                        fontSize: 11,
                        color: 'var(--dim)',
                        marginBottom: 28,
                        letterSpacing: '0.06em',
                    }}
                >
                    NO PUBLIC PRICING — CUSTOM PACKAGES. RESPONSE WITHIN 24H.
                </div>

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <button
                        style={{
                            background: 'var(--cyan)',
                            color: 'var(--bg)',
                            padding: '12px 22px',
                            fontSize: 13,
                            fontWeight: 700,
                            borderRadius: 3,
                            transition: 'all 150ms ease',
                        }}
                        data-testid="advertise-cta-mediakit"
                    >
                        Get a media kit →
                    </button>
                    <button
                        className="btn-outline-cyan"
                        style={{ padding: '12px 22px', fontSize: 13 }}
                        data-testid="advertise-cta-telegram"
                    >
                        DM @coinsiglieri on Telegram
                    </button>
                </div>
            </div>
        </section>
    );
};
