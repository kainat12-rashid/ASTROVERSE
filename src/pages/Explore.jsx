import * as THREE from "three";
import { Component, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls, Stars, useProgress, useTexture } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import Navbar from "../components/Navbar";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { ALL_TEXTURE_URLS, PLANETS, PLANET_VISUALS, SUN } from "../data/planets";

const ALL_BODIES = [SUN, ...PLANETS];
const HOME_CAMERA = new THREE.Vector3(0, 30, 62);
const DEG = Math.PI / 180;

// Start fetching every surface map as soon as this page chunk loads.
ALL_TEXTURE_URLS.forEach((url) => useTexture.preload(url));

// Catches texture load failures so one bad file never blanks the scene.
class TextureBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    console.warn("[ASTROVERSE] Texture failed to load, using fallback:", error?.message || error);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function prepareTexture(gl) {
  return (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    tex.needsUpdate = true;
  };
}

// Real NASA/JPL surface map applied to a lit physical-looking material.
function SurfaceMaterial({ url }) {
  const gl = useThree((s) => s.gl);
  const map = useTexture(url, prepareTexture(gl));
  return <meshStandardMaterial map={map} roughness={0.9} metalness={0} />;
}

function SunMaterial({ url }) {
  const gl = useThree((s) => s.gl);
  const map = useTexture(url, prepareTexture(gl));
  // Colour multiplier > 1 pushes the Sun above the bloom threshold
  return <meshBasicMaterial map={map} color={new THREE.Color(1.6, 1.35, 1.05)} toneMapped={false} />;
}

// Saturn's ring strip: remap UVs so the 1-D texture runs radially.
function TexturedRing({ inner, outer, url }) {
  const gl = useThree((s) => s.gl);
  const map = useTexture(url, prepareTexture(gl));
  const geometry = useMemo(() => {
    const g = new THREE.RingGeometry(inner, outer, 160, 1);
    const pos = g.attributes.position;
    const uv = g.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const r = Math.hypot(pos.getX(i), pos.getY(i));
      uv.setXY(i, (r - inner) / (outer - inner), 0.5);
    }
    return g;
  }, [inner, outer]);

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} geometry={geometry}>
      <meshBasicMaterial
        map={map}
        color="#e6dcc4"
        transparent
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}

function SimpleRing({ inner, outer, color, opacity }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[inner, outer, 96]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
  );
}

// Procedural surface texture (banded for giants, mottled for rocky worlds)
function makeSurface(color, accent, banded) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 256, 128);

  let seed = [...color].reduce((a, c) => a + c.charCodeAt(0), 0);
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  if (banded) {
    for (let y = 0; y < 128; y += 4) {
      ctx.globalAlpha = 0.15 + rand() * 0.4;
      ctx.fillStyle = rand() > 0.5 ? accent : color;
      ctx.fillRect(0, y, 256, 2 + rand() * 6);
    }
  } else {
    for (let i = 0; i < 260; i++) {
      ctx.globalAlpha = 0.1 + rand() * 0.35;
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(rand() * 256, rand() * 128, 2 + rand() * 12, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function Sky() {
  const texture = useTexture("/images/galaxy-panorama.png");
  texture.colorSpace = THREE.SRGBColorSpace;
  return (
    <mesh>
      <sphereGeometry args={[300, 64, 64]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} color="#7a86b8" toneMapped={false} />
    </mesh>
  );
}

function OrbitRing({ radius, active }) {
  const geometry = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [radius]);

  return (
    <line geometry={geometry}>
      <lineBasicMaterial
        color={active ? "#6fd8ff" : "#4a6bd1"}
        transparent
        opacity={active ? 0.7 : 0.22}
      />
    </line>
  );
}

function Planet({ planet, index, registry, selectedId, onSelect, speedRef, showOrbits, showLabels }) {
  const group = useRef();
  const body = useRef();
  const angle = useRef(index * 1.45 + 0.4);
  const [hovered, setHovered] = useState(false);
  const selected = selectedId === planet.id;

  const visual = PLANET_VISUALS[planet.id];

  // Procedural stand-in used only while a texture loads or if it fails
  const fallbackMap = useMemo(
    () =>
      makeSurface(
        planet.color,
        planet.accent,
        ["jupiter", "saturn", "uranus", "neptune"].includes(planet.id)
      ),
    [planet]
  );
  const fallbackMaterial = <meshStandardMaterial map={fallbackMap} roughness={0.85} />;

  useFrame((_, delta) => {
    angle.current += delta * planet.speed * 0.25 * speedRef.current;
    const g = group.current;
    g.position.set(
      Math.cos(angle.current) * planet.distance,
      0,
      Math.sin(angle.current) * planet.distance
    );
    registry.current[planet.id] = g;
    if (body.current) body.current.rotation.y += delta * visual.spin * Math.max(speedRef.current, 0.2);
  });

  return (
    <>
      {showOrbits && <OrbitRing radius={planet.distance} active={selected} />}
      <group ref={group}>
       <group rotation={[0, 0, visual.tilt * DEG]}>
        <mesh
          ref={body}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(planet.id);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = "";
          }}
          scale={hovered || selected ? 1.12 : 1}
        >
          <sphereGeometry args={[planet.radius, 48, 48]} />
          <TextureBoundary fallback={fallbackMaterial}>
            <Suspense fallback={fallbackMaterial}>
              <SurfaceMaterial url={visual.map} />
            </Suspense>
          </TextureBoundary>
        </mesh>

        {/* Thin atmosphere glow */}
        <mesh scale={1.08}>
          <sphereGeometry args={[planet.radius, 32, 32]} />
          <meshBasicMaterial
            color={planet.color}
            transparent
            opacity={selected ? 0.2 : 0.07}
            side={THREE.BackSide}
            depthWrite={false}
          />
        </mesh>

        {planet.id === "saturn" && (
          <TextureBoundary
            fallback={<SimpleRing inner={planet.radius * 1.3} outer={planet.radius * 2.4} color="#cbb98a" opacity={0.6} />}
          >
            <Suspense fallback={null}>
              <TexturedRing inner={planet.radius * 1.3} outer={planet.radius * 2.4} url={visual.ringMap} />
            </Suspense>
          </TextureBoundary>
        )}
        {planet.id === "uranus" && (
          <SimpleRing inner={planet.radius * 1.5} outer={planet.radius * 1.9} color="#9fd6dc" opacity={0.28} />
        )}
       </group>

        {(showLabels || hovered || selected) && (
          <Html center position={[0, planet.radius + 0.9, 0]} zIndexRange={[10, 0]} style={{ pointerEvents: "none" }}>
            <span className={`planet-label ${selected ? "is-selected" : ""}`}>{planet.name}</span>
          </Html>
        )}
      </group>
    </>
  );
}

function SunBody({ selectedId, onSelect, registry }) {
  const ref = useRef();
  const group = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.05;
    registry.current.sun = group.current;
  });

  return (
    <group ref={group}>
      <mesh
        ref={ref}
        onClick={(e) => {
          e.stopPropagation();
          onSelect("sun");
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "";
        }}
        scale={hovered ? 1.04 : 1}
      >
        <sphereGeometry args={[SUN.radius, 64, 64]} />
        <TextureBoundary fallback={<meshBasicMaterial color="#ffb347" toneMapped={false} />}>
          <Suspense fallback={<meshBasicMaterial color="#ffb347" toneMapped={false} />}>
            <SunMaterial url={PLANET_VISUALS.sun.map} />
          </Suspense>
        </TextureBoundary>
      </mesh>
      <mesh scale={1.25}>
        <sphereGeometry args={[SUN.radius, 32, 32]} />
        <meshBasicMaterial color="#ff8a2a" transparent opacity={0.18} side={THREE.BackSide} depthWrite={false} />
      </mesh>
      <pointLight intensity={900} distance={0} decay={2} color="#fff1d6" />
      {selectedId === "sun" && (
        <Html center position={[0, SUN.radius + 1, 0]} style={{ pointerEvents: "none" }}>
          <span className="planet-label is-selected">The Sun</span>
        </Html>
      )}
    </group>
  );
}

// Moves the orbit target onto the selected body and eases the camera in.
function CameraRig({ selectedId, registry, resetToken }) {
  const controls = useThree((s) => s.controls);
  const camera = useThree((s) => s.camera);
  const transition = useRef({ t: 1, id: null, token: 0 });

  const target = selectedId ? ALL_BODIES.find((b) => b.id === selectedId) : null;
  const t = transition.current;
  if (t.id !== selectedId || t.token !== resetToken) {
    t.id = selectedId;
    t.token = resetToken;
    t.t = 0;
  }

  useFrame((_, delta) => {
    if (!controls) return;
    t.t = Math.min(t.t + delta / 1.6, 1);
    const k = 1 - Math.pow(1 - Math.min(delta * 4, 1), 2);

    const anchor = target ? registry.current[target.id] : null;
    const desiredTarget = anchor ? anchor.position : new THREE.Vector3(0, 0, 0);

    // Carry the camera along with the target so the framing is preserved
    const before = controls.target.clone();
    controls.target.lerp(desiredTarget, k);
    camera.position.add(controls.target.clone().sub(before));

    if (t.t < 1) {
      const offset = camera.position.clone().sub(controls.target);
      const wanted = target ? Math.max(target.radius * 5, 6) : HOME_CAMERA.length();
      if (!target) {
        offset.copy(HOME_CAMERA);
      } else {
        offset.setLength(THREE.MathUtils.lerp(offset.length(), wanted, k));
      }
      const desiredPos = controls.target.clone().add(offset);
      camera.position.lerp(desiredPos, target ? 1 : k);
    }
    controls.update();
  });

  return null;
}

function SolarScene({ selectedId, onSelect, speedRef, showOrbits, showLabels, resetToken }) {
  const registry = useRef({});

  return (
    <>
      <color attach="background" args={["#02030a"]} />
      <ambientLight intensity={0.5} />
      <Sky />
      <Stars radius={200} depth={60} count={4000} factor={4} fade speed={0.3} />

      <SunBody selectedId={selectedId} onSelect={onSelect} registry={registry} />
      {PLANETS.map((p, i) => (
        <Planet
          key={p.id}
          planet={p}
          index={i}
          registry={registry}
          selectedId={selectedId}
          onSelect={onSelect}
          speedRef={speedRef}
          showOrbits={showOrbits}
          showLabels={showLabels}
        />
      ))}

      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.06}
        enablePan={false}
        minDistance={3}
        maxDistance={120}
        rotateSpeed={0.6}
      />
      <CameraRig selectedId={selectedId} registry={registry} resetToken={resetToken} />

      <EffectComposer multisampling={0}>
        <Bloom intensity={0.9} luminanceThreshold={0.75} luminanceSmoothing={0.3} mipmapBlur />
        <Vignette eskil={false} offset={0.2} darkness={0.6} />
      </EffectComposer>
    </>
  );
}

function TextureLoader() {
  const { active, progress } = useProgress();
  const [dismissed, setDismissed] = useState(false);
  const done = !active && progress >= 100;

  // Let the bar finish, then remove the overlay
  useEffect(() => {
    if (!done) return;
    const id = setTimeout(() => setDismissed(true), 600);
    return () => clearTimeout(id);
  }, [done]);

  if (dismissed) return null;
  return (
    <div className={`texture-loader ${done ? "is-done" : ""}`} role="status">
      <span>LOADING PLANETARY SURFACES</span>
      <div className="texture-loader-bar">
        <i style={{ width: `${Math.round(progress)}%` }} />
      </div>
      <small>{Math.round(progress)}%</small>
    </div>
  );
}

export default function Explore() {
  useDocumentTitle("Explore");
  const [selectedId, setSelectedId] = useState(null);
  const [speed, setSpeed] = useState(1);
  const [paused, setPaused] = useState(false);
  const [showOrbits, setShowOrbits] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [resetToken, setResetToken] = useState(0);
  const [panelOpen, setPanelOpen] = useState(true);

  const speedRef = useRef(1);
  speedRef.current = paused ? 0 : speed;

  const selected = ALL_BODIES.find((b) => b.id === selectedId) || null;
  const select = useCallback((id) => setSelectedId(id), []);
  const reset = () => {
    setSelectedId(null);
    setResetToken((n) => n + 1);
  };

  const step = (dir) => {
    const idx = ALL_BODIES.findIndex((b) => b.id === selectedId);
    const next = (idx + dir + ALL_BODIES.length) % ALL_BODIES.length;
    setSelectedId(ALL_BODIES[idx === -1 ? (dir > 0 ? 0 : ALL_BODIES.length - 1) : next].id);
  };

  return (
    <div className="explore-page">
      <Navbar />
      <TextureLoader />

      <div className="explore-canvas">
        <Canvas
          camera={{ position: HOME_CAMERA.toArray(), fov: 50, near: 0.1, far: 600 }}
          dpr={[1, 2]}
          gl={{ antialias: true, powerPreference: "high-performance" }}
          onPointerMissed={() => setSelectedId(null)}
        >
          <SolarScene
            selectedId={selectedId}
            onSelect={select}
            speedRef={speedRef}
            showOrbits={showOrbits}
            showLabels={showLabels}
            resetToken={resetToken}
          />
        </Canvas>
      </div>

      {/* Body list */}
      <aside className="explore-list" aria-label="Solar system bodies">
        <span className="eyebrow">✦ SOLAR SYSTEM</span>
        <ul>
          {ALL_BODIES.map((b) => (
            <li key={b.id}>
              <button
                type="button"
                className={selectedId === b.id ? "is-active" : ""}
                onClick={() => setSelectedId(b.id)}
              >
                <i style={{ background: b.color }} />
                {b.name.replace("The ", "")}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Info panel */}
      <section className={`explore-info ${selected ? "has-selection" : ""}`}>
        {selected ? (
          <>
            <button type="button" className="info-close" onClick={() => setSelectedId(null)} aria-label="Close details">
              ✕
            </button>
            <span className="eyebrow">{selected.type}</span>
            <h2>{selected.name}</h2>
            <p>{selected.description}</p>
            <dl className="facts">
              {Object.entries(selected.facts).map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="info-nav">
              <button type="button" className="btn btn-ghost" onClick={() => step(-1)}>
                ← Prev
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => step(1)}>
                Next →
              </button>
            </div>
            <Link to="/missions" className="card-link">
              See missions to the solar system →
            </Link>
          </>
        ) : (
          <>
            <span className="eyebrow">INTERACTIVE SOLAR SYSTEM</span>
            <h2>Choose a world</h2>
            <p>
              Click any planet or the Sun to fly to it and read its profile. Drag to rotate the view and scroll to zoom.
              Sizes and distances are scaled for readability.
            </p>
          </>
        )}
      </section>

      {/* Controls */}
      <div className={`explore-controls ${panelOpen ? "" : "is-collapsed"}`}>
        <button type="button" className="controls-toggle" onClick={() => setPanelOpen((v) => !v)} aria-expanded={panelOpen}>
          {panelOpen ? "Hide controls" : "Controls"}
        </button>
        {panelOpen && (
          <>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setPaused((p) => !p)}>
              {paused ? "▶ Play" : "❚❚ Pause"}
            </button>
            <label className="slider">
              <span>Speed {speed.toFixed(1)}×</span>
              <input
                type="range"
                min="0.2"
                max="6"
                step="0.2"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
              />
            </label>
            <button
              type="button"
              className={`btn btn-ghost btn-sm ${showOrbits ? "is-on" : ""}`}
              onClick={() => setShowOrbits((v) => !v)}
              aria-pressed={showOrbits}
            >
              Orbits
            </button>
            <button
              type="button"
              className={`btn btn-ghost btn-sm ${showLabels ? "is-on" : ""}`}
              onClick={() => setShowLabels((v) => !v)}
              aria-pressed={showLabels}
            >
              Labels
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>
              ⟲ Reset view
            </button>
          </>
        )}
      </div>
    </div>
  );
}
