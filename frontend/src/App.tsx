import { Countdown } from './components/Countdown/Countdown';
import { EnvBadge } from './components/EnvBadge/EnvBadge';
import { SiteHeader } from './components/SiteHeader/SiteHeader';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
import { Footer } from './sections/Footer/Footer';
import { Hero } from './sections/Hero/Hero';
import { Route } from './sections/Route/Route';
import { Rsvp } from './sections/Rsvp/Rsvp';
import { Story } from './sections/Story/Story';
import { Venue } from './sections/Venue/Venue';

export function App() {
  useRevealOnScroll();

  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Countdown />
        <Story />
        <Route />
        <Venue />
        <Rsvp />
      </main>
      <Footer />
      <EnvBadge />
    </>
  );
}

export default App;
