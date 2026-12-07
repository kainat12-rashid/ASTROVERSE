import Navbar from "./Navbar";
import useDocumentTitle from "../hooks/useDocumentTitle";
import * as THREE from "three";
import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Stars,
  useTexture,
  PointMaterial,
  OrbitControls,
  Sparkles
} from "@react-three/drei";

import {
  EffectComposer,
  Bloom,
  Vignette
} from "@react-three/postprocessing";

// 1. High-quality 360-degree panorama
function GalaxySky() {
  const skyRef = useRef();
  const texture = useTexture("/images/galaxy-panorama.png");
  const { gl } = useThree();

  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = gl.capabilities.getMaxAnisotropy();

  useFrame((state, delta) => {
    if (!skyRef.current) return;

    // Keep the sky sphere centered on the viewer
    skyRef.current.position.copy(state.camera.position);

    // Slow, continuous environmental rotation
    skyRef.current.rotation.y += delta * 0.006;
  });

  return (
    <mesh ref={skyRef}>
      <sphereGeometry args={[100, 128, 128]} />

      <meshBasicMaterial
        map={texture}
        side={THREE.BackSide}
        toneMapped={false}
      />
    </mesh>
  );
}


function CameraIntro() {
  const { camera } = useThree();
  const startTime = useRef(null);

  useFrame((state) => {
    if (startTime.current === null) {
      startTime.current = state.clock.elapsedTime;
    }

    const elapsed = state.clock.elapsedTime - startTime.current;
    const duration = 8;

    const progress = Math.min(elapsed / duration, 1);

    // Smooth cinematic easing
    const eased = 1 - Math.pow(1 - progress, 4);

    // Camera starts wide and gradually zooms in
    camera.fov = THREE.MathUtils.lerp(100, 62, eased);

    camera.updateProjectionMatrix();
  });

  return null;
}


// 3. Moving stars
function StarLayer({ count, size, speed, color }) {
  const pointsRef = useRef();

  const positions = useMemo(() => {
    const data = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      data[i * 3] = (Math.random() - 0.5) * 100;
      data[i * 3 + 1] = (Math.random() - 0.5) * 60;
      data[i * 3 + 2] = -Math.random() * 100;
    }

    return data;
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;

    const positionAttribute =
      pointsRef.current.geometry.attributes.position;

    for (let i = 0; i < count; i++) {
      const index = i * 3 + 2;

      positionAttribute.array[index] += speed * delta;

      if (positionAttribute.array[index] > 5) {
        positionAttribute.array[index] = -100;
      }
    }

    positionAttribute.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>

      <pointsMaterial
        size={size}
        color={color}
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// 4. Complete 3D environment
function SpaceScene() {
  return (
    <>
      <color attach="background" args={["#02030a"]} />

      {/* 360-degree galaxy */}
      <GalaxySky />

      {/* Background stars */}
      <Stars
        radius={120}
        depth={80}
        count={5000}
        factor={3.5}
        saturation={0.4}
        fade
        speed={0.3}
      />

      {/* Moving foreground stars */}
      
{/* Distant stars */}
<StarLayer
  count={900}
  size={0.035}
  speed={2}
  color="#7185c5"
/>

{/* Middle stars */}
<StarLayer
  count={500}
  size={0.07}
  speed={7}
  color="#b7caff"
/>

{/* Close stars */}
<StarLayer
  count={180}
  size={0.13}
  speed={16}
  color="#ffffff"
/>


      {/* Automatic cinematic zoom */}
      <CameraIntro />

      {/* Mouse drag exploration */}
   
<OrbitControls
  makeDefault
  enableDamping
  dampingFactor={0.04}
  enablePan={false}
  enableZoom={false}
  rotateSpeed={0.45}
  autoRotate
  autoRotateSpeed={0.12}
  minPolarAngle={Math.PI * 0.25}
  maxPolarAngle={Math.PI * 0.75}
/>

      {/* Cinematic visual effects */}
      <EffectComposer multisampling={0}>
        <Bloom
          intensity={0.8}
          luminanceThreshold={0.65}
          luminanceSmoothing={0.25}
          mipmapBlur
        />

        <Vignette
          eskil={false}
          offset={0.18}
          darkness={0.65}
        />
      </EffectComposer>
    </>
  );
}
// 5. ASTROVERSE landing page
export default function SpaceLanding() {
  useDocumentTitle();
  return (
    <main className="landing">

      <div className="space-canvas">
        <Canvas
          camera={{
            position: [0, 0, 0],
            fov: 100,
            near: 0.1,
            far: 200
          }}
          dpr={[1, 2]}
          gl={{
            antialias: true,
            powerPreference: "high-performance"
          }}
          
        >
          <SpaceScene />
        </Canvas>
        <>
  <Navbar />

  {/* Keep your existing Canvas and hero content here */}
</>
      </div>

      <section className="hero-copy">
        <p className="tagline">
          BEYOND THE KNOWN. INTO THE INFINITE.
        </p>

        <h1>ASTROVERSE</h1>

        <p className="hero-description">
          A journey through the wonders of our universe.
        </p>
      </section>

      <div className="exploration-hint">
        DRAG TO EXPLORE THE UNIVERSE
      </div>

    </main>
  );
}
<EffectComposer multisampling={0}>
  <Bloom
    intensity={0.8}
    luminanceThreshold={0.65}
    luminanceSmoothing={0.25}
    mipmapBlur
  />

  <Vignette
    eskil={false}
    offset={0.18}
    darkness={0.45}
  />
</EffectComposer>