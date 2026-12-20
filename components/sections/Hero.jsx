import { ArrowRight, Robot, GlobeHemisphereWest, Bank } from '@phosphor-icons/react/dist/ssr';

const facts = [
  { Icon: Robot, title: 'AI Strategy', sub: 'Enterprise AI Solutions' },
  { Icon: GlobeHemisphereWest, title: 'Global Reach', sub: '40+ Countries' },
  { Icon: Bank, title: "Gov't Trusted", sub: 'National Scale Projects' },
];

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container hero-container">
        <div className="hero-left">
          <p className="hero-brand-tag">
            <span className="hbt-logo">Thinkerva.com</span> · Thinking in Variation
          </p>
          <div>
            <div className="hero-badge">
              <span className="badge-dot"></span>
              Available for Global Consulting Engagements
            </div>
          </div>
          <h1 className="hero-headline">
            <span className="headline-gradient">Dr. Naveed Iqbal</span>
            <span className="headline-plain">AI Architect &<br />Technology Strategist</span>
          </h1>
          <p className="hero-sub">Serial Entrepreneur · Doctoral Engineer · Global Consultant</p>
          <p className="hero-desc">
            Transforming governments, enterprises, and startups through cutting-edge AI strategy,
            systems architecture, and business innovation — across 40+ countries, 15+ years of
            deep-domain expertise.
          </p>
          <div className="hero-ctas">
            <a href="#contact" className="btn btn--primary btn--lg">
              Book Consultation
              <ArrowRight size={16} />
            </a>
            <a href="#about" className="btn btn--ghost btn--lg">Explore Profile</a>
          </div>
          <div className="hero-stats">
            <div><span className="stat-num">15+</span><span className="stat-label">Years Experience</span></div>
            <div><span className="stat-num">50+</span><span className="stat-label">Global Projects</span></div>
            <div><span className="stat-num">40+</span><span className="stat-label">Countries Served</span></div>
          </div>
        </div>

        <div className="hero-visual">
          <img src="/naveed-hero.jpg" alt="Dr. Naveed Iqbal" className="hero-photo" width="411" height="411" />
          <div className="hero-roles">
            <span>AI Architect</span>
            <span>Tech Strategist</span>
          </div>
          <ul className="hero-facts">
            {facts.map(({ Icon, title, sub }) => (
              <li key={title}>
                <Icon />
                <div><strong>{title}</strong><span>{sub}</span></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
