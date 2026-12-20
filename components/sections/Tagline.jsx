'use client';
import { useEffect, useRef } from 'react';

const text = 'Driving innovation at the intersection of AI, engineering, and business transformation — serving governments, enterprises, and startups worldwide.';

export default function Tagline() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const words = ref.current.querySelectorAll('.word');
    // each word lights once it rises above a trigger line 70% down the viewport
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const passed = entry.isIntersecting || entry.boundingClientRect.top < 0;
        if (!passed) return;
        entry.target.classList.remove('dim');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -30% 0px', threshold: 1 });
    words.forEach((w, i) => {
      w.style.transitionDelay = `${(i % 5) * 80}ms`;
      w.classList.add('dim');
      io.observe(w);
    });
    return () => io.disconnect();
  }, []);

  return (
    <section className="tagline">
      <div className="container">
        <p ref={ref}>
          {text.split(' ').map((word, i) => (
            <span key={i}><span className="word">{word}</span> </span>
          ))}
        </p>
      </div>
    </section>
  );
}
