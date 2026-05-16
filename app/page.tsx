"use client";

import AboutSection from "@/components/AboutSection";
import ContactsSection from "@/components/ContactsSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import { KafiBotOverlay } from "@/components/KafiBotOverlay";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import { useState } from "react";


export default function Home() { 

  return (
    <main>
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <AboutSection />
      <ContactsSection />
    </main>
      
    
    
  );
}