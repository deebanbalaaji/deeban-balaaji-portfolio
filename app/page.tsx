"use client";

import { useEffect, useRef, useState } from "react";

export type ThemeMode = "light" | "dark" | "system";

type Expertise = {
  title: string;
  eyebrow: string;
  description: string;
};

type Project = {
  title: string;
  category: string;
  summary: string;
  problem: string;
  approach: string;
  contribution: string;
  result: string;
  tools: string[];
};

export type PortfolioContent = {
  identity: {
    name: string;
    monogram: string;
    qualification: string;
    location: string;
    availability: string;
  };
  introduction: string;
  expertise: Expertise[];
  projects: Project[];
  timeline: { year: string; title: string; detail: string }[];
  tools: string[];
  links: { email: string; linkedin: string; resume: string };
};

const content: PortfolioContent = {
  identity: {
    name: "Your Name",
    monogram: "YN",
    qualification: "M.Tech · Aerospace Engineering",
    location: "Your location",
    availability: "Open to meaningful engineering opportunities",
  },
  introduction:
    "I bring research depth, analytical thinking and an engineering mindset to complex systems—turning ambiguity into clear models, considered decisions and practical outcomes.",
  expertise: [
    {
      eyebrow: "01 · Understand",
      title: "Systems thinking",
      description:
        "Frame complex problems, identify dependencies and build a clear path from question to solution.",
    },
    {
      eyebrow: "02 · Explore",
      title: "Analysis & simulation",
      description:
        "Use computational methods and engineering judgement to study behaviour before committing to decisions.",
    },
    {
      eyebrow: "03 · Develop",
      title: "Design reasoning",
      description:
        "Balance requirements, constraints and evidence to develop solutions that can be explained and defended.",
    },
    {
      eyebrow: "04 · Communicate",
      title: "Technical clarity",
      description:
        "Translate detailed technical work into concise narratives, visual evidence and actionable recommendations.",
    },
  ],
  projects: [
    {
      category: "Analysis · Replace with your field",
      title: "Technical study or simulation project",
      summary:
        "Use this space for the strongest example of how you investigated a difficult engineering question.",
      problem: "Describe the engineering problem, operating conditions and why the question mattered.",
      approach: "Explain your modelling, validation or experimental process in a clear sequence.",
      contribution: "State what you personally owned, decided, calculated, designed or improved.",
      result: "Add a verified finding, measurable outcome or key learning when your content is ready.",
      tools: ["Tool / method", "Analysis", "Documentation"],
    },
    {
      category: "Design · Replace with your field",
      title: "Engineering design or optimisation project",
      summary:
        "Show how you moved from requirements and constraints to a considered technical solution.",
      problem: "Define the design need, key requirements and the most important constraints.",
      approach: "Summarise concept development, trade-off analysis and verification activities.",
      contribution: "Clarify your role and the engineering decisions for which you were responsible.",
      result: "Replace this with a validated performance improvement or design conclusion.",
      tools: ["CAD / CAE", "Trade studies", "Validation"],
    },
    {
      category: "Research · Replace with your field",
      title: "M.Tech research or thesis project",
      summary:
        "Present your research as a focused case study: question, method, evidence and significance.",
      problem: "Introduce the research gap or technical question in language a broad engineering audience can follow.",
      approach: "Outline the method, assumptions, comparison criteria and how you checked reliability.",
      contribution: "Identify your original research, implementation, interpretation or technical writing.",
      result: "Add the supported conclusion and its practical or research relevance.",
      tools: ["Research", "Data analysis", "Technical writing"],
    },
  ],
  timeline: [
    {
      year: "Present",
      title: "Professional direction",
      detail: "Building a broad engineering practice grounded in analysis, design and continuous learning.",
    },
    {
      year: "20XX–20XX",
      title: "M.Tech · Aerospace Engineering",
      detail: "Replace with university, specialisation, thesis title and relevant academic highlights.",
    },
    {
      year: "20XX–20XX",
      title: "Bachelor’s degree",
      detail: "Replace with degree, institution and the foundation that shaped your engineering interests.",
    },
  ],
  tools: [
    "Computational analysis",
    "CAD / CAE",
    "Simulation workflows",
    "Data interpretation",
    "Technical research",
    "Design documentation",
    "Problem framing",
    "Engineering communication",
  ],
  links: {
    email: "mailto:your.email@example.com",
    linkedin: "https://www.linkedin.com/in/your-profile",
    resume: "#contact",
  },
};

const themeOrder: ThemeMode[] = ["system", "light", "dark"];

export default function Home() {
  const [theme, setTheme] = useState<ThemeMode>("system");
  const [activeExpertise, setActiveExpertise] = useState(0);
  const [openProject, setOpenProject] = useState<number | null>(0);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme") as ThemeMode | null;
    if (saved && themeOrder.includes(saved)) setTheme(saved);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      document.documentElement.dataset.theme =
        theme === "system" ? (media.matches ? "dark" : "light") : theme;
      document.documentElement.dataset.themeMode = theme;
    };
    apply();
    localStorage.setItem("portfolio-theme", theme);
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [theme]);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12 },
    );

    document.querySelectorAll(".reveal, .timeline-item").forEach((element) =>
      revealObserver.observe(element),
    );

    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const available = document.documentElement.scrollHeight - innerHeight;
      const progress = available > 0 ? scrollY / available : 0;
      document.documentElement.style.setProperty("--scroll-progress", String(progress));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateProgress);
    };
    updateProgress();
    addEventListener("scroll", onScroll, { passive: true });

    return () => {
      revealObserver.disconnect();
      removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const moveHero = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    requestAnimationFrame(() => {
      heroRef.current?.style.setProperty("--pointer-x", `${x * 24}px`);
      heroRef.current?.style.setProperty("--pointer-y", `${y * 24}px`);
    });
  };

  const cycleTheme = () => {
    const next = themeOrder[(themeOrder.indexOf(theme) + 1) % themeOrder.length];
    setTheme(next);
  };

  return (
    <main>
      <div className="scroll-progress" aria-hidden="true" />

      <nav className="nav-shell" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Back to top">
          <span className="brand-mark">{content.identity.monogram}</span>
          <span>{content.identity.name}</span>
        </a>
        <div className="nav-links">
          <a href="#expertise">Expertise</a>
          <a href="#work">Work</a>
          <a href="#journey">Journey</a>
        </div>
        <div className="nav-actions">
          <button className="theme-button" onClick={cycleTheme} aria-label={`Theme: ${theme}. Change theme`}>
            <span className="theme-orbit" aria-hidden="true"><span /></span>
            <span className="theme-label">{theme}</span>
          </button>
          <a className="nav-resume" href={content.links.resume}>Résumé</a>
        </div>
      </nav>

      <section
        className="hero"
        id="top"
        ref={heroRef}
        onPointerMove={moveHero}
        onPointerLeave={() => {
          heroRef.current?.style.setProperty("--pointer-x", "0px");
          heroRef.current?.style.setProperty("--pointer-y", "0px");
        }}
      >
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-coordinate coordinate-a">12.9716° N</div>
        <div className="hero-coordinate coordinate-b">SYSTEM / 01</div>
        <div className="orbital-system" aria-hidden="true">
          <span className="orbit orbit-one"><i /></span>
          <span className="orbit orbit-two"><i /></span>
          <span className="orbit-core">M.Tech</span>
        </div>
        <div className="hero-content">
          <div className="status-pill hero-enter delay-1">
            <span className="status-dot" /> {content.identity.availability}
          </div>
          <p className="hero-kicker hero-enter delay-2">{content.identity.qualification}</p>
          <h1 className="hero-title hero-enter delay-3">
            Engineering complex ideas into <span>clear, practical solutions.</span>
          </h1>
          <p className="hero-copy hero-enter delay-4">{content.introduction}</p>
          <div className="hero-actions hero-enter delay-5">
            <a className="button button-primary" href="#work">Explore selected work <span>↓</span></a>
            <a className="button button-quiet" href="#contact">Start a conversation <span>↗</span></a>
          </div>
        </div>
        <div className="hero-foot hero-enter delay-5">
          <span>{content.identity.location}</span>
          <span>Scroll to explore</span>
        </div>
      </section>

      <section className="section expertise-section" id="expertise">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">How I think</p>
            <h2>A connected engineering practice.</h2>
          </div>
          <p>Strong work rarely comes from one skill. It comes from understanding how analysis, design and communication strengthen each other.</p>
        </div>

        <div className="expertise-layout reveal">
          <div className="expertise-map" aria-label="Interactive expertise map">
            <div className="map-lines" aria-hidden="true" />
            <div className="map-core">
              <span>Core</span>
              Engineering<br />judgement
            </div>
            {content.expertise.map((item, index) => (
              <button
                key={item.title}
                className={`expertise-node node-${index + 1} ${activeExpertise === index ? "is-active" : ""}`}
                onMouseEnter={() => setActiveExpertise(index)}
                onFocus={() => setActiveExpertise(index)}
                onClick={() => setActiveExpertise(index)}
                aria-pressed={activeExpertise === index}
              >
                <span>0{index + 1}</span>
                {item.title}
              </button>
            ))}
          </div>
          <div className="expertise-detail" aria-live="polite">
            <p className="eyebrow">{content.expertise[activeExpertise].eyebrow}</p>
            <h3>{content.expertise[activeExpertise].title}</h3>
            <p>{content.expertise[activeExpertise].description}</p>
            <div className="detail-index">0{activeExpertise + 1} / 04</div>
          </div>
        </div>
      </section>

      <section className="section work-section" id="work">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Evidence, not decoration.</h2>
          </div>
          <p>Three structured templates ready for your strongest academic, research and engineering projects.</p>
        </div>

        <div className="project-list">
          {content.projects.map((project, index) => {
            const isOpen = openProject === index;
            return (
              <article className={`project-card reveal ${isOpen ? "is-open" : ""}`} key={project.title}>
                <button
                  className="project-summary"
                  onClick={() => setOpenProject(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={`project-${index}`}
                >
                  <span className="project-number">0{index + 1}</span>
                  <span className="project-title-group">
                    <span className="project-category">{project.category}</span>
                    <span className="project-title">{project.title}</span>
                    <span className="project-teaser">{project.summary}</span>
                  </span>
                  <span className="project-toggle" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
                <div className="project-details" id={`project-${index}`}>
                  <div className="project-visual" aria-hidden="true">
                    <span className="visual-grid" />
                    <span className="visual-ring ring-a" />
                    <span className="visual-ring ring-b" />
                    <span className="visual-axis axis-x" />
                    <span className="visual-axis axis-y" />
                    <strong>CASE / 0{index + 1}</strong>
                  </div>
                  <div className="project-facts">
                    {[
                      ["Problem", project.problem],
                      ["Approach", project.approach],
                      ["My contribution", project.contribution],
                      ["Outcome", project.result],
                    ].map(([label, value]) => (
                      <div className="fact" key={label}>
                        <span>{label}</span>
                        <p>{value}</p>
                      </div>
                    ))}
                    <div className="project-tools">
                      {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section journey-section" id="journey">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">Journey</p>
            <h2>Built through curiosity and rigour.</h2>
          </div>
          <p>A simple timeline ready for your education, research milestones and professional experience.</p>
        </div>
        <div className="timeline">
          {content.timeline.map((item, index) => (
            <article className="timeline-item" key={item.title} style={{ "--item-index": index } as React.CSSProperties}>
              <div className="timeline-marker"><span /></div>
              <div className="timeline-year">{item.year}</div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section toolkit-section" id="toolkit">
        <div className="toolkit-panel reveal">
          <div className="toolkit-intro">
            <p className="eyebrow">Working toolkit</p>
            <h2>Methods that move ideas forward.</h2>
            <p>Replace these broad capabilities with the specific software, methods and technical standards you use.</p>
          </div>
          <div className="tool-cloud">
            {content.tools.map((tool, index) => (
              <span key={tool} style={{ "--tool-index": index } as React.CSSProperties}>{tool}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="contact-panel reveal">
          <div className="contact-orbit" aria-hidden="true"><span /></div>
          <p className="eyebrow">Next conversation</p>
          <h2>Have a complex problem worth solving?</h2>
          <p>Once your details are ready, this becomes a direct line to your inbox and professional profile.</p>
          <div className="contact-actions">
            <a className="button button-primary" href={content.links.email}>Email me <span>↗</span></a>
            <a className="button button-quiet" href={content.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
          </div>
          <div className="availability-line"><span className="status-dot" /> {content.identity.availability}</div>
        </div>
      </section>

      <footer>
        <a className="brand" href="#top"><span className="brand-mark">{content.identity.monogram}</span><span>{content.identity.name}</span></a>
        <p>Professional portfolio template · Ready for your content</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
