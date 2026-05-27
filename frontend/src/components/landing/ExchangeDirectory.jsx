import { useEffect, useState } from 'react';
import { useReveal } from '../../hooks/useReveal';
import { ExchangeLogo } from './ExchangeLogo';

const scoreColor = (s) => {
    if (s >= 85) return 'var(--emerald)';
    if (s >= 75) return 'var(--cyan)';
    if (s >= 65) return 'var(--lime)';
    return 'var(--muted)';
};

const Tag = ({ label, color, rgb }) => (
    <span
        className="mono"
        style={{
            fontSize: 9,
            background: `rgba(${rgb}, 0.08)`,
            color,
            border: `0.5px solid rgba(${rgb}, 0.2)`,
            padding: '2px 8px',
            borderRadius: 2,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
        }}
    >
        {label}
    </span>
);

const MiniBar = ({ label, value, color, animate }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span
            className="mono"
            style={{ fontSize: 8, color: 'var(--dim)', letterSpacing: '0.1em', textTransform: 'uppercase' }}
        >
            {label}
        </span>
        <div className="mini-bar">
            <div
                className="mini-bar-fill"
                style={{ width: animate ? `${value}%` : '0%', background: color }}
            />
        </div>
    </div>
);

const Featured = ({ animate }) => (
    <div
        style={{
            background: 'var(--card)',
            border: '0.5px solid rgba(232,112,58,0.25)',
            borderLeft: '3px solid #e8703a',
            borderRadius: 3,
            padding: '20px 24px',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            flexWrap: 'wrap',
            marginBottom: 32,
        }}
        data-testid="featured-bybit"
    >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 220 }}>
            <span
                className="mono"
                style={{
                    fontSize: 9,
                    background: 'rgba(232,112,58,0.1)',
                    color: 'var(--rust)',
                    border: '0.5px solid rgba(232,112,58,0.2)',
                    padding: '3px 10px',
                    borderRadius: 2,
                    letterSpacing: '0.12em',
                    width: 'fit-content',
                }}
            >
                FEATURED
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <ExchangeLogo domain="bybit.com" initials="BY" accent="rgba(232,112,58,0.15)" accentText="#e8703a" />
                <span style={{ fontSize: 16, fontWeight: 600 }}>Bybit</span>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <Tag label="MiCAR Licensed" color="var(--emerald)" rgb="13,190,130" />
                <Tag label="Crypto Card" color="var(--cyan)" rgb="24,180,212" />
                <Tag label="Futures" color="var(--lime)" rgb="112,168,72" />
            </div>
        </div>

        <div style={{ flex: 1, minWidth: 280, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                <span className="mono" style={{ fontSize: 32, fontWeight: 700 }}>
                    94
                </span>
                <span className="mono" style={{ fontSize: 14, color: 'var(--dim)' }}>
                    /100
                </span>
            </div>
            <div className="score-bar">
                <div
                    className="score-bar-fill"
                    style={{ width: animate ? '94%' : '0%', background: 'var(--emerald)' }}
                />
            </div>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <MiniBar label="Security" value={96} color="var(--emerald)" animate={animate} />
                <MiniBar label="PoR" value={92} color="var(--emerald)" animate={animate} />
                <MiniBar label="Compliance" value={90} color="var(--cyan)" animate={animate} />
                <MiniBar label="Liquidity" value={95} color="var(--emerald)" animate={animate} />
                <MiniBar label="Track Record" value={88} color="var(--cyan)" animate={animate} />
            </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
            <a
                href="https://bybit.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                    background: 'var(--rust)',
                    color: 'var(--bg)',
                    padding: '10px 24px',
                    borderRadius: 3,
                    fontSize: 12,
                    fontWeight: 700,
                    transition: 'all 150ms ease',
                }}
                data-testid="featured-cta-bybit"
            >
                Visit Bybit →
            </a>
            <span
                className="mono"
                style={{ fontSize: 9, color: 'var(--dim)', letterSpacing: '0.08em' }}
            >
                Affiliate disclosure
            </span>
        </div>
    </div>
);

const HEADERS = ['RANK', 'EXCHANGE', 'TAGS', 'SCORE', 'SECURITY', 'COMPLIANCE', 'LIQUIDITY', 'ACTION'];

const ROWS = [
    {
        rank: 1,
        name: 'Binance',
        domain: 'binance.com',
        initials: 'BN',
        accent: 'rgba(240,185,11,0.15)',
        accentText: '#f0b90b',
        tags: [
            { label: 'Top Volume', color: 'var(--cyan)', rgb: '24,180,212' },
            { label: 'Spot', color: 'var(--emerald)', rgb: '13,190,130' },
        ],
        score: 88,
        sec: 92,
        comp: 84,
        liq: 96,
    },
    {
        rank: 2,
        name: 'Kraken',
        domain: 'kraken.com',
        initials: 'KR',
        accent: 'rgba(123,90,240,0.15)',
        accentText: '#7b5af0',
        tags: [
            { label: 'EU Friendly', color: 'var(--emerald)', rgb: '13,190,130' },
            { label: 'Fiat Rails', color: 'var(--lime)', rgb: '112,168,72' },
        ],
        score: 84,
        sec: 90,
        comp: 88,
        liq: 80,
    },
    {
        rank: 3,
        name: 'OKX',
        domain: 'okx.com',
        initials: 'OK',
        accent: 'rgba(255,255,255,0.08)',
        accentText: '#e4e4e7',
        tags: [
            { label: 'Derivatives', color: 'var(--rust)', rgb: '232,112,58' },
            { label: 'Web3 Wallet', color: 'var(--cyan)', rgb: '24,180,212' },
        ],
        score: 82,
        sec: 86,
        comp: 80,
        liq: 88,
    },
];

const Row = ({ row, index, animate }) => {
    const delay = index * 60;
    return (
        <div
            className="exch-row"
            style={{
                display: 'grid',
                gridTemplateColumns: '60px 1.4fr 1.6fr 1fr 1fr 1fr 1fr 1fr',
                gap: 16,
                alignItems: 'center',
                padding: '16px 24px',
                borderBottom: '0.5px solid rgba(255,255,255,0.04)',
            }}
            data-testid={`exch-row-${row.name.toLowerCase()}`}
        >
            <span className="mono" style={{ fontSize: 13, color: 'var(--dim)' }}>
                #{row.rank}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <ExchangeLogo domain={row.domain} initials={row.initials} accent={row.accent} accentText={row.accentText} />
                <span style={{ fontSize: 14, fontWeight: 600 }}>{row.name}</span>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {row.tags.map((t) => (
                    <Tag key={t.label} label={t.label} color={t.color} rgb={t.rgb} />
                ))}
            </div>
            <span className="mono" style={{ fontSize: 18, fontWeight: 700, color: scoreColor(row.score) }}>
                {row.score}
            </span>
            <div className="score-bar">
                <div
                    className="score-bar-fill"
                    style={{
                        width: animate ? `${row.sec}%` : '0%',
                        background: scoreColor(row.sec),
                        transitionDelay: `${delay}ms`,
                    }}
                />
            </div>
            <div className="score-bar">
                <div
                    className="score-bar-fill"
                    style={{
                        width: animate ? `${row.comp}%` : '0%',
                        background: scoreColor(row.comp),
                        transitionDelay: `${delay + 60}ms`,
                    }}
                />
            </div>
            <div className="score-bar">
                <div
                    className="score-bar-fill"
                    style={{
                        width: animate ? `${row.liq}%` : '0%',
                        background: scoreColor(row.liq),
                        transitionDelay: `${delay + 120}ms`,
                    }}
                />
            </div>
            <a
                href={`https://${row.domain}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mono"
                style={{ fontSize: 11, color: 'var(--cyan)', letterSpacing: '0.08em' }}
                data-testid={`exch-visit-${row.name.toLowerCase()}`}
            >
                Visit →
            </a>
        </div>
    );
};

export const ExchangeDirectory = () => {
    const { ref, visible } = useReveal();
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        if (visible) {
            const t = setTimeout(() => setAnimate(true), 100);
            return () => clearTimeout(t);
        }
    }, [visible]);

    return (
        <section
            ref={ref}
            id="compare"
            className={`reveal ${visible ? 'in' : ''}`}
            style={{ padding: '96px 32px', background: 'var(--bg)' }}
            data-testid="exchange-directory"
        >
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                <div style={{ marginBottom: 36 }}>
                    <div
                        className="mono tracking-tag"
                        style={{ fontSize: 10, color: 'var(--dim)', marginBottom: 14 }}
                    >
                        EXCHANGE DIRECTORY
                    </div>
                    <h2 className="h2-tight" style={{ fontSize: 36, margin: '0 0 14px' }}>
                        Find the right exchange.
                    </h2>
                    <span
                        className="mono"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            fontSize: 10,
                            color: 'var(--emerald)',
                            background: 'rgba(13,190,130,0.08)',
                            border: '0.5px solid rgba(13,190,130,0.25)',
                            padding: '4px 12px',
                            borderRadius: 3,
                            letterSpacing: '0.12em',
                        }}
                    >
                        ALL SIGNAL. 0 GUESS.
                    </span>
                </div>

                <Featured animate={animate} />

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '60px 1.4fr 1.6fr 1fr 1fr 1fr 1fr 1fr',
                        gap: 16,
                        padding: '14px 24px',
                        borderBottom: '0.5px solid var(--border)',
                    }}
                >
                    {HEADERS.map((h) => (
                        <span
                            key={h}
                            className="mono"
                            style={{
                                fontSize: 9,
                                color: 'var(--dim)',
                                letterSpacing: '0.12em',
                                textTransform: 'uppercase',
                            }}
                        >
                            {h}
                        </span>
                    ))}
                </div>

                {ROWS.map((r, i) => (
                    <Row key={r.name} row={r} index={i} animate={animate} />
                ))}

                <div style={{ textAlign: 'center', marginTop: 36 }}>
                    <a
                        href="#all-exchanges"
                        className="mono"
                        style={{
                            fontSize: 12,
                            color: 'var(--cyan)',
                            letterSpacing: '0.08em',
                            borderBottom: '0.5px solid rgba(24,180,212,0.4)',
                            paddingBottom: 4,
                        }}
                        data-testid="cta-view-all-exchanges"
                    >
                        View all 60+ exchanges →
                    </a>
                </div>
            </div>
        </section>
    );
};
