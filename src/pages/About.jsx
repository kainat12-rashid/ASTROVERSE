import { useState } from "react";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import TiltCard from "../components/TiltCard";
import useDocumentTitle from "../hooks/useDocumentTitle";

const PILLARS = [
  {
    icon: "◎",
    title: "Immersive",
    text: "Real-time 3D scenes and a 360° galaxy panorama place you inside the cosmos instead of in front of a textbook."
  },
  {
    icon: "✦",
    title: "Accurate",
    text: "Every distance, date and measurement is grounded in published astronomy and space-agency data."
  },
  {
    icon: "⌖",
    title: "Accessible",
    text: "Built for curious minds of any age. No equipment, no jargon walls, just a browser and a sense of wonder."
  }
];

const FAQ = [
  {
    q: "Is ASTROVERSE to scale?",
    a: "The solar system view compresses distances and exaggerates planet sizes so every world is visible at once. Facts and figures shown in the panels are the real values."
  },
  {
    q: "What technology powers it?",
    a: "React and Vite for the interface, Three.js through React Three Fiber for 3D, and React Router for navigation."
  },
  {
    q: "Where does the data come from?",
    a: "Figures are drawn from public sources such as NASA, ESA and peer-reviewed observations, and are simplified for readability."
  }
];

export default function About() {
  useDocumentTitle("About");
  const [open, setOpen] = useState(0);

  return (
    <PageShell>
      <PageHero
        label="ABOUT ASTROVERSE"
        title="Beyond the known."
        accent="Into the infinite."
        description="ASTROVERSE is a cinematic window onto the universe, built to turn curiosity about space into a journey you can explore."
        image="/images/galaxy-panorama.png"
        position="60% 50%"
      >
        <Link to="/universe" className="btn btn-primary">
          Start Exploring <span>↗</span>
        </Link>
      </PageHero>

      <section className="section split">
        <Reveal>
          <span className="eyebrow">✦ OUR VISION</span>
          <h2>
            Make the universe <span>feel close</span>
          </h2>
          <p>
            Space is the largest story there is, yet most of it stays locked behind equations and distant observatories.
            We believe anyone should be able to fly past Saturn's rings, stand before a nebula, or follow Voyager into
            interstellar space.
          </p>
          <p>
            ASTROVERSE blends real astronomy with cinematic design so learning feels like discovery. Our purpose is
            simple: inspire the next generation of explorers.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <TiltCard className="vision-visual" max={5}>
            <div className="vision-image" />
            <div className="vision-caption">
              <b>13.8 billion</b>
              <span>years of cosmic history, one click away</span>
            </div>
          </TiltCard>
        </Reveal>
      </section>

      <section className="section">
        <Reveal className="section-head">
          <span className="eyebrow">✦ PRINCIPLES</span>
          <h2>
            What guides <span>every page</span>
          </h2>
        </Reveal>
        <div className="card-grid">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <TiltCard className="pillar-card">
                <span className="pillar-icon">{p.icon}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <Reveal className="section-head">
          <span className="eyebrow">✦ QUESTIONS</span>
          <h2>
            Good to <span>know</span>
          </h2>
        </Reveal>
        <div className="faq">
          {FAQ.map((item, i) => (
            <div key={item.q} className={`faq-item ${open === i ? "is-open" : ""}`}>
              <button
                type="button"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                {item.q}
                <span>{open === i ? "−" : "+"}</span>
              </button>
              <div className="faq-answer">
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section cta-band">
        <Reveal>
          <h2>
            Your journey <span>starts here</span>
          </h2>
          <p>Pick a destination and launch.</p>
          <div className="btn-row">
            <Link to="/explore" className="btn btn-primary">
              Solar System <span>↗</span>
            </Link>
            <Link to="/missions" className="btn btn-ghost">
              Missions
            </Link>
            <Link to="/" className="btn btn-ghost">
              Back to Home
            </Link>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
