import { useEffect, useRef, useState } from "react";
import { mountGlass } from "./glass";
import { markPath } from "./harrisonMark";
import styles from "./Hero.module.css";

function Sculpture() {
  const canvas = useRef(null);
  const [mark, setMark] = useState("H");
  const scene = useRef(null);
  const manuallyPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const target = canvas.current;
    const prefersStill = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const initialise = () => {
      scene.current?.dispose();
      scene.current = mountGlass(target, mark);
      setReady(Boolean(scene.current));
      setPlaying(Boolean(scene.current) && !manuallyPaused.current && !prefersStill?.matches);
    };
    function onLoss(event) {
      event.preventDefault();
      scene.current?.dispose();
      scene.current = null;
      setReady(false);
      setPlaying(false);
    }
    const handlePreference = () => setPlaying(Boolean(scene.current) && !manuallyPaused.current && !prefersStill.matches);
    initialise();
    prefersStill?.addEventListener?.("change", handlePreference);
    target.addEventListener("webglcontextlost", onLoss);
    target.addEventListener("webglcontextrestored", initialise);
    return () => {
      prefersStill?.removeEventListener?.("change", handlePreference);
      target.removeEventListener("webglcontextlost", onLoss);
      target.removeEventListener("webglcontextrestored", initialise);
      scene.current?.dispose();
      scene.current = null;
    };
  }, [mark]);

  useEffect(() => { scene.current?.play(playing); }, [playing, ready, mark]);

  return (
    <div className={styles.stage}>
      <div className={styles.shadow} aria-hidden="true" />
      {!ready && (mark === "H" ? (
        <svg className={styles.fallbackH} viewBox="0 0 546 544" aria-hidden="true">
          <defs>
            <linearGradient id="harrison-blue" x1="0" x2="1" y1="1" y2="0">
              <stop stopColor="#031843" />
              <stop offset=".52" stopColor="#114dce" />
              <stop offset="1" stopColor="#07a8fe" />
            </linearGradient>
          </defs>
          <path fill="url(#harrison-blue)" d={markPath} />
        </svg>
      ) : <div className={styles.fallback} aria-hidden="true" />)}
      <canvas ref={canvas} aria-hidden="true" className={styles.art} />
      <div className={styles.selector} role="group" aria-label="Glass monogram">
        <button type="button" aria-label="Harrison Software H" title="Harrison Software"
          aria-pressed={mark === "H"} onClick={() => setMark("H")}>
          <svg width="18" height="18" viewBox="0 0 546 544" aria-hidden="true">
            <path d={markPath} fill="currentColor" />
          </svg>
        </button>
        <button type="button" aria-label="Colin’s C" title="Colin"
          aria-pressed={mark === "C"} onClick={() => setMark("C")}>C</button>
      </div>
      {ready && (
        <button className={styles.motion} type="button"
          aria-label={playing ? "Pause animation" : "Play animation"}
          onClick={() => {
            manuallyPaused.current = playing;
            setPlaying(!playing);
          }}>
          <svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M5 4h3.5v12H5zm6.5 0H15v12h-3.5z" /> : <path d="M6 3l11 7-11 7z" />}
          </svg>
        </button>
      )}
    </div>
  );
}

export default function Hero() {
  return (
    <section className={styles.hero} id="home" tabIndex={-1} aria-labelledby="name">
      <div className={"section-wrap " + styles.layout}>
        <div className={styles.copy}>
          <h1 id="name">Colin<br /> Harrison<span>.</span></h1>
          <p>I’m a full-stack software engineer. I use AI coding agents to build and test web apps faster.</p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#work">
              Explore work
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v14m-6-6 6 6 6-6" /></svg>
            </a>
            <a className={styles.secondary} href="#contact">
              Get in touch
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M5 4h11v11" /></svg>
            </a>
          </div>
        </div>
        <Sculpture />
      </div>
    </section>
  );
}
