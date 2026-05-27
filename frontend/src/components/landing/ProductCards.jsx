import { useReveal } from '../../hooks/useReveal';

const Check = ({ color }) => (
    <span
        className="mono"
        style={{
            color,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 14,
            fontSize: 13,
            fontWeight: 700,
        }}
        aria-hidden="true"
    >
        ✓
    </span>
);

const FeatureLine = ({ children, color }) => (
    <li
        style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 10,
            padding: '6px 0',
            color: 'var(--text)',
            fontSize: 13,
        }}
    >
        <Check color={color} />
        <span style={{ color: 'rgba(228,228,231,0.85)' }}>{children}</span>
    </li>
);

const ProductCard = ({
    accent,
    accentRgb,
    statusLabel,
    statusBgRgba,
    statusBorderRgba,
    name,
    nameZero,
    tag,
    desc,
    features,
    divider,
    priceBlock,
    cta,
    ctaClass,
    testId,
}) => {
    return (
        <div
            className="card card-hover"
            style={{
                position: 'relative',
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
                border: `0.5px solid rgba(${accentRgb}, 0.25)`,
                overflow: 'hidden',
            }}
            data-testid={testId}
        >
            <span
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 2,
                    background: `linear-gradient(90deg, ${accent}, transparent)`,
                }}
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                    className="mono"
                    style={{
                        fontSize: 9,
                        fontWeight: 700,
                        background: statusBgRgba,
                        color: accent,
                        border: `0.5px solid ${statusBorderRgba}`,
                        padding: '3px 10px',
                        borderRadius: 3,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                    }}
                >
                    {statusLabel.includes('LIVE') && <span className="pulse-dot" />}
                    {statusLabel}
                </span>
            </div>

            <div>
                <h3 style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.025em', margin: 0 }}>
                    {name.split(nameZero).map((part, i, arr) => (
                        <span key={i}>
                            {part}
                            {i < arr.length - 1 && <span style={{ color: accent }}>{nameZero}</span>}
                        </span>
                    ))}
                </h3>
                <div
                    className="mono tracking-tag"
                    style={{ fontSize: 10, color: accent, marginTop: 8 }}
                >
                    {tag}
                </div>
            </div>

            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.55, margin: 0 }}>{desc}</p>

            <ul style={{ listStyle: 'none', padding: 0, margin: '4px 0 0' }}>
                {features.map((f) => (
                    <FeatureLine key={f} color={accent}>
                        {f}
                    </FeatureLine>
                ))}
            </ul>

            <div style={{ height: '0.5px', background: divider, margin: '8px 0' }} />

            {priceBlock}

            <button className={ctaClass} style={{ width: '100%', padding: '12px 16px', fontSize: 13, marginTop: 4 }}>
                {cta}
            </button>
        </div>
    );
};

export const ProductCards = () => {
    const { ref, visible } = useReveal();

    return (
        <section
            ref={ref}
            id="products"
            className={`reveal ${visible ? 'in' : ''}`}
            style={{ padding: '96px 32px', maxWidth: 1200, margin: '0 auto' }}
            data-testid="products-section"
        >
            <div style={{ marginBottom: 48 }}>
                <div
                    className="mono tracking-tag"
                    style={{ fontSize: 10, color: 'var(--dim)', marginBottom: 14 }}
                >
                    PRODUCTS
                </div>
                <h2 className="h2-tight" style={{ fontSize: 36, margin: '0 0 14px' }}>
                    Built by CoinSiglieri.
                </h2>
                <p style={{ fontSize: 16, color: 'var(--muted)', maxWidth: 560, margin: 0 }}>
                    Two products. Intelligence for exchanges. Execution protocol for AI agents.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 24 }}>
                <ProductCard
                    testId="product-card-coinsiglieri"
                    accent="#18b4d4"
                    accentRgb="24,180,212"
                    statusLabel="● LIVE"
                    statusBgRgba="rgba(24,180,212,0.1)"
                    statusBorderRgba="rgba(24,180,212,0.3)"
                    name="C0insiglieri"
                    nameZero="0"
                    tag="EU MARKET INTELLIGENCE"
                    desc="Real-time intelligence for crypto exchanges entering or operating in the EU market. Regulatory signals, competitor moves, BD opportunities."
                    features={[
                        'Regulatory & compliance signals',
                        'Competitor activity tracking',
                        'BD opportunity radar',
                        'Exchange scoring via C0insiglieri Score',
                    ]}
                    divider="rgba(255,255,255,0.07)"
                    priceBlock={
                        <div>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                                <span className="mono" style={{ fontSize: 32, fontWeight: 700, color: 'var(--text)' }}>
                                    $699
                                </span>
                                <span style={{ fontSize: 14, color: 'var(--dim)' }}>/month</span>
                            </div>
                            <div
                                className="mono"
                                style={{ fontSize: 10, color: 'var(--dim)', marginTop: 6, letterSpacing: '0.08em' }}
                            >
                                B2B · EXCHANGE-FACING · ACTIVE CLIENTS
                            </div>
                        </div>
                    }
                    cta="Access Dashboard →"
                    ctaClass="btn-outline-cyan"
                />

                <ProductCard
                    testId="product-card-axon"
                    accent="#D4A853"
                    accentRgb="212,168,83"
                    statusLabel="IN DEV"
                    statusBgRgba="rgba(212,168,83,0.08)"
                    statusBorderRgba="rgba(212,168,83,0.2)"
                    name="Ax0n"
                    nameZero="0"
                    tag="AI AGENT EXECUTION PROTOCOL"
                    desc="The routing layer AI agents need to trade. Connects financial intent to execution across protocols, without humans in the loop."
                    features={[
                        'Cross-protocol routing standard',
                        'EIP-4337 compliant execution',
                        'Risk manager + veto layer',
                        'Bybit API integrated (testnet)',
                    ]}
                    divider="rgba(255,255,255,0.07)"
                    priceBlock={
                        <div>
                            <div
                                className="mono"
                                style={{ fontSize: 11, color: 'var(--dim)', letterSpacing: '0.06em' }}
                            >
                                NODE FREE · LINK $99/MO · FLUX $499/MO
                            </div>
                        </div>
                    }
                    cta="Join Waitlist →"
                    ctaClass="btn-outline-amber"
                />
            </div>
        </section>
    );
};
