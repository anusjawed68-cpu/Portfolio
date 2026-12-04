import { useEffect, useRef, useState } from 'react';
import { SKILLS } from '../data/portfolioData';

export function useSmoothPortfolioMotion({ projectFilter, hoveredSkill }) {
  const [activeSection, setActiveSection] = useState('home');
  const [activeSkillIdx, setActiveSkillIdx] = useState(0);
  const [cursorHover, setCursorHover] = useState(false);
  const [hasFinePointer, setHasFinePointer] = useState(false);

  const hoveredSkillRef = useRef(hoveredSkill);
  const progressBarRef = useRef(null);
  const cursorNodeRef = useRef(null);
  const cursorTargetRef = useRef({ x: -100, y: -100 });
  const cursorCurrentRef = useRef({ x: -100, y: -100 });

  const skillsRunwayRef = useRef(null);
  const stackWatermarkRef = useRef(null);
  const stackProgressBarRef = useRef(null);
  const skillCardRefs = useRef([]);

  const projectsRunwayRef = useRef(null);
  const projectViewportRef = useRef(null);
  const projectTrackRef = useRef(null);
  const projectProgressBarRef = useRef(null);
  const projectMaxShiftRef = useRef(900);

  const smoothScrollRef = useRef({
    currentY: 0,
    targetY: 0,
    isWheelActive: false,
  });

  useEffect(() => {
    hoveredSkillRef.current = hoveredSkill;
  }, [hoveredSkill]);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      setHasFinePointer(window.matchMedia('(pointer: fine)').matches);
    }
  }, []);

  useEffect(() => {
    const measure = () => {
      if (projectTrackRef.current && projectViewportRef.current) {
        projectMaxShiftRef.current = Math.max(
          0,
          projectTrackRef.current.scrollWidth - projectViewportRef.current.clientWidth
        );
      }
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [projectFilter]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTime = performance.now();
    let lastSection = 'home';
    let lastSkillIdx = 0;

    const smoothState = { page: 0, skills: 0, projects: 0 };
    const scroller = smoothScrollRef.current;
    scroller.currentY = window.scrollY || 0;
    scroller.targetY = scroller.currentY;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const onWheel = (e) => {
      if (prefersReduced) return;
      const el = e.target;
      if (el && el.closest && el.closest('[data-native-scroll="true"]')) return;
      if (document.querySelector('[data-modal-open="true"]')) return;
      if (e.ctrlKey) return;

      e.preventDefault();
      if (!scroller.isWheelActive) {
        scroller.currentY = window.scrollY || 0;
        scroller.targetY = scroller.currentY;
        scroller.isWheelActive = true;
      }
      const delta =
        e.deltaMode === 1
          ? e.deltaY * 32
          : e.deltaMode === 2
          ? e.deltaY * window.innerHeight
          : e.deltaY;
      scroller.targetY = Math.min(getMaxScroll(), Math.max(0, scroller.targetY + delta * 0.92));
    };

    const onNativeScroll = () => {
      if (!scroller.isWheelActive) {
        scroller.currentY = window.scrollY || 0;
        scroller.targetY = scroller.currentY;
      }
    };

    const onTouchOrKey = () => {
      scroller.isWheelActive = false;
    };

    const onMouseMove = (e) => {
      cursorTargetRef.current = { x: e.clientX, y: e.clientY };
      const target = e.target;
      const isInteractive = Boolean(
        target &&
          target.closest &&
          target.closest('button, a, input, textarea, [data-interactive="true"]')
      );
      setCursorHover((prev) => (prev === isInteractive ? prev : isInteractive));
    };

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (scroller.isWheelActive) {
        const scrollFactor = 1 - Math.exp(-8.5 * dt);
        const diffY = scroller.targetY - scroller.currentY;
        if (Math.abs(diffY) > 0.35) {
          scroller.currentY += diffY * scrollFactor;
          window.scrollTo(0, scroller.currentY);
        } else {
          scroller.currentY = scroller.targetY;
          window.scrollTo(0, scroller.targetY);
          scroller.isWheelActive = false;
        }
      }

      if (cursorNodeRef.current) {
        const cFactor = 1 - Math.exp(-16 * dt);
        const curr = cursorCurrentRef.current;
        const tgt = cursorTargetRef.current;
        curr.x += (tgt.x - curr.x) * cFactor;
        curr.y += (tgt.y - curr.y) * cFactor;
        cursorNodeRef.current.style.transform = `translate3d(${curr.x}px, ${curr.y}px, 0)`;
      }

      const top = window.scrollY || 0;
      const maxScroll = getMaxScroll();
      const targetPage = maxScroll > 0 ? Math.min(1, Math.max(0, top / maxScroll)) : 0;

      let targetSkills = smoothState.skills;
      if (skillsRunwayRef.current) {
        const rect = skillsRunwayRef.current.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - window.innerHeight);
        targetSkills = Math.min(1, Math.max(0, -rect.top / scrollable));
      }

      let targetProjects = smoothState.projects;
      if (projectsRunwayRef.current) {
        const rect = projectsRunwayRef.current.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - window.innerHeight);
        targetProjects = Math.min(1, Math.max(0, -rect.top / scrollable));
      }

      const animFactor = prefersReduced ? 1 : 1 - Math.exp(-10 * dt);
      smoothState.page += (targetPage - smoothState.page) * animFactor;
      smoothState.skills += (targetSkills - smoothState.skills) * animFactor;
      smoothState.projects += (targetProjects - smoothState.projects) * animFactor;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${smoothState.page})`;
      }

      if (stackWatermarkRef.current) {
        stackWatermarkRef.current.style.transform = `translate3d(${(0.5 - smoothState.skills) * 70}px, 0, 0)`;
      }
      if (stackProgressBarRef.current) {
        stackProgressBarRef.current.style.transform = `scaleX(${Math.max(0.06, smoothState.skills)})`;
      }

      const activeFloat = smoothState.skills * (SKILLS.length - 1);
      const roundedSkillIdx = Math.round(activeFloat);
      if (roundedSkillIdx !== lastSkillIdx) {
        lastSkillIdx = roundedSkillIdx;
        setActiveSkillIdx(roundedSkillIdx);
      }

      const hoveredName = hoveredSkillRef.current;
      for (let idx = 0; idx < SKILLS.length; idx++) {
        const node = skillCardRefs.current[idx];
        if (!node) continue;
        const skill = SKILLS[idx];
        const isHovered = hoveredName === skill.name;
        const delta = idx - activeFloat;
        const clampedDelta = Math.max(-4.5, Math.min(4.5, delta));
        const angleDeg = clampedDelta * 16;
        const angleRad = (angleDeg * Math.PI) / 180;
        const radius = 520;
        const x = Math.sin(angleRad) * radius;
        const y = (1 - Math.cos(angleRad)) * radius * 0.78;
        const dist = Math.abs(delta);
        const isCenter = dist < 0.65;
        const scale = isHovered ? 1.09 : Math.max(0.76, 1.04 - dist * 0.08);
        const opacity = Math.max(0.12, 1 - Math.max(0, dist - 2.2) * 0.45);
        const zIndex = isHovered ? 40 : Math.round(25 - dist * 4);

        node.style.transform = `translate3d(${x.toFixed(2)}px, ${(y - (isHovered ? 14 : 0)).toFixed(2)}px, 0) rotate(${(isHovered ? 0 : angleDeg * 0.85).toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        node.style.opacity = opacity.toFixed(3);
        node.style.zIndex = String(zIndex);
        node.style.borderColor =
          isHovered || isCenter ? `${skill.glow}99` : 'rgba(255,255,255,0.12)';
        node.style.boxShadow =
          isHovered || isCenter
            ? `0 22px 45px -15px ${skill.glow}55`
            : '0 10px 25px -15px rgba(0,0,0,0.8)';
      }

      if (projectTrackRef.current) {
        const shiftX = -smoothState.projects * projectMaxShiftRef.current;
        projectTrackRef.current.style.transform = `translate3d(${shiftX.toFixed(2)}px, 0, 0)`;
      }
      if (projectProgressBarRef.current) {
        projectProgressBarRef.current.style.transform = `scaleX(${Math.max(0.08, smoothState.projects)})`;
      }

      const sectionIds = ['home', 'about', 'skills', 'certifications', 'projects', 'contact'];
      let currentSec = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) currentSec = id;
        }
      }
      if (currentSec !== lastSection) {
        lastSection = currentSec;
        setActiveSection(currentSec);
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    window.addEventListener('touchstart', onTouchOrKey, { passive: true });
    window.addEventListener('keydown', onTouchOrKey, { passive: true });
    if (hasFinePointer) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onNativeScroll);
      window.removeEventListener('touchstart', onTouchOrKey);
      window.removeEventListener('keydown', onTouchOrKey);
      if (hasFinePointer) {
        window.removeEventListener('mousemove', onMouseMove);
      }
      cancelAnimationFrame(rafId);
    };
  }, [hasFinePointer, projectFilter]);

  const smoothScrollToY = (y) => {
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const clamped = Math.min(maxScroll, Math.max(0, y));
    smoothScrollRef.current.currentY = window.scrollY || 0;
    smoothScrollRef.current.targetY = clamped;
    smoothScrollRef.current.isWheelActive = true;
  };

  return {
    activeSection,
    activeSkillIdx,
    cursorHover,
    hasFinePointer,
    smoothScrollToY,
    smoothScrollRef,
    refs: {
      progressBarRef,
      cursorNodeRef,
      skillsRunwayRef,
      stackWatermarkRef,
      stackProgressBarRef,
      skillCardRefs,
      projectsRunwayRef,
      projectViewportRef,
      projectTrackRef,
      projectProgressBarRef,
    },
  };
}
