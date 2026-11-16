import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatsBar } from './components/StatsBar';
import { ProgramsGrid } from './components/ProgramsGrid';
import { AboutCoach } from './components/AboutCoach';
import { TransformationsSection } from './components/TransformationsSection';
import { TabataTimerSection } from './components/TabataTimerSection';
import { BmiAssessmentSection } from './components/BmiAssessmentSection';
import { BookingModal } from './components/BookingModal';
import { Footer } from './components/Footer';
import { TRAINING_PROGRAMS } from './data/coachingData';

/**
 * Root application component for Vanguard Performance Coaching.
 * Coordinates section layout, reduced-motion accessibility, and
 * program-aware booking modal state.
 */
export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedProgramId, setSelectedProgramId] = useState(
    TRAINING_PROGRAMS[0].id
  );

  const openBookingWithProgram = (programId?: string) => {
    if (programId) {
      setSelectedProgramId(programId);
    }
    setBookingModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0f172a] text-slate-100 flex flex-col">
        <ScrollProgressBar />
        <Navbar onBookSession={() => openBookingWithProgram()} />

        <main className="flex-1">
          <HeroSection onBookSession={() => openBookingWithProgram()} />
          <StatsBar />
          <ProgramsGrid onSelectProgram={openBookingWithProgram} />
          <AboutCoach onBookSession={() => openBookingWithProgram()} />
          <TransformationsSection />
          <TabataTimerSection />
          <BmiAssessmentSection
            onApplyProfileToModal={openBookingWithProgram}
          />
        </main>

        <Footer />

        <BookingModal
          isOpen={bookingModalOpen}
          initialProgramId={selectedProgramId}
          onClose={() => setBookingModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
