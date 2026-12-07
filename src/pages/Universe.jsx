import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import TiltCard from "../components/TiltCard";
import Modal from "../components/Modal";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { UNIVERSE_CATEGORIES, UNIVERSE_OBJECTS } from "../data/universe";

const CATEGORY_LABEL = {
  galaxy: "Galaxy",
  nebula: "Nebula",
  star: "Star",
  phenomenon: "Phenomenon"
};

export default function Universe() {
  useDocumentTitle("Universe");
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(null);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return UNIVERSE_OBJECTS.filter(
      (o) =>
        (category === "all" || o.category === category) &&
        (!q || `${o.name} ${o.type}`.toLowerCase().includes(q))
    );
  }, [category, query]);

  const counts = useMemo(() => {
    const c = { all: UNIVERSE_OBJECTS.length };
    UNIVERSE_OBJECTS.forEach((o) => (c[o.category] = (c[o.category] || 0) + 1));
    return c;
  }, []);

  return (
    <PageShell>
      <PageHero
        label="THE OBSERVABLE UNIVERSE"
        title="Discover the"
        accent="Cosmos"
        description="Galaxies, nebulae, stars and the extreme phenomena that shape reality. Pick an object to dive into its story."
        image="/images/galaxy-panorama.png"
        position="30% 50%"
      >
        <Link to="/explore" className="btn btn-primary">
          Enter the Solar System <span>↗</span>
        </Link>
      </PageHero>

      <section className="section">
        <div className="toolbar">
          <div className="chips" role="tablist" aria-label="Filter by category">
            {UNIVERSE_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={category === c.id}
                className={`chip ${category === c.id ? "is-active" : ""}`}
                onClick={() => setCategory(c.id)}
              >
                {c.label} <em>{counts[c.id] || 0}</em>
              </button>
            ))}
          </div>

          <label className="search">
            <span className="sr-only">Search the universe</span>
            <input
              type="search"
              placeholder="Search objects…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>

        {items.length === 0 ? (
          <div className="empty">
            <p>No cosmic objects match your search.</p>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="card-grid">
            {items.map((o, i) => (
              <Reveal key={o.id} delay={(i % 3) * 80}>
                <TiltCard
                  className="object-card"
                  style={{ "--hue": o.hue }}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActive(o)}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActive(o)}
                >
                  <div
                    className="object-card-image"
                    style={{ backgroundImage: `url(${o.image})`, backgroundPosition: o.position }}
                  >
                    <span className="object-glow" />
                    <span className="tag">{CATEGORY_LABEL[o.category]}</span>
                  </div>
                  <div className="object-card-body">
                    <h3>{o.name}</h3>
                    <p className="muted">{o.type}</p>
                    <p>{o.summary}</p>
                    <div className="meta">
                      <span>
                        <b>Distance</b>
                        {o.distance}
                      </span>
                      <span>
                        <b>Size</b>
                        {o.size}
                      </span>
                    </div>
                    <span className="card-link">Learn more →</span>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <section className="section cta-band">
        <Reveal>
          <h2>
            Ready to leave <span>the deep sky</span>?
          </h2>
          <p>Fly through our own solar system and meet every planet up close.</p>
          <div className="btn-row">
            <Link to="/explore" className="btn btn-primary">
              Explore the Solar System <span>↗</span>
            </Link>
            <Link to="/missions" className="btn btn-ghost">
              See the Missions
            </Link>
          </div>
        </Reveal>
      </section>

      {active && (
        <Modal onClose={() => setActive(null)} label={active.name}>
          <div
            className="modal-image"
            style={{
              backgroundImage: `url(${active.image})`,
              backgroundPosition: active.position,
              "--hue": active.hue
            }}
          />
          <div className="modal-body">
            <span className="eyebrow">{CATEGORY_LABEL[active.category]}</span>
            <h2>{active.name}</h2>
            <p className="muted">{active.type}</p>
            <p>{active.details}</p>
            <dl className="facts">
              <div>
                <dt>Distance</dt>
                <dd>{active.distance}</dd>
              </div>
              <div>
                <dt>Size</dt>
                <dd>{active.size}</dd>
              </div>
            </dl>
          </div>
        </Modal>
      )}
    </PageShell>
  );
}
