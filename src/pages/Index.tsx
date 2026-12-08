import { lazy, Suspense, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, MapPin, Code2, Database, BrainCircuit, GraduationCap } from "lucide-react";
const ContactSection = lazy(() => import("@/components/ContactSection"));
import portrait from "@/assets/neev.jpg";

const projects = [
  { number: "01", name: "VECTALIS", type: "AI / DATA INTELLIGENCE", headline: "From raw data to clear decisions.", description: "A browser-native business intelligence platform for dataset exploration, interactive dashboards, and AI-assisted analytics. Data processing meets thoughtfully designed interfaces.", technology: ["React", "TypeScript", "DuckDB-WASM", "Apache ECharts", "Supabase"], live: "https://vectalis.vercel.app/", source: "https://github.com/neevlila/Vectalis", tone: "blue", symbol: "VX", visualLabel: "BROWSER-NATIVE ANALYTICS" },
  { number: "02", name: "FACE MARK", type: "COMPUTER VISION / DESKTOP", headline: "Recognition meets everyday utility.", description: "A local-first facial recognition attendance platform with enrollment, duplicate-attendance safeguards, automated reporting, and an administrative analytics dashboard.", technology: ["Python", "OpenCV", "Flask", "SQLite", "PyInstaller"], live: "https://face-mark-alpha.vercel.app/", source: "https://github.com/neevlila/Face-Recognition-Attendence-System", tone: "cyan", symbol: "FM", visualLabel: "REAL-TIME COMPUTER VISION" },
  { number: "03", name: "J.A.R.V.I.S.", type: "AI / DESKTOP AUTOMATION", headline: "An assistant that goes beyond conversation.", description: "A modular AI desktop ecosystem combining multiple language-model providers with code assistance, automation and engineering workflows through a unified interface.", technology: ["Python", "Flask", "Gemini", "NVIDIA NIM", "Automation"], live: "", source: "https://github.com/neevlila/jarvis", tone: "amber", symbol: "JV", visualLabel: "DESKTOP AI ECOSYSTEM" },
  { number: "04", name: "KRISHI MITRA", type: "AI / AGRICULTURE", headline: "Agricultural guidance, made accessible.", description: "A multilingual agriculture platform combining crop advice, image-assisted disease detection, and locally relevant weather information.", technology: ["React", "TypeScript", "Supabase", "Gemini API"], live: "https://krishi-miitra.vercel.app/", source: "https://github.com/neevlila/krishi-mitra", tone: "green", symbol: "KM", visualLabel: "MULTILINGUAL AGRI-TECH" },
  { number: "05", name: "SUSTAINABILITY ANALYZER", type: "AI / RESPONSIBLE COMPUTING", headline: "More efficient prompts. More awareness.", description: "An AI prompt analysis tool exploring token usage, estimated cost, and environmental impact, with model-assisted suggestions for leaner prompts.", technology: ["React", "TypeScript", "Netlify", "NVIDIA API"], live: "https://sustainable-token-analyzer.netlify.app/", source: "https://github.com/neevlila/Sustainable-Token-Analyzer", tone: "violet", symbol: "SA", visualLabel: "PROMPT INTELLIGENCE" }
];

const skills = [
  { icon: Code2, eyebrow: "01 / FRONTEND", name: "Interfaces & interaction", detail: "React, TypeScript, JavaScript, Tailwind CSS and responsive UI engineering. Building clear, accessible interfaces with practical design systems." },
  { icon: Database, eyebrow: "02 / BACKEND & CLOUD", name: "Systems & delivery", detail: "Python, REST APIs, Flask, FastAPI, PostgreSQL, MongoDB and Supabase. Git/GitHub workflows, Linux and deployment with Vercel, Cloudflare and Netlify." },
  { icon: BrainCircuit, eyebrow: "03 / AI & DATA", name: "Intelligent applications", detail: "Generative AI and LLM APIs, prompt engineering, LangChain, LangGraph and retrieval-augmented generation (RAG). Data work with DuckDB, OpenCV and scikit-learn." }
];

const certifications = [
  { name: "Agentic AI on AWS", org: "Amazon Web Services", url: "https://drive.google.com/file/d/1X_VwKl7FCArOz1Iz9nx6m8EsjX040iXM/view" },
  { name: "Prompt Engineering", org: "Google Cloud Skills Boost", url: "https://www.cloudskillsboost.google/public_profiles/11b5e5d0-f446-4102-b7e0-6e9570fb292f/badges/18623811" },
  { name: "Cyber Security Job Simulation", org: "Deloitte / Forage", url: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_68d6c37f7ede33c1018bd655_1760721809188_completion_certificate.pdf" }
];

const navigation = [{ href: "#work", label: "Work" }, { href: "#expertise", label: "Expertise" }, { href: "#about", label: "About" }, { href: "#credentials", label: "Credentials" }, { href: "#contact", label: "Contact" }];

const exploreLinks = [
  { href: "/blog/", label: "Engineering Journal", description: "Technical articles and lessons" },
  { href: "/tools/", label: "Developer Tools", description: "Free browser-based utilities" },
  { href: "/lab/", label: "Engineering Lab", description: "Experiments and resources" }
];
function ExploreNav() {
  return <details className="v3-explore" onKeyDown={event => { if (event.key === "Escape") { event.currentTarget.open = false; event.currentTarget.querySelector("summary")?.focus(); } }}><summary>Explore <span aria-hidden="true">⌄</span></summary><div className="v3-explore-panel">{exploreLinks.map(item => <a key={item.href} href={item.href}><strong>{item.label}</strong><small>{item.description}</small></a>)}</div></details>;
}
const projectPosters: Record<string, string> = {
  "01": "https://i.ibb.co/S7rNhBxY/Chat-GPT-Image-Dec-8-2026-05-43-34-AM-1.png",
  "02": "https://i.ibb.co/v46Gv3pS/Chat-GPT-Image-Dec-8-2026-05-43-35-AM-2.png",
  "03": "https://i.ibb.co/fzPGR9Fx/Chat-GPT-Image-Dec-8-2026-05-43-36-AM-3.png",
  "04": "https://i.ibb.co/WvZt3h7j/Chat-GPT-Image-Dec-8-2026-05-43-37-AM-4.png",
  "05": "https://i.ibb.co/Ppq6xPC/Chat-GPT-Image-Dec-8-2026-05-43-38-AM-5.png"
};
function ProjectVisual({project}: {project: (typeof projects)[number]}) {
  const [failed, setFailed] = useState(false);
  const poster = projectPosters[project.number];
  if (poster && !failed) return (
    <div className="v3-project-visual v3-project-poster">
      <img src={poster} alt={project.name + " concept illustration"} width={1648} height={928} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      <span className="v3-poster-caption">CONCEPT VISUAL</span>
    </div>
  );
  return <div className="v3-project-visual" aria-hidden="true"><span className="v3-project-visual-label">{project.visualLabel}</span><span className="v3-project-glyph">{project.symbol}</span><span className="v3-project-visual-index">{project.number} / 05</span><div className="v3-project-visual-orbit"/></div>;
}
export default function Index() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="portfolio-v3" id="top">
      <a href="#main" className="v3-skip">Skip to main content</a>
      <header className="v3-header">
        <div className="v3-frame v3-header-inner">
          <a className="v3-brand" href="#top" aria-label="Neev Lila, top of page"><span className="v3-brand-mark">N<span>.</span></span><span className="v3-brand-name">NEEV LILA<small>BUILD / DESIGN / SHIP</small></span></a>
          <nav aria-label="Main navigation" className="v3-nav">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}<ExploreNav /></nav>
          <a className="v3-header-contact" href="mailto:nneev223@gmail.com">Let's talk <ArrowUpRight size={16} aria-hidden="true" /></a>
          <button type="button" className="v3-menu-button" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-controls="v3-mobile-nav" aria-expanded={menuOpen}>{menuOpen ? <X size={23} /> : <Menu size={23} />}</button>
        </div>
        {menuOpen && <nav id="v3-mobile-nav" aria-label="Mobile navigation" className="v3-mobile-nav">{navigation.map(item => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}<ArrowUpRight size={17} aria-hidden="true"/></a>)}<ExploreNav /></nav>}
      </header>

      <main id="main">
        <section className="v3-hero v3-frame" aria-labelledby="hero-title">
          <div className="v3-hero-content">
            <div className="v3-eyebrow"><span className="v3-status-dot" /> OPEN TO SELECT OPPORTUNITIES <span className="v3-eyebrow-line" /></div>
            <p className="v3-hero-role">AI PRODUCT BUILDER <span>/</span> FULL-STACK DEVELOPER</p>
            <h1 id="hero-title">Building<br/><em>what's next.</em></h1>
            <p className="v3-lede">I design and build useful digital products, from AI-powered platforms and interactive data experiences to real-world automation.</p>
            <div className="v3-actions"><a className="v3-button v3-button-primary" href="#work">Explore my work <ArrowUpRight size={19} aria-hidden="true"/></a><a className="v3-button v3-button-quiet" href="#about">The person behind it <ArrowDown size={18} aria-hidden="true"/></a></div>
            <div className="v3-hero-meta"><span><MapPin size={14} aria-hidden="true"/> AHMEDABAD, INDIA</span><span>LOCAL TIME / IST</span><span>EST. BUILDER, ALWAYS LEARNING</span></div>
          </div>
          <div className="v3-hero-art" aria-hidden="true">
            <div className="v3-art-grid" />
            <div className="v3-art-ring v3-art-ring-one" />
            <div className="v3-art-ring v3-art-ring-two" />
            <div className="v3-art-orb" />
            <div className="v3-art-plane v3-art-plane-back"><span>01 / THINK</span><span>STRUCTURE</span></div>
            <div className="v3-art-plane v3-art-plane-front"><span className="v3-art-plane-top"><span className="v3-art-led"/> SYSTEM: BUILD MODE</span><div className="v3-art-big">N<span>.</span></div><div className="v3-art-plane-bottom"><span>HUMAN INTENT</span><span>→</span><span>WORKING SOFTWARE</span></div></div>
            <div className="v3-art-float v3-art-float-one">AI / DATA / DESIGN</div><div className="v3-art-float v3-art-float-two">02 / SHIP</div>
          </div>
          <a className="v3-scroll-indicator" href="#work"><span>SCROLL TO EXPLORE</span><ArrowDown size={17} aria-hidden="true"/></a>
        </section>

        <div className="v3-marquee" aria-label="Areas of focus">
          <div className="v3-marquee-inner">
            {[0, 1].map(copy => <div key={copy} className="v3-marquee-group" aria-hidden={copy === 1}>
              {["PRODUCT THINKING", "FRONTEND ENGINEERING", "AI SYSTEMS", "DATA EXPERIENCES", "COMPUTER VISION"].map(label => <span className="v3-marquee-item" key={label}><span>{label}</span><b aria-hidden="true">✳</b></span>)}
            </div>)}
          </div>
        </div>

        <section id="work" className="v3-section v3-frame" aria-labelledby="work-heading">
          <div className="v3-section-intro"><p className="v3-label">01 / SELECTED WORK</p><div className="v3-section-title-row"><h2 id="work-heading">Ideas, <em>made real.</em></h2><p>Not just concepts. Projects that connect product decisions, engineering, design and deployment.</p></div></div>
          <div className="v3-project-grid">
            {projects.map((project, index) => (
              <article key={project.name} className={"v3-project v3-project-" + project.tone + (index === 0 ? " v3-project-featured" : "")}>
                <ProjectVisual project={project} />
                <div className="v3-project-copy"><div className="v3-project-meta"><span>{project.type}</span><span>{project.number}</span></div><h3>{project.name}</h3><h4>{project.headline}</h4><p>{project.description}</p><div className="v3-tags">{project.technology.map(tag => <span key={tag}>{tag}</span>)}</div><div className="v3-project-links">{project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">View project <ArrowUpRight size={16} aria-hidden="true"/></a>}<a href={project.source} target="_blank" rel="noopener noreferrer">Source <Github size={16} aria-hidden="true"/></a></div></div>
              </article>
            ))}
          </div>
          <a className="v3-all-repos" href="https://github.com/neevlila?tab=repositories" target="_blank" rel="noopener noreferrer">Explore all repositories <ArrowUpRight size={20} aria-hidden="true"/></a>
        </section>

        <section id="expertise" className="v3-expertise" aria-labelledby="expertise-heading"><div className="v3-frame"><div className="v3-section-intro"><p className="v3-label">02 / CAPABILITIES</p><div className="v3-section-title-row"><h2 id="expertise-heading">Built across <em>disciplines.</em></h2><p>From the interface you touch to the systems that make it work.</p></div></div><div className="v3-expertise-grid">{skills.map(skill => <article className="v3-expertise-card" key={skill.name}><div className="v3-expertise-top"><span>{skill.eyebrow}</span><skill.icon size={23} strokeWidth={1.5} aria-hidden="true"/></div><h3>{skill.name}</h3><p>{skill.detail}</p><div className="v3-card-corner" aria-hidden="true">↗</div></article>)}</div><div className="v3-process"><span>MY APPROACH</span><p>Understand the problem <ArrowRight size={17} aria-hidden="true"/> Design the system <ArrowRight size={17} aria-hidden="true"/> Build & verify <ArrowRight size={17} aria-hidden="true"/> Ship & improve</p></div></div></section>

        <section id="about" className="v3-section v3-about v3-frame" aria-labelledby="about-heading"><div className="v3-about-image"><div className="v3-about-image-frame"><img src={portrait} alt="Neev Lila" loading="lazy" width={480} height={600}/><span className="v3-photo-stamp">NEEV / 2026</span></div><div className="v3-image-decor" aria-hidden="true">✳</div></div><div className="v3-about-content"><p className="v3-label">03 / THE PERSON</p><h2 id="about-heading">Curious by nature.<br/><em>Builder by choice.</em></h2><p>I'm Neev Lila, a B.Tech Information Technology student in Ahmedabad. I work at the intersection of thoughtful product design, full-stack engineering and AI-assisted development.</p><p>My projects range from browser-based business intelligence to computer vision and multilingual agricultural tools. I enjoy connecting the details: architecture, the interface, the edge cases and the final deployed product.</p><div className="v3-about-education"><div><GraduationCap size={22} aria-hidden="true"/><span><strong>B.Tech · Information Technology</strong><small>JG University · 2025–Present</small></span></div><div><GraduationCap size={22} aria-hidden="true"/><span><strong>Diploma · Computer Engineering</strong><small>Dr. Subhash University · 2022–2025</small></span></div></div><div className="v3-socials"><a href="https://github.com/neevlila" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={16} aria-hidden="true"/></a><a href="https://www.linkedin.com/in/neevlila/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={16} aria-hidden="true"/></a></div></div></section>

        <section id="credentials" className="v3-credentials v3-frame" aria-labelledby="credentials-heading"><div className="v3-section-intro"><p className="v3-label">04 / CONTINUOUS LEARNING</p><div className="v3-section-title-row"><h2 id="credentials-heading">Learning, <em>always.</em></h2><p>Selected verified training and professional simulations.</p></div></div><div className="v3-cert-list">{certifications.map((c, i) => <a key={c.name} href={c.url} target="_blank" rel="noopener noreferrer" className="v3-cert"><span className="v3-cert-index">0{i+1}</span><span className="v3-cert-name">{c.name}</span><span className="v3-cert-org">{c.org}</span><ArrowUpRight size={19} aria-hidden="true"/></a>)}</div></section>

        <div className="v3-contact-shell" id="contact"><div className="v3-frame"><p className="v3-label">05 / LET'S BUILD SOMETHING</p><h2 className="v3-contact-heading">Have a problem worth <em>solving?</em></h2><p className="v3-contact-intro">Good projects start with an honest conversation. Tell me what you're working on.</p></div><Suspense fallback={<div className="v3-contact-loading" role="status">Loading contact form…</div>}><ContactSection /></Suspense></div>
      </main>
      <footer className="v3-footer"><div className="v3-frame"><div className="v3-footer-top"><a href="#top" className="v3-footer-wordmark">NEEV LILA<span>.</span></a><a href="/explore/">EXPLORE RESOURCES ↗</a></div><div className="v3-footer-bottom"><span>© {new Date().getFullYear()} NEEV LILA · BUILT WITH INTENTION.</span><div><a href="https://github.com/neevlila" aria-label="GitHub" target="_blank" rel="noopener noreferrer"><Github size={18}/></a><a href="https://www.linkedin.com/in/neevlila/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><Linkedin size={18}/></a><a href="mailto:nneev223@gmail.com" aria-label="Email"><Mail size={18}/></a></div></div></div></footer>
    </div>
  );
}
