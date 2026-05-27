import { useState } from 'react';

export const ExchangeLogo = ({ domain, initials, accent = 'rgba(255,255,255,0.15)', accentText = '#e4e4e7', size = 28 }) => {
    const [errored, setErrored] = useState(false);

    if (errored) {
        return (
            <div
                className="logo-fallback"
                style={{
                    width: size,
                    height: size,
                    background: accent,
                    color: accentText,
                    fontSize: size < 24 ? 9 : 10,
                }}
                aria-label={initials}
                data-testid={`logo-fallback-${initials}`}
            >
                {initials}
            </div>
        );
    }

    return (
        <img
            src={`https://logo.clearbit.com/${domain}`}
            alt={initials}
            width={size}
            height={size}
            style={{ borderRadius: 4, objectFit: 'cover', background: 'rgba(255,255,255,0.04)' }}
            onError={() => setErrored(true)}
            data-testid={`logo-${initials}`}
        />
    );
};
