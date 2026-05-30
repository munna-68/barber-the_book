import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function useRevealAnimations(scopeRef) {
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal-text]').forEach((el) => {
        gsap.set(el, { y: '100%' });

        gsap.to(el, {
          y: '0%',
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el.parentElement,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        });
      });

      gsap.utils.toArray('[data-reveal-image-mask]').forEach((mask) => {
        const img = mask.querySelector('[data-reveal-image]');
        if (img) {
          gsap.set(img, {
            yPercent: 30,
            scale: 1.15,
          });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: mask.parentElement,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        });

        tl.to(mask, {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.6,
          ease: 'power4.inOut',
        });

        if (img) {
          tl.to(
            img,
            {
              yPercent: 0,
              scale: 1.05,
              duration: 1.8,
              ease: 'power3.out',
            },
            '-=1.4',
          );
        }
      });

      gsap.utils.toArray('[data-reveal-stagger]').forEach((group) => {
        const items = group.querySelectorAll('[data-reveal-item]');
        if (items.length) {
          gsap.from(items, {
            y: '100%',
            duration: 0.9,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: group,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          });
        }
      });
    }, scopeRef.current);

    const timer = setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, [scopeRef]);
}
