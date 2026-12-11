"use client";
import { useEffect, useRef, useState } from "react";
import { ME, PROJECTS, CATS, WORK, STACK } from "./data";

const GH = "https://github.com/Eshika2/";
const GLYPHS = "!<>-_/[]{}=+*^?#01";
const ROLES = ["backend APIs", "real-time games", "Laravel systems", "ML experiments"];

function Scramble({ text }) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    let f = 0;
    const id = setInterval(() => {
      f++;
      setOut(text.split("").map((c, i) => (c === " " || i < f / 2 ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join(""));
      if (f > text.length * 2) clearInterval(id);
    }, 40);
    return () => clearInterval(id);
  }, [text]);
  return <>{out}</>;
}

function Typed() {
  const [t, setT] = useState("");
  useEffect(() => {
    let w = 0, i = 0, del = false, id;
    const step = () => {
      i += del ? -1 : 1;
      setT(ROLES[w].slice(0, i));
      let d = del ? 35 : 70;
      if (!del && i === ROLES[w].length) { del = true; d = 1400; }
      else if (del && i === 0) { del = false; w = (w + 1) % ROLES.length; d = 300; }
      id = setTimeout(step, d);
    };
    id = setTimeout(step, 900);
    return () => clearTimeout(id);
  }, []);
  return <>{t}<span className="caret" /></>;
}

function Count({ to }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let s, raf;
    const run = (t) => {
      s = s ?? t;
      const k = Math.min((t - s) / 1600, 1);
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(run);
    };
    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return v;
}

function NodeField() {
  const ref = useRef();
  useEffect(() => {
    const c = ref.current, x = c.getContext("2d");
    let w, h, pts, raf, m = { x: -999, y: -999 };
    const init = () => {
      w = c.width = c.offsetWidth; h = c.height = c.offsetHeight;
      pts = Array.from({ length: Math.min(90, (w / 14) | 0) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4 }));
    };
    const tick = () => {
      x.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy) || 1;
        if (d < 140) { p.x += (dx / d) * 1.6; p.y += (dy / d) * 1.6; }
        x.fillStyle = "#c084fc"; x.fillRect(p.x - 1, p.y - 1, 2.5, 2.5);
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < 120) { x.strokeStyle = `rgba(168,85,247,${(1 - d / 120) * 0.5})`; x.beginPath(); x.moveTo(pts[i].x, pts[i].y); x.lineTo(pts[j].x, pts[j].y); x.stroke(); }
      }
      raf = requestAnimationFrame(tick);
    };
    const mv = (e) => { const r = c.getBoundingClientRect(); m = { x: e.clientX - r.left, y: e.clientY - r.top }; };
    init(); tick();
    addEventListener("resize", init); addEventListener("pointermove", mv);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", init); removeEventListener("pointermove", mv); };
  }, []);
  return <canvas ref={ref} className="field" aria-hidden="true" />;
}

function Cursor() {
  const ref = useRef();
  useEffect(() => {
    let x = 0, y = 0, cx = 0, cy = 0, raf;
    const root = document.documentElement.style;
    const mv = (e) => {
      x = e.clientX; y = e.clientY;
      ref.current.classList.toggle("big", !!e.target.closest("a,button,.card"));
      root.setProperty("--x", x + "px"); root.setProperty("--y", y + "px");
    };
    const loop = () => {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      ref.current.style.transform = `translate(${cx}px,${cy}px)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", mv); loop();
    return () => { removeEventListener("pointermove", mv); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} className="cur"><i /></div>;
}

function Card({ p, i }) {
  const ref = useRef();
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    const s = ref.current.style;
    s.setProperty("--mx", x * 100 + "%"); s.setProperty("--my", y * 100 + "%");
    s.transform = `perspective(900px) rotateY(${(x - 0.5) * 9}deg) rotateX(${(0.5 - y) * 9}deg) translateZ(0)`;
  };
  return (
    <article ref={ref} className="card" style={{ "--i": i }} onPointerMove={move} onPointerLeave={() => (ref.current.style.transform = "")}>
      <span className="tag">{p.cat}{p.private ? ", private" : ""}</span>
      <h3>{p.name}</h3>
      <p>{p.text}</p>
      <small>{p.stack}</small>
      {p.repos && !p.private && (
        <div className="links">{p.repos.map((r) => <a key={r} href={GH + r} target="_blank" rel="noreferrer">{r}</a>)}</div>
      )}
    </article>
  );
}

export default function Page() {
  const [tab, setTab] = useState("All");
  const list = PROJECTS.filter((p) => tab === "All" || p.cat === tab);
  return (
    <>
      <Cursor />
      <header className="nav">
        <a href="#top" className="logo">ED</a>
        <nav>
          <a href="#projects">Projects</a>
          <a href="#work">Experience</a>
          <a href="#contact" className="hire">Hire me</a>
        </nav>
      </header>
      <main id="top">
        <section className="hero">
          <NodeField />
          <div className="inner">
            <p className="sub">Associate Backend Developer at Aventure IT Solutions</p>
            <h1><Scramble text="Eshika" /><br /><Scramble text="Dissanayake" /></h1>
            <p className="role">I build <b><Typed /></b></p>
            <div className="cta"><a className="btn" href="#projects">See my projects</a><a className="btn ghost" href={ME.github} target="_blank" rel="noreferrer">GitHub</a></div>
          </div>
        </section>

        <div className="marq" aria-hidden="true"><div>{[...STACK, ...STACK].map((s, i) => <span key={i}>{s}</span>)}</div></div>

        <section className="stats">
          <div><b><Count to={69} /></b><span>GitHub repositories</span></div>
          <div><b><Count to={247} /></b><span>contributions in the last year</span></div>
          <div><b><Count to={PROJECTS.length} /></b><span>projects explained below</span></div>
          <div><b><Count to={10} /></b><span>stars on GitHub</span></div>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <p className="intro">Real-time games, ERP backends, ML research and a few full stack apps. Filter by type, and open any repo from its card.</p>
          <div className="tabs">{["All", ...CATS].map((c) => (
            <button key={c} className={tab === c ? "on" : ""} onClick={() => setTab(c)}>{c}</button>
          ))}</div>
          <div className="grid" key={tab}>{list.map((p, i) => <Card key={p.name} p={p} i={i} />)}</div>
        </section>

        <section id="work">
          <h2>Experience</h2>
          <div className="tl">{WORK.map((w) => (
            <div key={w.role}><h3>{w.role}</h3><time>{w.when}, Aventure IT Solutions</time><p>{w.text}</p></div>
          ))}</div>
        </section>

        <section id="contact" className="contact">
          <h2>Let's build something.</h2>
          <a className="mail" href={`mailto:${ME.email}`}>{ME.email}</a>
          <p className="soc">
            <a href={ME.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={ME.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={ME.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a href={ME.facebook} target="_blank" rel="noreferrer">Facebook</a>
          </p>
        </section>
        <footer>Eshika Dissanayake, Matugama, Sri Lanka</footer>
      </main>
    </>
  );
}
