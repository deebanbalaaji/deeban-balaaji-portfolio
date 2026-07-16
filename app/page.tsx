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
    mobile: string;
    availability: string;
  };
  introduction: string;
  expertise: Expertise[];
  projects: Project[];
  timeline: { year: string; title: string; detail: string }[];
  achievements: { year: string; title: string; detail: string }[];
  certifications: { year: string; title: string; issuer: string }[];
  languages: { name: string; level: string }[];
  tools: string[];
  links: { email: string; mobile: string; github: string; linkedin: string; resume: string };
};

const content: PortfolioContent = {
  identity: {
    name: "Deeban Balaaji Thiruvarul",
    monogram: "DBT",
    qualification: "M.Tech · Aeronautical Engineering",
    location: "Chennai, Tamil Nadu, India",
    mobile: "+91 86675 65928",
    availability: "Open to full-time opportunities · Relocation or remote",
  },
  introduction:
    "I combine aeronautical engineering, product design and project coordination—bringing technical rigour, creative precision and structured execution to multidisciplinary challenges.",
  expertise: [
    {
      eyebrow: "01 · Understand",
      title: "Systems thinking",
      description:
        "Define the real engineering question, identify system dependencies and establish a focused path to a defensible solution.",
    },
    {
      eyebrow: "02 · Explore",
      title: "Analysis & simulation",
      description:
        "Use computational methods, evidence and engineering judgement to understand behaviour before making design decisions.",
    },
    {
      eyebrow: "03 · Develop",
      title: "Design reasoning",
      description:
        "Balance performance requirements, practical constraints and available evidence to develop well-reasoned solutions.",
    },
    {
      eyebrow: "04 · Communicate",
      title: "Technical clarity",
      description:
        "Present detailed technical work through concise explanations, structured evidence and actionable conclusions.",
    },
  ],
  projects: [
    {
      category: "M.Tech thesis · UAV propulsion",
      title: "Aeroacoustic optimisation of UAV propeller blades",
      summary:
        "Design and numerical assessment of serrated leading-edge geometries for quieter UAV propulsion systems.",
      problem: "Investigate how serration geometry can influence propeller aeroacoustic behaviour, including tip-vortex and trailing-edge noise.",
      approach: "Developed parametric propeller geometry and used CFD-oriented analysis to compare relevant serration parameters.",
      contribution: "Owned the research framing, CAD development, engineering analysis, interpretation and thesis documentation.",
      result: "Produced a structured engineering assessment of serrated blade geometry and its relevance to quieter UAV propulsion.",
      tools: ["SolidWorks", "CFD", "Aeroacoustics", "UAV systems"],
    },
    {
      category: "B.E. thesis · Sustainable design",
      title: "Solar-powered food dehydrator",
      summary:
        "An off-grid food-preservation system designed around solar thermal energy and food-grade stainless steel.",
      problem: "Develop a sustainable dehydrator capable of retaining heat, distributing airflow and supporting reliable moisture removal.",
      approach: "Applied thermodynamic principles to chamber geometry, airflow distribution, material selection and controlled testing.",
      contribution: "Contributed to the mechanical design, thermal reasoning, CAD development and validation workflow.",
      result: "Completed a tested engineering prototype focused on temperature distribution, moisture removal and structural integrity.",
      tools: ["SolidWorks", "Thermal engineering", "Material science", "Testing"],
    },
    {
      category: "Product design · AI-assisted delivery",
      title: "End-to-end digital product design",
      summary:
        "A workflow combining user-centred design methods, reusable systems and AI-assisted front-end implementation.",
      problem: "Translate product requirements into coherent web and mobile experiences while reducing the distance between design and implementation.",
      approach: "Mapped user journeys, created component systems and prototypes in Figma, then supported implementation with AI code agents.",
      contribution: "Led interface design from information architecture and wireframes through high-fidelity prototypes and delivery support.",
      result: "Established a repeatable product-design workflow connecting research, design systems, prototyping and implementation.",
      tools: ["Figma", "UI/UX design", "Design systems", "React"],
    },
  ],
  timeline: [
    {
      year: "2026",
      title: "M.Tech · Aeronautical Engineering",
      detail: "Hindustan Institute of Technology & Science, Chennai · SGPA 7.52 · Thesis focused on UAV propeller aeroacoustics.",
    },
    {
      year: "Jul–Aug 2025",
      title: "Design Engineer Intern · Hypstuma",
      detail: "Supported serrated propeller-blade development for a heavy-payload quadcopter through CAD modelling, aerodynamic exploration and design documentation.",
    },
    {
      year: "Apr 2023–Mar 2024",
      title: "Project Management & UI/UX Designer · Techforge",
      detail: "Coordinated Agile project workflows and designed cloud and mobile product interfaces using Figma, Jira and ClickUp.",
    },
    {
      year: "2024",
      title: "B.E. · Mechanical Engineering",
      detail: "Vinayaka Mission Research Foundation, Salem · CGPA 8.205 · Foundation in thermal systems, design and manufacturing.",
    },
  ],
  achievements: [
    {
      year: "2026",
      title: "M.Tech · Aeronautical Engineering",
      detail: "Completed postgraduate study at HITS, Chennai, with a specialised thesis in UAV propulsion and aeroacoustic optimisation.",
    },
    {
      year: "2024",
      title: "B.E. · Mechanical Engineering",
      detail: "Completed undergraduate engineering with a CGPA of 8.205 at Vinayaka Mission Research Foundation, Salem.",
    },
  ],
  certifications: [
    { year: "2024", title: "SolidWorks Certified Associate · Mechanical Design", issuer: "Dassault Systèmes" },
    { year: "2024", title: "Fundamentals of Aerodynamics", issuer: "NPTEL · IIT Madras" },
    { year: "2024", title: "Google UX Design Professional Certificate", issuer: "Google · Coursera" },
  ],
  languages: [
    { name: "Tamil", level: "Native proficiency" },
    { name: "English", level: "Professional proficiency" },
  ],
  tools: [
    "SolidWorks",
    "CATIA V5",
    "ANSYS Fluent",
    "OpenFOAM",
    "CFD & FEA",
    "Figma",
    "Agile / Scrum",
    "Jira & ClickUp",
  ],
  links: {
    email: "mailto:deebanbalaaji@gmail.com",
    mobile: "tel:+918667565928",
    github: "https://github.com/deebanbalaaji",
    linkedin: "https://www.linkedin.com/in/deebanbalaajithiruvarul/",
    resume: "/resume.pdf",
  },
};

const themeOrder: ThemeMode[] = ["system", "light", "dark"];
const emailAddress = content.links.email.replace("mailto:", "");
const contactEmailHref = `https://mail.google.com/mail/?${new URLSearchParams({
  view: "cm",
  fs: "1",
  to: emailAddress,
  su: "Professional enquiry — Deeban Balaaji",
}).toString()}`;
const feedbackHref = `https://mail.google.com/mail/?${new URLSearchParams({
  view: "cm",
  fs: "1",
  to: emailAddress,
  su: "Portfolio feedback — Deeban Balaaji",
  body: `Hello Deeban,

I reviewed your portfolio and would like to share some feedback.

What worked well:
[Add your comments]

Suggested improvement:
[Add your suggestion]

Section or page:
[Optional]

Regards,
[Your name]`,
}).toString()}`;

export default function Home() {
  const [theme, setTheme] = useState<ThemeMode>("system");
  const [activeExpertise, setActiveExpertise] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const selectedExpertise = content.expertise[activeExpertise];

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme") as ThemeMode | null;
    const frame = requestAnimationFrame(() => {
      if (saved && themeOrder.includes(saved)) setTheme(saved);
    });
    return () => cancelAnimationFrame(frame);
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

  const closeMobileMenu = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const menu = event.currentTarget.closest("details");
    if (menu) menu.open = false;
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
          <a href="#credentials">Credentials</a>
          <a href="#contact">Contact</a>
        </div>
        <details className="mobile-menu">
          <summary aria-label="Open section menu">
            <span>Menu</span>
            <i aria-hidden="true" />
          </summary>
          <div className="mobile-menu-panel" aria-label="Section navigation">
            <div className="mobile-menu-heading"><span>Navigate</span><small>Portfolio sections</small></div>
            <div className="mobile-menu-links">
              {[
                ["Expertise", "#expertise"],
                ["Selected work", "#work"],
                ["Journey", "#journey"],
                ["Credentials", "#credentials"],
                ["Toolkit", "#toolkit"],
                ["Contact", "#contact"],
              ].map(([label, href], index) => (
                <a href={href} onClick={closeMobileMenu} key={href}>
                  <span>0{index + 1}</span><strong>{label}</strong><i>↘</i>
                </a>
              ))}
            </div>
            <a className="mobile-menu-resume" href={content.links.resume} download="Deeban-Balaaji-Thiruvarul-Resume.pdf">
              Download resume <i>↓</i>
            </a>
          </div>
        </details>
        <div className="nav-actions">
          <button className="theme-button" onClick={cycleTheme} aria-label={`Theme: ${theme}. Change theme`}>
            <span className="theme-orbit" aria-hidden="true"><span /></span>
            <span className="theme-label">{theme}</span>
          </button>
          <a className="nav-resume" href={content.links.resume} download="Deeban-Balaaji-Thiruvarul-Resume.pdf">Resume ↓</a>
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
            Engineering precision with <span>design intelligence.</span>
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
            <h2>A disciplined engineering approach.</h2>
          </div>
          <p>Strong engineering work connects careful analysis, considered design and clear technical communication.</p>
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
            <div className="process-control">
              <div className="process-meta"><span>How I work</span><span>Stage 0{activeExpertise + 1}</span></div>
              <div className="process-meter" aria-hidden="true">
                <span key={activeExpertise} style={{ width: `${((activeExpertise + 1) / content.expertise.length) * 100}%` }} />
              </div>
              <div className="process-steps" aria-label="Select working stage">
                {content.expertise.map((item, index) => (
                  <button
                    className={activeExpertise === index ? "is-active" : ""}
                    type="button"
                    aria-pressed={activeExpertise === index}
                    onClick={() => setActiveExpertise(index)}
                    key={item.title}
                  >
                    <span>0{index + 1}</span>
                    <strong>{item.eyebrow.split(" · ")[1]}</strong>
                  </button>
                ))}
              </div>
            </div>
            <div className="expertise-copy" key={selectedExpertise.title}>
              <p className="eyebrow">{selectedExpertise.eyebrow}</p>
              <h3>{selectedExpertise.title}</h3>
              <p>{selectedExpertise.description}</p>
              <div className="detail-index">0{activeExpertise + 1} / 04</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section work-section" id="work">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Research, design and delivery in practice.</h2>
          </div>
          <p>Three projects demonstrating research-led analysis, practical design and multidisciplinary delivery.</p>
        </div>

        <div className="project-list">
          {content.projects.map((project, index) => (
              <details className="project-card reveal" key={project.title}>
                <summary className="project-summary">
                  <span className="project-number">0{index + 1}</span>
                  <span className="project-title-group">
                    <span className="project-category">{project.category}</span>
                    <span className="project-title">{project.title}</span>
                    <span className="project-teaser">{project.summary}</span>
                  </span>
                  <span className="project-toggle" aria-hidden="true" />
                </summary>
                <div className="project-details">
                  <div className="project-details-inner">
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
                </div>
              </details>
          ))}
        </div>
      </section>

      <section className="section journey-section" id="journey">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">Journey</p>
            <h2>Built through curiosity and rigour.</h2>
          </div>
          <p>A concise timeline connecting aeronautical education, mechanical engineering and multidisciplinary industry experience.</p>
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

      <section className="section credentials-section" id="credentials">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">Credentials</p>
            <h2>Credentials with professional context.</h2>
          </div>
          <p>A structured record of achievements, certifications and language capabilities.</p>
        </div>
        <div className="credentials-grid">
          <article className="credential-panel achievement-panel reveal">
            <div className="credential-heading"><span>01</span><h3>Achievements</h3></div>
            <div className="achievement-list">
              {content.achievements.map((item) => (
                <div className="achievement-item" key={item.title}>
                  <span>{item.year}</span>
                  <div><h4>{item.title}</h4><p>{item.detail}</p></div>
                </div>
              ))}
            </div>
          </article>
          <article className="credential-panel certification-panel reveal">
            <div className="credential-heading"><span>02</span><h3>Certifications</h3></div>
            <div className="certification-list">
              {content.certifications.map((item) => (
                <div className="certification-item" key={item.title}>
                  <div><h4>{item.title}</h4><p>{item.issuer}</p></div><span>{item.year}</span>
                </div>
              ))}
            </div>
          </article>
          <article className="credential-panel language-panel reveal">
            <div className="credential-heading"><span>03</span><h3>Languages</h3></div>
            <div className="language-list">
              {content.languages.map((item, index) => (
                <div className="language-item" key={item.name}>
                  <div><h4>{item.name}</h4><p>{item.level}</p></div>
                  <span aria-label={`Proficiency level ${3 - index} of 3`}>{Array.from({ length: 3 }, (_, dot) => <i className={dot < 3 - index ? "is-filled" : ""} key={dot} />)}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="section toolkit-section" id="toolkit">
        <div className="toolkit-panel reveal">
          <div className="toolkit-intro">
            <p className="eyebrow">Working toolkit</p>
            <h2>Methods that move engineering forward.</h2>
            <p>A practical toolkit spanning mechanical design, simulation, product development and collaborative delivery.</p>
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
          <p className="eyebrow">Next conversation</p>
          <h2>Let’s discuss a meaningful engineering challenge.</h2>
          <p>For technical discussions, professional enquiries and meaningful engineering collaborations.</p>
          <div className="contact-actions">
            <a className="button button-primary" href={content.links.github} target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
            <a className="button button-quiet" href={content.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
            <a className="button button-quiet" href={content.links.resume} download="Deeban-Balaaji-Thiruvarul-Resume.pdf">Download resume <span>↓</span></a>
          </div>
          <div className="contact-details">
            <a href={contactEmailHref} target="_blank" rel="noreferrer" aria-label="Open a Gmail message to Deeban Balaaji"><span>Email</span><strong>{emailAddress}</strong></a>
            <a href={content.links.mobile} aria-label={`Call ${content.identity.mobile}`}><span>Mobile</span><strong>{content.identity.mobile}</strong></a>
            <div><span>Location</span><strong>{content.identity.location}</strong></div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-profile">
            <a className="footer-wordmark" href="#top" aria-label={`${content.identity.name}, back to top`}>
              <span>Deeban Balaaji</span>
            </a>
            <p>A multidisciplinary engineering portfolio connecting analysis, design and practical delivery.</p>
            <span className="footer-status"><i className="status-dot" /> Available for engineering opportunities</span>
          </div>
          <nav className="footer-group" aria-label="Footer portfolio navigation">
            <span className="footer-label">Portfolio</span>
            <a className="footer-link" href="#expertise">Expertise <i>↘</i></a>
            <a className="footer-link" href="#work">Selected work <i>↘</i></a>
            <a className="footer-link" href="#credentials">Credentials <i>↘</i></a>
          </nav>
          <div className="footer-group footer-feedback">
            <span className="footer-label">Feedback</span>
            <p>Found something useful or something that could be clearer?</p>
            <a href={feedbackHref} target="_blank" rel="noreferrer" aria-label="Open a pre-filled portfolio feedback email in Gmail">Share feedback <i>↗</i></a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 · Designed and developed by Deeban Balaaji Thiruvarul</p>
          <a className="footer-back" href="#top">Back to top <span>↑</span></a>
        </div>
      </footer>
    </main>
  );
}
