import { EnvBadge } from './components/EnvBadge/EnvBadge';
import { SiteHeader } from './components/SiteHeader/SiteHeader';
import { StayTunedBadge } from './components/StayTunedBadge/StayTunedBadge';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
import { Footer } from './sections/Footer/Footer';
import { Hero } from './sections/Hero/Hero';
import { Rsvp } from './sections/Rsvp/Rsvp';
import { Venue } from './sections/Venue/Venue';

export function App() {
  useRevealOnScroll();

  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Venue />
        <Rsvp />
      </main>
      <Footer />
      <StayTunedBadge />
      <EnvBadge />
    </>
  );
}

export default App;
