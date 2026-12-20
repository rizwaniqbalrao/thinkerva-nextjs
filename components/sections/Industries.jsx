'use client';
import { AirplaneTilt, Bank, Car, Factory, Heartbeat, Vault } from '@phosphor-icons/react/dist/ssr';
import { useEffect, useRef } from 'react';

const industries = [
  { icon: <Bank />, title: 'Government & Public Sector', desc: 'National digital transformation, e-governance platforms, smart infrastructure, and public sector AI integration at scale.' },
  { icon: <AirplaneTilt />, title: 'Aviation & Aerospace', desc: 'Avionics systems, DO-178C certification, embedded flight software, MRO digitisation, and aerospace supply chain technology.' },
  { icon: <Car />, title: 'Automotive & Mobility', desc: 'ADAS systems, ECU software development, ISO 26262 safety, connected vehicles, and autonomous mobility platforms.' },
  { icon: <Vault />, title: 'FinTech & Banking', desc: 'Digital banking infrastructure, payment systems architecture, open banking APIs, RegTech, and financial AI solutions.' },
  { icon: <Heartbeat />, title: 'Healthcare & MedTech', desc: 'Health information systems, medical AI diagnostics, digital health platforms, and patient data infrastructure.' },
  { icon: <Factory />, title: 'Manufacturing & Industry 4.0', desc: 'Smart factory solutions, industrial IoT, predictive maintenance, quality automation, and Industry 4.0 transformation.' },
];

export default function Industries() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.delay || 0, 10);
          setTimeout(() => entry.target.classList.add('visible'), delay);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    ref.current.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="section industries" id="industries" ref={ref}>
      <div className="container">
        <div className="text-center">
          <div className="section-label reveal">Industries</div>
          <h2 className="section-title reveal">
            Sectors We Serve with<br />
            <span className="text-gradient">Domain Mastery</span>
          </h2>
          <p className="section-sub reveal">
            Deep vertical expertise across the industries where technology and business transformation
            have the greatest impact — delivering insights, not just advice.
          </p>
        </div>
        <div className="industries-grid">
          {industries.map((ind, i) => (
            <div className="industry-card reveal" key={i} data-delay={`${(i % 3) * 80}`}>
              <span className="ind-icon">{ind.icon}</span>
              <h3 className="ind-title">{ind.title}</h3>
              <p className="ind-desc">{ind.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
