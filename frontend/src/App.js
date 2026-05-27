import './App.css';
import { Nav } from './components/landing/Nav';
import { Hero } from './components/landing/Hero';
import { StatsTicker } from './components/landing/StatsTicker';
import { ProductCards } from './components/landing/ProductCards';
import { ExchangeDirectory } from './components/landing/ExchangeDirectory';
import { ScoreMethodology } from './components/landing/ScoreMethodology';
import { IntelligenceTerminal } from './components/landing/IntelligenceTerminal';
import { AdvertiseCTA } from './components/landing/AdvertiseCTA';
import { Footer } from './components/landing/Footer';

function App() {
    return (
        <div data-testid="app-root" style={{ background: 'var(--bg)', minHeight: '100vh' }}>
            <Nav />
            <Hero />
            <StatsTicker />
            <ProductCards />
            <ExchangeDirectory />
            <ScoreMethodology />
            <IntelligenceTerminal />
            <AdvertiseCTA />
            <Footer />
        </div>
    );
}

export default App;
