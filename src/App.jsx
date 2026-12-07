import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import SpaceLanding from "./components/SpaceLanding";
import "./App.css";

// Pages are code-split so the landing page stays fast and the
// Three.js solar system only loads when visited.
const Universe = lazy(() => import("./pages/Universe"));
const Explore = lazy(() => import("./pages/Explore"));
const Missions = lazy(() => import("./pages/Missions"));
const About = lazy(() => import("./pages/About"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  return (
    <>
      <Suspense fallback={<div className="route-loading">LOADING…</div>}>
        <Routes>
          <Route path="/" element={<SpaceLanding />} />
          <Route path="/universe" element={<Universe />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/missions" element={<Missions />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
