import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function initHowTransition() {
  const section = document.getElementById('how');
  if (!section) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const head = section.querySelector<HTMLElement>('.how-head');
  const steps = section.querySelectorAll<HTMLElement>('.how-step');

  // Smoothly morph #how background from #packs dark (#1c1d1f) to #how light (#f1f3f6) on scroll
  gsap.fromTo(
    section,
    { backgroundColor: '#1c1d1f' },
    {
      backgroundColor: '#f1f3f6',
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top 92%',
        end: 'top 38%',
        scrub: 0.6,
      },
    }
  );

  // Clean fade-in + blur-lift for the section header
  if (head) {
    gsap.fromTo(
      head,
      { opacity: 0, y: 28, filter: 'blur(6px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'filter,transform',
        scrollTrigger: {
          trigger: head,
          start: 'top 80%',
          once: true,
        },
      }
    );
  }

  // Subtle fade-in for each step row as it enters
  steps.forEach((step, index) => {
    gsap.fromTo(
      step,
      { opacity: 0, y: 22 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        delay: index * 0.05,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: step,
          start: 'top 88%',
          once: true,
        },
      }
    );
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHowTransition, { once: true });
} else {
  initHowTransition();
}
