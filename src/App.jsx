import React, { useEffect, useState } from 'react';
import { ACCENTS, PROFILE, PROJECTS } from './data/portfolioData';
import { useSmoothPortfolioMotion } from './hooks/useSmoothPortfolioMotion';
import CustomCursor from './components/CustomCursor';
import IntroSplash from './components/IntroSplash';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import CertificationsSection from './components/CertificationsSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import PortfolioAssistant from './components/PortfolioAssistant';
import { CertModal, ProjectModal } from './components/Modals';

export default function App() {
  const [accentKey, setAccentKey] = useState('sapphire');
  const [showIntro, setShowIntro] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [projectFilter, setProjectFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCert, setActiveCert] = useState(null);
  const [toast, setToast] = useState('');

  const accent = ACCENTS[accentKey];

  const {
    activeSection,
    activeSkillIdx,
    cursorHover,
    hasFinePointer,
    smoothScrollToY,
    smoothScrollRef,
    refs,
  } = useSmoothPortfolioMotion({ projectFilter, hoveredSkill });

  useEffect(() => {
    const t = setTimeout(() => setShowIntro(false), 1500);
    return () => clearTimeout(t);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? '' : curr));
    }, 2400);
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const targetY = window.scrollY + el.getBoundingClientRect().top;
      smoothScrollToY(targetY);
    }
  };

  const copyText = (text) => {
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        // ignore
      }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(fallback);
    } else {
      fallback();
    }
    showToast(`Copied: ${text}`);
  };

  const filteredProjects =
    projectFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === projectFilter);

  const scrollProjectTrack = (dir) => {
    if (!refs.projectsRunwayRef.current) return;
    const rect = refs.projectsRunwayRef.current.getBoundingClientRect();
    const runwayTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, rect.height - window.innerHeight);
    const step = scrollable / Math.max(1, filteredProjects.length - 1);
    const base = smoothScrollRef.current.isWheelActive
      ? smoothScrollRef.current.targetY
      : window.scrollY;
    const nextY = Math.min(runwayTop + scrollable, Math.max(runwayTop, base + dir * step));
    smoothScrollToY(nextY);
  };

  return (
    <div
      className="min-h-screen bg-[var(--page-bg)] text-[#F4F4F5] antialiased selection:text-black overflow-x-clip"
      style={{
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        backgroundColor: accent.pageBg,
        '--accent': accent.hex,
        '--accent-soft': accent.hexSoft,
        '--accent-glow': accent.hexGlow,
        '--page-bg': accent.pageBg,
        '--card-bg': accent.cardBg,
        '--nav-bg': accent.navBg,
        '--input-bg': accent.inputBg,
      }}
    >
      {hasFinePointer && !showIntro && (
        <CustomCursor
          cursorNodeRef={refs.cursorNodeRef}
          cursorHover={cursorHover}
          accent={accent}
        />
      )}

      {showIntro && (
        <IntroSplash
          profile={PROFILE}
          accent={accent}
          onSkip={() => setShowIntro(false)}
        />
      )}

      <Navbar
        profile={PROFILE}
        accent={accent}
        accentKey={accentKey}
        setAccentKey={setAccentKey}
        activeSection={activeSection}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        scrollToSection={scrollToSection}
        progressBarRef={refs.progressBarRef}
      />

      <HeroSection
        profile={PROFILE}
        accent={accent}
        scrollToSection={scrollToSection}
        copyText={copyText}
        showToast={showToast}
      />

      <AboutSection
        profile={PROFILE}
        accent={accent}
        accentKey={accentKey}
        setAccentKey={setAccentKey}
      />

      <SkillsSection
        accent={accent}
        activeSkillIdx={activeSkillIdx}
        hoveredSkill={hoveredSkill}
        setHoveredSkill={setHoveredSkill}
        skillsRunwayRef={refs.skillsRunwayRef}
        stackWatermarkRef={refs.stackWatermarkRef}
        stackProgressBarRef={refs.stackProgressBarRef}
        skillCardRefs={refs.skillCardRefs}
        smoothScrollToY={smoothScrollToY}
      />

      <CertificationsSection accent={accent} onSelectCert={setActiveCert} />

      <ProjectsSection
        accent={accent}
        projectFilter={projectFilter}
        setProjectFilter={setProjectFilter}
        filteredProjects={filteredProjects}
        onSelectProject={setSelectedProject}
        projectsRunwayRef={refs.projectsRunwayRef}
        projectViewportRef={refs.projectViewportRef}
        projectTrackRef={refs.projectTrackRef}
        projectProgressBarRef={refs.projectProgressBarRef}
        scrollProjectTrack={scrollProjectTrack}
      />

      <ContactSection
        profile={PROFILE}
        accent={accent}
        copyText={copyText}
        showToast={showToast}
      />

      <Footer profile={PROFILE} accent={accent} scrollToSection={scrollToSection} />

      <PortfolioAssistant profile={PROFILE} accent={accent} />

      <ProjectModal
        project={selectedProject}
        profile={PROFILE}
        accent={accent}
        onClose={() => setSelectedProject(null)}
        copyText={copyText}
      />

      <CertModal
        cert={activeCert}
        accent={accent}
        onClose={() => setActiveCert(null)}
      />

      {toast && (
        <div
          className="fixed bottom-5 left-5 z-[70] px-4 py-2.5 rounded-full text-xs font-mono font-bold text-black shadow-xl animate-modal-pop"
          style={{ backgroundColor: accent.hex }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
