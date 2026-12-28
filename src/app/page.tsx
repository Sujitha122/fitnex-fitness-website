"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FacilitiesSection from "@/components/FacilitiesSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import FitnessClubSection from "@/components/FitnessClubSection";
import TrainersSection from "@/components/TrainersSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";
import JoinModal from "@/components/JoinModal";

export default function HomePage() {
  const [joinOpen, setJoinOpen] = useState(false);
  const [joinNote, setJoinNote] = useState<string | undefined>(undefined);

  const openJoin = (note?: string) => {
    setJoinNote(note);
    setJoinOpen(true);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white">
      <Navbar onJoinClick={() => openJoin()} />
      <main>
        <HeroSection onJoinClick={() => openJoin()} />
        <FacilitiesSection />
        <AboutSection onLearnMore={() => openJoin("Club Tour & Orientation")} />
        <ServicesSection onBookService={(svc) => openJoin(svc)} />
        <FitnessClubSection onJoinClick={() => openJoin("Fitness Club Membership")} />
        <TrainersSection onBookTrainer={(name) => openJoin(`Session with ${name}`)} />
        <TestimonialsSection />
        <BlogSection />
      </main>
      <Footer />

      <JoinModal
        open={joinOpen}
        defaultNote={joinNote}
        onClose={() => setJoinOpen(false)}
      />
    </div>
  );
}
