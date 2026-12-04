"use client";
import { useEffect, useState } from "react";
import { LINKS, PROJECTS, WORK, STACK, LEARNING } from "./data";

const GLYPHS = "!<>-_/[]{}=+*^?#01";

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

const RESPONSE = `{
  "name": "Eshika Dissanayaka",
  "role": "Associate Backend Developer",
  "company": "Aventure IT Solutions",
  "works_with": ["Laravel", "MySQL", "Node.js", "React"],
  "location": "Matugama, Sri Lanka",
  "status": 200
}`;

function Terminal() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const start = setTimeout(() => {
      const id = setInterval(() => setN((v) => (v >= RESPONSE.length ? v : v + 2)), 22);
      return () => clearInterval(id);
    }, 900);
    return () => clearTimeout(start);
  }, []);
  const shown = RESPONSE.slice(0, n);
  const html = shown
    .replace(/"([a-z_]+)":/g, '<i class="k">"$1"</i>:')
    .replace(/: (\d+)/g, ': <i class="n">$1</i>');
  return (
    <div className="term" aria-label="API response describing Eshika">
      <div className="req">GET /developers/eshika</div>
      <pre dangerouslySetInnerHTML={{ __html: html + (n < RESPONSE.length ? '<b class="caret"></b>' : "") }} />
    </div>
  );
}

function Project({ p }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`row ${open ? "open" : ""}`}>
      <button onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="rname">{p.name}</span>
        <span className="rkind">{p.kind}</span>
        <span className="plus" aria-hidden="true" />
      </button>
      <div className="more"><div>
        <p>{p.text}</p>
        <small>{p.stack}</small>
      </div></div>
    </div>
  );
}

export default function Page() {
  useEffect(() => {
    const move = (e) => {
      document.documentElement.style.setProperty("--x", e.clientX + "px");
      document.documentElement.style.setProperty("--y", e.clientY + "px");
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <>
      <header className="nav">
        <a href="#top">Eshika</a>
        <nav>
          <a href="#work">Work</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="top">
        <section className="hero">
          <h1><Scramble text="Eshika" /><br /><Scramble text="Dissanayaka" /></h1>
          <p className="lede">I build the servers, databases and APIs that apps run on. Laravel by day, Node.js and React when a project needs them.</p>
          <Terminal />
        </section>

        <section id="about" className="split">
          <h2>What I care about</h2>
          <p>APIs that are secure and boring to maintain: clear schemas, sensible middleware, predictable responses. I like working in short Scrum sprints, and I like fixing production problems at the root.</p>
        </section>

        <section id="work" className="split">
          <h2>Experience</h2>
          <div>
            {WORK.map((w) => (
              <article key={w.role} className="job">
                <h3>{w.role}</h3>
                <time>{w.when}</time>
                <p className="co">Aventure IT Solutions (Pvt) Ltd.</p>
                <ul>{w.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <p className="hint">Tap a project to open it.</p>
          {PROJECTS.map((p) => <Project key={p.name} p={p} />)}
        </section>

        <section className="split">
          <h2>Tools</h2>
          <dl>
            {STACK.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
          </dl>
        </section>

        <section className="split">
          <h2>Learning</h2>
          <ul className="plain">{LEARNING.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>

        <section id="contact" className="contact">
          <h2>Got something to build?</h2>
          <a className="mail" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
          <p className="soc"><a href={LINKS.github}>GitHub</a><a href={LINKS.linkedin}>LinkedIn</a></p>
        </section>
        <footer>Eshika Dissanayaka, Sri Lanka</footer>
      </main>
    </>
  );
}
