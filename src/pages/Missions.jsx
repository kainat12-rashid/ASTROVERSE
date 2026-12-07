import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import TiltCard from "../components/TiltCard";
import CountUp from "../components/CountUp";
import Modal from "../components/Modal";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { DISCOVERIES, MISSIONS, MISSION_FILTERS, SPACECRAFT } from "../data/missions";

const STATUS_LABEL = { active: "Active", completed: "Completed", upcoming: "Upcoming" };

export default function Missions() {
  useDocumentTitle("Missions");
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState(null);

  const missions = useMemo(
    () => MISSIONS.filter((m) => filter === "all" || m.status === filter),
    [filter]
  );

  return (
    <PageShell>
      <PageHero
        label="SIX DECADES OF EXPLORATION"
        title="Missions &"
        accent="Discovery"
        description="From the first beeping satellite to telescopes peering at the dawn of time, trace humanity's journey beyond Earth."
        image="/images/hero-galaxy.jpg"
        position="center 30%"
      >
        <a href="#timeline" className="btn btn-primary">
          View the Timeline <span>↓</span>
        </a>
      </PageHero>

      <section className="section">
        <Reveal className="stats">
          {DISCOVERIES.map((d) => (
            <div className="stat" key={d.label}>
              <strong>
                <CountUp value={d.value} suffix={d.suffix} decimals={d.decimals || 0} />
              </strong>
              <span>{d.label}</span>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="section" id="timeline">
        <Reveal className="section-head">
          <span className="eyebrow">✦ TIMELINE</span>
          <h2>
            Exploration <span>history</span>
          </h2>
          <div className="chips">
            {MISSION_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`chip ${filter === f.id ? "is-active" : ""}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <ol className="timeline">
          {missions.map((m, i) => (
            <Reveal as="li" key={m.id} delay={(i % 3) * 60} className={`timeline-item ${i % 2 ? "right" : ""}`}>
              <span className="timeline-dot" />
              <button type="button" className="timeline-card" onClick={() => setActive(m)}>
                <span className="timeline-year">{m.year}</span>
                <h3>{m.name}</h3>
                <p className="muted">
                  {m.agency} · {m.target}
                </p>
                <p>{m.summary}</p>
                <span className={`status status-${m.status}`}>{STATUS_LABEL[m.status]}</span>
              </button>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="section">
        <Reveal className="section-head">
          <span className="eyebrow">✦ SPACECRAFT</span>
          <h2>
            Machines that <span>reach the stars</span>
          </h2>
        </Reveal>
        <div className="card-grid four">
          {SPACECRAFT.map((s, i) => (
            <Reveal key={s.name} delay={i * 80}>
              <TiltCard className="craft-card">
                <span className="craft-year">{s.year}</span>
                <h3>{s.name}</h3>
                <p className="muted">{s.role}</p>
                <strong>{s.stat}</strong>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section cta-band">
        <Reveal>
          <h2>
            The next chapter is <span>being written</span>
          </h2>
          <p>See the worlds these missions are heading to.</p>
          <div className="btn-row">
            <Link to="/explore" className="btn btn-primary">
              Explore Planets <span>↗</span>
            </Link>
            <Link to="/universe" className="btn btn-ghost">
              Browse the Universe
            </Link>
          </div>
        </Reveal>
      </section>

      {active && (
        <Modal onClose={() => setActive(null)} label={active.name}>
          <div className="modal-body">
            <span className="eyebrow">
              {active.year} · {STATUS_LABEL[active.status]}
            </span>
            <h2>{active.name}</h2>
            <p className="muted">
              {active.agency} · {active.target}
            </p>
            <p>{active.details}</p>
          </div>
        </Modal>
      )}
    </PageShell>
  );
}
