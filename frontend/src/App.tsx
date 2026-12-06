import { EnvBadge } from './components/EnvBadge/EnvBadge';
import { FloralBackground } from './components/FloralBackground/FloralBackground';
import { SiteHeader } from './components/SiteHeader/SiteHeader';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
import { Footer } from './sections/Footer/Footer';
import { Hero } from './sections/Hero/Hero';
import { PracticalInfo } from './sections/PracticalInfo/PracticalInfo';
import { Rsvp } from './sections/Rsvp/Rsvp';
import { Venue } from './sections/Venue/Venue';

export function App() {
  useRevealOnScroll();

  return (
    <>
      <FloralBackground />
      <SiteHeader />
      <main>
        <Hero />
        <Venue />
        <PracticalInfo />
        <Rsvp />
      </main>
      <Footer />
      <EnvBadge />
    </>
  );
}

export default App;
