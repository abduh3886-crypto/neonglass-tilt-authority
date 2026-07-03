import { useEffect, useRef, useState, useCallback } from "react";
import {
  Shapes,
  CirclePlay,
  Share2,
  Image,
  MessageCircle,
  PenTool,
  Wand,
  Rocket,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

/* ─── Constants ─── */
const HERO_IMG =
  "https://storage.googleapis.com/dala-prod-public-storage/generated-images/6f9440f4-3719-4d29-9088-851c59217295/hero-robot-f598fcb3-1783084426308.webp";
const PORTFOLIO = [
  {
    src: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/6f9440f4-3719-4d29-9088-851c59217295/portfolio-logo-ophir-4e7493ea-1783084426146.webp",
    tag: "Logo Design",
    title: "Ophir Technologies",
    wide: false,
    tall: false,
  },
  {
    src: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/6f9440f4-3719-4d29-9088-851c59217295/portfolio-delta-4626e603-1783084426391.webp",
    tag: "Logo Design",
    title: "Delta Delivery",
    wide: false,
    tall: false,
  },
  {
    src: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/6f9440f4-3719-4d29-9088-851c59217295/portfolio-thumb-1-e0793627-1783084427058.webp",
    tag: "Thumbnail Design",
    title: "AI Masterclass",
    wide: true,
    tall: false,
  },
  {
    src: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/6f9440f4-3719-4d29-9088-851c59217295/portfolio-thumb-2-b16615c8-1783084426418.webp",
    tag: "Thumbnail Design",
    title: "Thumbnail Tutorial",
    wide: false,
    tall: false,
  },
  {
    src: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/6f9440f4-3719-4d29-9088-851c59217295/portfolio-poster-1c2e7bf9-1783084429921.webp",
    tag: "Poster Design",
    title: "Earning With AI",
    wide: false,
    tall: true,
  },
];

const SERVICES = [
  {
    glow: "cyan" as const,
    Icon: Shapes,
    title: "Logo & Brand Identity",
    desc: "Strategic visual identities that anchor your brand in recognition and trust. From concept to complete identity systems.",
  },
  {
    glow: "purple" as const,
    Icon: CirclePlay,
    title: "High-Click Thumbnails",
    desc: "YouTube and social thumbnails optimized for CTR. Bold typography, striking color theory, and proven click-psychology patterns.",
  },
  {
    glow: "pink" as const,
    Icon: Share2,
    title: "Social Media Kits",
    desc: "Cohesive visual packages spanning stories, posts, banners, and highlights. One voice, one look, everywhere.",
  },
  {
    glow: "white" as const,
    Icon: Image,
    title: "Premium Posters",
    desc: "Event and promotional posters that stop the scroll. Print-ready or digital, every composition is a statement.",
  },
];

const PROCESS = [
  {
    num: "1",
    Icon: MessageCircle,
    title: "Discovery",
    desc: "We unpack your brand, audience, and goals. Every project starts with a focused brief that defines the win.",
  },
  {
    num: "2",
    Icon: PenTool,
    title: "Concept",
    desc: "Moodboards, sketches, and rough drafts. We explore directions and refine until the strongest concept emerges.",
  },
  {
    num: "3",
    Icon: Wand,
    title: "Execution",
    desc: "Full production with obsessive attention to detail. Every pixel, every curve, every color calibrated for impact.",
  },
  {
    num: "4",
    Icon: Rocket,
    title: "Delivery",
    desc: "Final assets delivered in every format you need. Source files, exports, and usage guides included.",
  },
];

/* ─── Logo SVG ─── */
function LogoMark({ id }: { id: string }) {
  return (
    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="42" height="42" rx="10" fill={`url(#${id})`} />
      <path
        d="M12 28V14L18 22L24 14V28"
        stroke="#050508"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="30" cy="28" r="3" fill="#050508" />
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="42" y2="42">
          <stop offset="0%" stopColor="#00f0ff" />
          <stop offset="100%" stopColor="#8a2be2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ─── 3D Tilt Hook ─── */
function useTilt(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rx = ((y - cy) / cy) * -8;
      const ry = ((x - cx) / cx) * 8;
      el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
      const glow = el.querySelector(".tilt-card-glow") as HTMLElement | null;
      if (glow) {
        glow.style.background = `radial-gradient(ellipse at ${(x / rect.width) * 100}% ${(y / rect.height) * 100}%, rgba(0,240,255,0.12) 0%, transparent 65%)`;
      }
    };

    const handleLeave = () => {
      el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
      el.style.transition = "transform 0.5s cubic-bezier(0.16,1,0.3,1)";
      const glow = el.querySelector(".tilt-card-glow") as HTMLElement | null;
      if (glow) glow.style.background = "radial-gradient(ellipse at center, rgba(0,240,255,0.06) 0%, transparent 70%)";
    };

    const handleEnter = () => {
      el.style.transition = "transform 0.1s ease-out";
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    el.addEventListener("mouseenter", handleEnter);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
      el.removeEventListener("mouseenter", handleEnter);
    };
  }, [ref]);
}

/* ─── Scroll Reveal ─── */
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ─── TiltCard Component ─── */
function TiltCard({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useTilt(ref);
  return (
    <div ref={ref} className="tilt-card">
      <div className="tilt-card-glow" />
      <img src={src} alt={alt} className="tilt-card-img" loading="eager" />
    </div>
  );
}

/* ─── App ─── */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useScrollReveal();

  useEffect(() => {
    const onScroll = () => {
      navRef.current?.classList.toggle("scrolled", window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = useCallback((id: string) => {
    const el = document.querySelector(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, []);

  return (
    <div className="app-root">
      {/* Navigation */}
      <nav ref={navRef} className="nav">
        <div className="nav-inner">
          <a href="#" className="nav-logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
            <LogoMark id="logo-grad" />
            <span className="nav-brand">La Graphics</span>
          </a>
          <ul className="nav-links">
            <li><a href="#services" className="nav-link" onClick={(e) => { e.preventDefault(); scrollTo("#services"); }}>Services</a></li>
            <li><a href="#portfolio" className="nav-link" onClick={(e) => { e.preventDefault(); scrollTo("#portfolio"); }}>Portfolio</a></li>
            <li><a href="#process" className="nav-link" onClick={(e) => { e.preventDefault(); scrollTo("#process"); }}>Process</a></li>
            <li><a href="#contact" className="nav-link nav-cta" onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }}>Start a Project</a></li>
          </ul>
          <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div className={`nav-overlay${menuOpen ? " active" : ""}`}>
        {[
          ["#services", "Services"],
          ["#portfolio", "Portfolio"],
          ["#process", "Process"],
          ["#contact", "Start a Project"],
        ].map(([href, label]) => (
          <a
            key={href}
            href={href}
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              scrollTo(href);
            }}
          >
            {label}
          </a>
        ))}
      </div>

      {/* Hero */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content reveal">
            <span className="hero-badge">
              <span className="badge-dot" />
              Premium Design Studio
            </span>
            <h1 className="hero-headline">
              We Craft<br /><span className="hero-gradient">Digital Authority</span>
            </h1>
            <p className="hero-sub">
              Bold brand identities, high-click thumbnails, and immersive visual kits engineered to capture attention and convert audiences across every platform.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => scrollTo("#portfolio")}>
                View Our Work
                <ArrowRight size={18} />
              </button>
              <button className="btn btn-ghost" onClick={() => scrollTo("#contact")}>
                Get in Touch
              </button>
            </div>
          </div>
          <div className="hero-visual reveal delay-200">
            <TiltCard src={HERO_IMG} alt="La Graphics digital design showcase" />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services" id="services">
        <div className="section-container">
          <h2 className="section-heading reveal">Core Pillars</h2>
          <p className="section-sub reveal delay-100">
            Four disciplines. One vision. Every deliverable engineered to command attention.
          </p>
          <div className="services-grid">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.title} {...s} delay={i + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="portfolio" id="portfolio">
        <div className="section-container">
          <h2 className="section-heading reveal">Curated Showcase</h2>
          <p className="section-sub reveal delay-100">
            Selected work across brand identity, thumbnail design, and promotional posters.
          </p>
          <div className="portfolio-grid">
            {PORTFOLIO.map((p, i) => (
              <div
                key={p.title}
                className={`portfolio-item reveal delay-${(i + 1) * 100}${p.wide ? " portfolio-item-wide" : ""}${p.tall ? " portfolio-item-tall" : ""}`}
              >
                <div className="portfolio-card">
                  <img src={p.src} alt={p.title} loading="lazy" />
                  <div className="portfolio-overlay">
                    <span className="portfolio-tag">{p.tag}</span>
                    <h3 className="portfolio-title">{p.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="process" id="process">
        <div className="section-container">
          <h2 className="section-heading reveal">The 4-Step Blueprint</h2>
          <p className="section-sub reveal delay-100">
            A refined workflow that turns your vision into a polished visual product, on time and on brand.
          </p>
          <div className="process-track">
            <div className="process-connector" aria-hidden="true" />
            <div className="process-steps">
              {PROCESS.map((p, i) => (
                <div key={p.title} className={`process-step reveal delay-${(i + 1) * 100}`}>
                  <div className="step-marker">
                    <span className="step-number">{p.num}</span>
                    <p.Icon size={28} className="step-icon-svg" />
                  </div>
                  <h3 className="step-title">{p.title}</h3>
                  <p className="step-desc">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="contact">
        <div className="footer-container">
          <div className="footer-brand">
            <a href="#" className="nav-logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              <LogoMark id="logo-grad-footer" />
              <span className="nav-brand">La Graphics</span>
            </a>
            <p className="footer-tagline">Premium design studio. Digital authority, crafted.</p>
          </div>
          <div className="footer-social">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="TikTok">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 La Graphics. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

/* ─── Service Card ─── */
function ServiceCard({
  glow,
  Icon,
  title,
  desc,
  delay,
}: {
  glow: "cyan" | "purple" | "pink" | "white";
  Icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  desc: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useTilt(ref);
  return (
    <div ref={ref} className={`service-card reveal delay-${delay * 100}`} data-glow={glow}>
      <div className="service-icon">
        <Icon size={22} />
      </div>
      <h3 className="service-title">{title}</h3>
      <p className="service-desc">{desc}</p>
    </div>
  );
}
