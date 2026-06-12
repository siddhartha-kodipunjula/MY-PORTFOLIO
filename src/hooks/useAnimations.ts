import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useScrollReveal = (options = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (element) {
      gsap.fromTo(
        element,
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: element,
            start: 'top 80%',
            end: 'top 60%',
            scrub: false,
            ...options,
          },
        }
      );
    }

    return () => {
      if (element) {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      }
    };
  }, [options]);

  return ref;
};

export const useParallax = (offset = 50) => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) {
      gsap.to(ref.current, {
        y: offset,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top center',
          scrub: 1,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [offset]);

  return ref;
};

export const useTypewriter = (text: string, speed = 100) => {
  const ref = useRef<HTMLElement>(null);
  const indexRef = useRef(0);

  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current;
    let currentIndex = 0;

    const type = () => {
      if (currentIndex < text.length) {
        element.textContent = text.slice(0, currentIndex + 1);
        currentIndex++;
        setTimeout(type, speed);
      }
    };

    type();
  }, [text, speed]);

  return ref;
};
