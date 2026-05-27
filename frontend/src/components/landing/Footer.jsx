const TOP_LINKS = ['Compare', 'Find My Exchange', 'Advertise', 'Blog', 'About'];

const Col = ({ title, children }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <span
            className="mono tracking-tag"
            style={{ fontSize: 10, color: 'var(--dim)' }}
        >
            {title}
        </span>
        {children}
    </div>
);

const FooterLink = ({ children, color = 'var(--muted)', testId }) => (
    <a
        href="#"
        style={{ fontSize: 13, color, transition: 'color 150ms ease' }}
        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
        onMouseLeave={(e) => (e.currentTarget.style.color = color)}
        data-testid={testId}
    >
        {children}
    </a>
);

export const Footer = () => {
    return (
        <footer
            style={{
                background: 'var(--bg-deep)',
                borderTop: '0.5px solid var(--border)',
                padding: '48px 32px 32px',
            }}
            data-testid="footer"
        >
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap',
                        gap: 24,
                        paddingBottom: 36,
                        borderBottom: '0.5px solid var(--border)',
                    }}
                >
                    <div>
                        <div style={{ fontSize: 16, fontWeight: 700 }}>CoinSiglieri</div>
                        <div
                            className="mono"
                            style={{
                                fontSize: 10,
                                color: 'var(--dim)',
                                marginTop: 6,
                                letterSpacing: '0.16em',
                            }}
                        >
                            ALL SIGNAL. 0 GUESS.
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap' }}>
                        {TOP_LINKS.map((l) => (
                            <a
                                key={l}
                                href="#"
                                className="mono"
                                style={{
                                    fontSize: 11,
                                    color: 'var(--dim)',
                                    letterSpacing: '0.1em',
                                    textTransform: 'uppercase',
                                    transition: 'color 150ms ease',
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
                                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--dim)')}
                                data-testid={`footer-top-${l.toLowerCase().replace(/\s+/g, '-')}`}
                            >
                                {l}
                            </a>
                        ))}
                    </div>
                </div>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: 32,
                        padding: '36px 0',
                    }}
                >
                    <Col title="PRODUCTS">
                        <a href="#" style={{ fontSize: 13, color: 'var(--cyan)' }} data-testid="footer-coinsiglieri">
                            C<span style={{ color: 'var(--cyan)' }}>0</span>insiglieri
                        </a>
                        <a href="#" style={{ fontSize: 13, color: 'var(--amber)' }} data-testid="footer-axon">
                            Ax<span style={{ color: 'var(--amber)' }}>0</span>n
                        </a>
                    </Col>
                    <Col title="PLATFORM">
                        <FooterLink testId="footer-plan-intel">Intelligence $699/mo</FooterLink>
                        <FooterLink testId="footer-plan-signal">Signal $19/mo</FooterLink>
                        <FooterLink testId="footer-plan-free">Free Directory</FooterLink>
                    </Col>
                    <Col title="FOLLOW">
                        <FooterLink testId="footer-x">X</FooterLink>
                        <FooterLink testId="footer-telegram">Telegram</FooterLink>
                        <FooterLink testId="footer-linkedin">LinkedIn</FooterLink>
                    </Col>
                </div>

                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: 12,
                        paddingTop: 24,
                        borderTop: '0.5px solid var(--border)',
                    }}
                >
                    <span className="mono" style={{ fontSize: 10, color: 'var(--dim)', letterSpacing: '0.08em' }}>
                        © 2026 CoinSiglieri · coinsiglieri.com
                    </span>
                    <span className="mono" style={{ fontSize: 10, color: 'var(--dim)', letterSpacing: '0.08em' }}>
                        Terms · Privacy · Affiliate Disclosure
                    </span>
                </div>
            </div>
        </footer>
    );
};
