import { useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CoupleSection } from './components/CoupleSection';
import { EventsSection } from './components/EventsSection';
import { GallerySection } from './components/GallerySection';
// import { GiftSection } from './components/GiftSection';
import { RsvpSection } from './components/RsvpSection';
import { Footer } from './components/Footer';
import { GuestLinkModal } from './components/GuestLinkModal';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  const [isGuestModalOpen, setIsGuestModalOpen] = useState(false);
  const [musicPlayTrigger, setMusicPlayTrigger] = useState(0);

  const guestName = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('to') ?? params.get('kepada');
    if (!raw) return null;
    const cleaned = raw.trim().slice(0, 80);
    return cleaned.length > 0 ? cleaned : null;
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1D1B18]">
      <Navbar />
      <main>
        <HeroSection
          guestName={guestName}
          onOpenInvitation={() => setMusicPlayTrigger((prev) => prev + 1)}
        />
        <CoupleSection />
        <EventsSection />
        <GallerySection />
        {/* <GiftSection /> */}
        <RsvpSection initialGuestName={guestName} />
      </main>
      <Footer onOpenGuestLinkModal={() => setIsGuestModalOpen(true)} />
      <GuestLinkModal
        isOpen={isGuestModalOpen}
        onClose={() => setIsGuestModalOpen(false)}
      />
      <MusicPlayer openTrigger={musicPlayTrigger} />
    </div>
  );
}
