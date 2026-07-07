import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, ArrowUpRight, Sparkles, Bot, MessageCircle, Target, Megaphone, Mail, Zap,
  CheckCircle2, Star, Phone, MapPin, ShieldCheck,
  ChevronDown, LineChart, Send, Menu, X,
} from "lucide-react";
import { OftenLogo } from "@/components/OftenLogo";
import heroImg from "@/assets/hero-laptop.jpg";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Often Tech — Websites & AI Systems That Turn Visitors Into Customers" },
      { name: "description", content: "Premium websites, AI appointment setters, WhatsApp automation, Meta Ads and lead generation systems for businesses ready to scale." },
    ],
  }),
  component: OftenTechHome,
});

/* ---------- Hooks ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useCounter(target: number, duration = 1800) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !started.current) {
        started.current = true;
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.floor(target * eased));
          if (p < 1) requestAnimationFrame(tick);
          else setVal(target);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [target, duration]);
  return { val, ref };
}

/* ---------- Ambient ---------- */
function AuroraBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-aurora animate-aurora" />
      <div className="absolute inset-0 grid-bg opacity-40" />
    </div>
  );
}

function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e: MouseEvent) => {
      el.style.setProperty("--mx", `${e.clientX}px`);
      el.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] hidden md:block"
      style={{
        background:
          "radial-gradient(600px circle at var(--mx, 50%) var(--my, 50%), rgba(168,85,247,0.08), transparent 60%)",
      }}
    />
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.28em] text-white/50">
      <span className="h-px w-8 bg-gradient-to-r from-transparent via-[#A855F7]/70 to-[#A855F7]" />
      {children}
    </div>
  );
}

function SectionNumber({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.25em] text-white/40">
      <span className="text-[#A855F7]">{n}</span>
      <span className="h-px w-6 bg-white/15" />
      <span>{label}</span>
    </div>
  );
}

function PrimaryBtn({
  href = "#contact", children, className = "",
}: { href?: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={`btn-magnetic group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-glow ${className}`}
      style={{ background: "linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)" }}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </a>
  );
}

function GhostBtn({
  href = "#work", children, className = "",
}: { href?: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={`btn-magnetic inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-white/90 hover:border-white/25 hover:bg-white/[0.06] ${className}`}
    >
      {children}
    </a>
  );
}

/* ---------- Nav ---------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    ["Services", "#services"], ["Work", "#work"],
    ["Process", "#process"], ["Results", "#results"], ["FAQ", "#faq"],
  ];
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}>
      <div className={`mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8 transition-all duration-500 ${scrolled ? "max-w-5xl rounded-full border border-white/[0.08] bg-black/60 py-2.5 backdrop-blur-xl" : ""}`}>
        <a href="#top" className="flex items-center gap-2.5">
          <OftenLogo className="h-9 w-9 rounded-lg" showWordmark={false} />
          <span className="font-display text-[15px] font-semibold tracking-tight text-white">
            Often<span className="text-[#A855F7]">Tech</span>
          </span>
        </a>
        <nav className="hidden items-center gap-9 md:flex">
          {links.map(([l, h]) => (
            <a key={h} href={h} className="text-[13px] font-medium text-white/60 transition-colors hover:text-white">
              {l}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contact"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-[13px] font-semibold text-white hover:bg-white/[0.06]">
            Book Free Call <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button onClick={() => setOpen((o) => !o)}
            className="md:hidden rounded-full border border-white/10 bg-white/5 p-2 text-white">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden mx-4 mt-2 rounded-2xl border border-white/10 bg-black/85 p-4 backdrop-blur-xl">
          <div className="flex flex-col gap-1">
            {links.map(([l, h]) => (
              <a key={h} href={h} onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-white/80 hover:bg-white/5">
                {l}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white"
              style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
              Book Free Call <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------- Tilt on hover ---------- */
function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef<number>(0);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      el.style.transform = `perspective(1200px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg) translateZ(0)`;
    });
  };
  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg)";
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="transition-transform duration-300 ease-out will-change-transform"
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </div>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  return (
    <section id="top" className="relative isolate min-h-screen overflow-hidden pt-36 pb-24 md:pt-44">
      <AuroraBackdrop />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="reveal">
            <Eyebrow>AI + Web Development · Est. 2021</Eyebrow>
          </div>
          <h1 className="reveal mt-7 font-display text-[44px] font-medium leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl lg:text-[76px]">
            Websites & AI systems that turn visitors into
            <span className="text-gradient italic font-normal"> customers.</span>
          </h1>
          <p className="reveal mt-7 max-w-xl text-[15px] leading-relaxed text-white/60 md:text-base">
            We build high-converting websites, AI appointment setters, WhatsApp
            automation, Meta Ads and lead generation systems — the growth stack
            modern businesses use to close more customers, faster.
          </p>
          <div className="reveal mt-9 flex flex-wrap items-center gap-3">
            <PrimaryBtn href="#contact">Book Free Strategy Call <ArrowRight className="h-4 w-4" /></PrimaryBtn>
            <GhostBtn href="#work">View Our Work</GhostBtn>
          </div>
          <div className="reveal mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-[12px] text-white/45">
            <div className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-[#A855F7]" /> 100% Money-Back Guarantee</div>
            <div className="flex items-center gap-2">
              <span className="flex">{Array.from({length:5}).map((_,i)=><Star key={i} className="h-3 w-3 fill-[#A855F7] text-[#A855F7]"/>)}</span>
              4.9 from 120+ founders
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 reveal">
          <TiltCard>
            <div className="relative">
              <div className="absolute -inset-16 bg-brand-soft blur-3xl opacity-80" aria-hidden />
              <div className="relative animate-float-slow">
                <img
                  src={heroImg}
                  alt="Often Tech analytics dashboard rendered on a floating laptop"
                  width={1600}
                  height={1408}
                  className="w-full rounded-2xl"
                />
              </div>
              <div className="absolute left-2 top-16 hidden sm:block rounded-2xl border border-white/10 bg-black/70 p-3 backdrop-blur-md animate-float-slow" style={{ animationDelay: "1.5s" }}>
                <div className="flex items-center gap-2.5 text-xs">
                  <div className="rounded-full p-1.5" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
                    <MessageCircle className="h-3.5 w-3.5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-white">New lead · Sarah J.</div>
                    <div className="text-white/50">Booked demo — 2s ago</div>
                  </div>
                </div>
              </div>
              <div className="absolute right-2 bottom-14 hidden sm:block rounded-2xl border border-white/10 bg-black/70 p-3 backdrop-blur-md">
                <div className="flex items-center gap-2.5 text-xs">
                  <LineChart className="h-4 w-4 text-[#A855F7]" />
                  <div>
                    <div className="font-medium text-white">Conversions +38%</div>
                    <div className="text-white/50">This week</div>
                  </div>
                </div>
              </div>
            </div>
          </TiltCard>
        </div>

      </div>
    </section>
  );
}

/* ---------- Trust bar ---------- */
function TrustBar() {
  const stats = [
    { end: 150, suffix: "+", label: "Projects Delivered" },
    { end: 49, decimal: true, suffix: "★", label: "Average Rating" },
    { end: 95, suffix: "%", label: "Client Satisfaction" },
    { end: 24, suffix: "/7", label: "AI Automation" },
  ];
  return (
    <section className="relative border-y border-white/[0.06] bg-[#0a0a0a] py-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="reveal mx-auto max-w-lg text-center text-xs uppercase tracking-[0.3em] text-white/35">
          Trusted by businesses looking to scale faster
        </div>
        <div className="mt-10 grid grid-cols-2 divide-y divide-white/[0.06] md:grid-cols-4 md:divide-x md:divide-y-0">
          {stats.map((s, i) => <TrustStat key={i} {...s} />)}
        </div>
      </div>
    </section>
  );
}

function TrustStat({ end, suffix, decimal, label }: { end: number; suffix: string; decimal?: boolean; label: string }) {
  const { val, ref } = useCounter(end);
  const display = decimal ? (val / 10).toFixed(1) : val.toString();
  return (
    <div className="reveal px-6 py-6 text-center">
      <div className="font-display text-4xl font-medium tracking-tight md:text-5xl">
        <span ref={ref} className="text-white">{display}</span>
        <span className="text-[#A855F7]">{suffix}</span>
      </div>
      <div className="mt-2 text-xs uppercase tracking-widest text-white/45">{label}</div>
    </div>
  );
}

/* ---------- Industries marquee ---------- */
function IndustriesMarquee() {
  const items = [
    "Roofing", "Home Services", "Construction", "Cleaning", "Real Estate",
    "Med Spas", "Dentists", "Coaches", "Law Firms", "Fitness Studios",
    "E-commerce", "SaaS", "Auto Detailing", "Solar", "HVAC",
  ];
  const row = [...items, ...items];
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] bg-[#0a0a0a] py-10">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-[#0a0a0a] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-[#0a0a0a] to-transparent" />
      <div className="flex w-max animate-marquee gap-3">
        {row.map((t, i) => (
          <div key={i} className="flex items-center gap-3 whitespace-nowrap rounded-full border border-white/[0.08] bg-white/[0.02] px-5 py-2.5 text-sm text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
            {t}
          </div>
        ))}
      </div>
    </section>
  );
}



/* ---------- Services ---------- */
const WEBSITE_FEATURES = [
  "Business Websites", "Landing Pages", "Custom Design", "Responsive Design",
  "SEO Optimized", "Booking Systems", "Fast Performance", "Premium UI/UX",
  "Conversion Focused", "Maintenance & Support",
];

const SERVICES = [
  { icon: Bot, title: "AI Appointment Setting",
    items: ["AI responds instantly", "Qualifies leads", "Books appointments automatically", "Works 24/7", "CRM Integration"] },
  { icon: MessageCircle, title: "WhatsApp Automation",
    items: ["Instant replies", "Lead qualification", "Appointment booking", "Broadcast campaigns", "CRM integration"] },
  { icon: Target, title: "Lead Generation",
    items: ["Facebook", "Google", "LinkedIn", "Cold outreach", "Organic systems"] },
  { icon: Megaphone, title: "Meta Ads",
    items: ["Campaign setup", "Creative strategy", "Retargeting", "Scaling", "Conversion optimization"] },
  { icon: Mail, title: "Email Marketing & Automation",
    items: ["Automated follow-ups", "Lead nurturing", "Sales sequences", "Customer retention", "Newsletter automation"] },
  { icon: Zap, title: "AI Sales Funnel Optimization",
    items: ["Conversion optimization", "Lead scoring", "AI analysis", "Sales automation", "Journey optimization"] },
];

function Services() {
  return (
    <section id="services" className="relative py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <SectionNumber n="01" label="Services" />
            <h2 className="mt-5 font-display text-4xl font-medium tracking-tight text-white md:text-6xl">
              Everything you need to<br /><span className="italic font-normal text-white/60">win online.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] text-white/55">
            One partner for the website, the automations and the ads that turn traffic into revenue.
          </p>
        </div>

        {/* Flagship */}
        <div className="reveal mt-16 relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-8 md:p-14">
          <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full opacity-25 blur-[120px]" style={{ background: "radial-gradient(circle, #7C3AED, transparent 70%)" }} />
          <div className="relative grid gap-12 lg:grid-cols-2 lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#A855F7]/30 bg-[#A855F7]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#c9b0ff]">
                <Sparkles className="h-3 w-3" /> Flagship
              </div>
              <h3 className="mt-6 font-display text-4xl font-medium leading-[1.05] tracking-tight text-white md:text-6xl">
                Website<br />Development.
              </h3>
              <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-white/60">
                Premium, conversion-focused websites engineered to look world-class and
                sell relentlessly — built to load fast, rank on Google and turn every
                visitor into a qualified lead.
              </p>
              <div className="mt-8">
                <PrimaryBtn href="#contact">Get My Website <ArrowRight className="h-4 w-4" /></PrimaryBtn>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-3.5 text-[14px]">
              {WEBSITE_FEATURES.map((f) => (
                <div key={f} className="flex items-center gap-2.5 border-b border-white/[0.06] pb-3 text-white/80">
                  <span className="h-1 w-1 rounded-full bg-[#A855F7]" /> {f}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Other services */}
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, items }, i) => (
            <div key={title}
              className="reveal group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.04]">
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "radial-gradient(500px circle at 50% 0%, rgba(168,85,247,0.10), transparent 60%)" }} />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
                    <Icon className="h-4.5 w-4.5 text-[#c9b0ff]" />
                  </div>
                  <span className="font-mono text-[11px] text-white/30">0{i + 2}</span>
                </div>
                <h3 className="mt-6 font-display text-[22px] font-medium tracking-tight text-white">{title}</h3>
                <ul className="mt-5 space-y-2.5 text-sm text-white/60">
                  {items.map((it) => (
                    <li key={it} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A855F7]" /> {it}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Why choose ---------- */
const REASONS = [
  { t: "Premium Designs", d: "Bespoke design that positions you as the category leader." },
  { t: "Built For Conversions", d: "Every pixel earns its place. Every section moves the visitor forward." },
  { t: "AI Powered Systems", d: "Automations that qualify leads and book meetings while you sleep." },
  { t: "Mobile Optimized", d: "Flawless on any device. Fast, accessible and delightful." },
  { t: "Fast Delivery", d: "From kickoff to launch in weeks — not months." },
  { t: "SEO Ready", d: "Technical SEO, semantic HTML and Core Web Vitals baked in." },
  { t: "Ongoing Support", d: "We stay on your team long after launch." },
  { t: "Transparent Process", d: "Clear scope, clear timelines, no surprises." },
];

function WhyUs() {
  return (
    <section className="relative border-t border-white/[0.06] py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="reveal max-w-3xl">
          <SectionNumber n="02" label="Why Often Tech" />
          <h2 className="mt-5 font-display text-4xl font-medium tracking-tight text-white md:text-6xl">
            The unfair advantage smart founders <span className="italic font-normal text-white/60">choose.</span>
          </h2>
        </div>
        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map(({ t, d }, i) => (
            <div key={t} className="reveal">
              <div className="font-mono text-[11px] text-[#A855F7]">/ 0{i + 1}</div>
              <h3 className="mt-3 font-display text-lg font-medium text-white">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Process ---------- */
const STEPS = [
  { t: "Discovery Call", d: "We learn your business, goals and target customers." },
  { t: "Strategy", d: "A tailored blueprint for design, offer and automation." },
  { t: "Design", d: "Premium, conversion-driven UI in your brand voice." },
  { t: "Development", d: "Blazing-fast build with SEO, analytics and integrations." },
  { t: "Testing", d: "QA on every device and edge case." },
  { t: "Launch", d: "Go live with confidence and momentum." },
  { t: "Growth & Support", d: "Ongoing optimization to compound results." },
];

function Process() {
  return (
    <section id="process" className="relative border-t border-white/[0.06] py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="reveal max-w-3xl">
          <SectionNumber n="03" label="Process" />
          <h2 className="mt-5 font-display text-4xl font-medium tracking-tight text-white md:text-6xl">
            A proven path from idea to <span className="italic font-normal text-white/60">impact.</span>
          </h2>
        </div>
        <div className="mt-16 divide-y divide-white/[0.06]">
          {STEPS.map((s, i) => (
            <div key={s.t} className="reveal group grid grid-cols-12 items-center gap-4 py-7 transition-colors hover:bg-white/[0.02]">
              <div className="col-span-2 md:col-span-1 font-mono text-sm text-[#A855F7]">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="col-span-10 md:col-span-4">
                <h3 className="font-display text-2xl font-medium tracking-tight text-white md:text-3xl">{s.t}</h3>
              </div>
              <div className="col-span-10 col-start-3 md:col-span-6 md:col-start-6 text-[15px] text-white/55">
                {s.d}
              </div>
              <div className="col-span-2 md:col-span-1 flex justify-end">
                <ArrowUpRight className="h-5 w-5 text-white/25 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#A855F7]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Case study mockups (hand-crafted, no AI images) ---------- */
function MockupRoofing() {
  return (
    <div className="relative h-full w-full bg-gradient-to-br from-[#0d0d10] to-[#111114] p-5">
      <div className="flex items-center justify-between text-[9px] text-white/50">
        <div className="flex items-center gap-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-red-500/70" />
          <div className="h-1.5 w-1.5 rounded-full bg-yellow-500/70" />
          <div className="h-1.5 w-1.5 rounded-full bg-green-500/70" />
        </div>
        <div className="font-mono">redmondroofing.com</div>
      </div>
      <div className="mt-6 flex items-start justify-between">
        <div className="font-display text-[10px] font-semibold tracking-widest text-white">REDMOND ROOFING</div>
        <div className="flex gap-3 text-[8px] text-white/40">
          <span>Services</span><span>Work</span><span>Contact</span>
        </div>
      </div>
      <div className="mt-8 max-w-[75%]">
        <div className="text-[9px] uppercase tracking-widest text-[#A855F7]">Trusted since 1998</div>
        <div className="mt-2 font-display text-[22px] font-semibold leading-[1.05] tracking-tight text-white">
          Roofs built to last a <span className="italic text-white/70">lifetime.</span>
        </div>
        <div className="mt-3 text-[9px] leading-relaxed text-white/50">
          Award-winning roofing craftsmen serving the Pacific Northwest. Free
          on-site inspection within 24 hours.
        </div>
        <div className="mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[9px] font-semibold text-white"
          style={{ background: "linear-gradient(135deg,#7C3AED,#A855F7)" }}>
          Get Free Quote →
        </div>
      </div>
      <div className="absolute bottom-4 right-4 rounded-lg border border-white/10 bg-white/5 p-2 text-[8px] text-white/70 backdrop-blur">
        <div className="font-semibold text-white">312% more leads</div>
        <div className="text-[#c9b0ff]">vs previous 90 days</div>
      </div>
    </div>
  );
}

function MockupAIDashboard() {
  return (
    <div className="relative h-full w-full bg-[#0a0a0c] p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 rounded-md" style={{ background: "linear-gradient(135deg,#7C3AED,#A855F7)" }} />
          <div className="text-[10px] font-semibold text-white">PrimeHome AI</div>
        </div>
        <div className="rounded-full border border-white/10 px-2 py-0.5 text-[8px] text-white/60">Last 30 days</div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          { l: "Bookings", v: "1,284" },
          { l: "Answer rate", v: "98%" },
          { l: "Avg. time", v: "1.2s" },
        ].map((k) => (
          <div key={k.l} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
            <div className="text-[7px] uppercase tracking-wider text-white/40">{k.l}</div>
            <div className="mt-1 font-display text-[13px] font-semibold text-white">{k.v}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
        <div className="mb-2 flex items-center justify-between text-[8px] text-white/50">
          <span>Bookings this month</span>
          <span className="text-[#A855F7]">+42.6%</span>
        </div>
        <svg viewBox="0 0 200 60" className="h-14 w-full">
          <defs>
            <linearGradient id="lg1" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,50 C20,45 30,42 45,38 C60,34 75,30 90,26 C105,22 120,18 140,15 C160,12 180,8 200,5 L200,60 L0,60 Z" fill="url(#lg1)" />
          <path d="M0,50 C20,45 30,42 45,38 C60,34 75,30 90,26 C105,22 120,18 140,15 C160,12 180,8 200,5" stroke="#A855F7" strokeWidth="1.5" fill="none" />
        </svg>
      </div>
      <div className="mt-2 flex items-center gap-2 rounded-lg border border-[#A855F7]/30 bg-[#A855F7]/[0.08] p-2 text-[9px]">
        <div className="flex h-5 w-5 items-center justify-center rounded-full" style={{ background: "linear-gradient(135deg,#7C3AED,#A855F7)" }}>
          <span className="text-[8px] font-bold text-white">AI</span>
        </div>
        <div>
          <div className="font-semibold text-white">Meeting booked · Alex J.</div>
          <div className="text-white/50">Tues 2:30 PM · Roof inspection</div>
        </div>
      </div>
    </div>
  );
}

function MockupWhatsApp() {
  const bubbles = [
    { me: false, t: "Hi! Need a deep clean quote for a 3BR house 🏠" },
    { me: true, t: "Hi Sarah 👋 We can help! When would work best?" },
    { me: false, t: "This Saturday morning if possible" },
    { me: true, t: "Saturday 9 AM booked ✅ Confirmation sent to your email." },
  ];
  return (
    <div className="relative h-full w-full bg-gradient-to-b from-[#0a0a0c] to-[#111114] p-4">
      <div className="mx-auto max-w-[220px] rounded-2xl border border-white/10 bg-black/40 p-3">
        <div className="mb-3 flex items-center gap-2 border-b border-white/[0.06] pb-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366]">
            <MessageCircle className="h-3 w-3 text-white" />
          </div>
          <div>
            <div className="text-[9px] font-semibold text-white">SparkleOps · AI</div>
            <div className="text-[7px] text-[#25D366]">online now</div>
          </div>
        </div>
        <div className="space-y-1.5">
          {bubbles.map((b, i) => (
            <div key={i} className={`flex ${b.me ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] rounded-lg px-2 py-1 text-[8px] leading-snug ${
                  b.me
                    ? "text-white"
                    : "bg-white/[0.06] text-white/85"
                }`}
                style={b.me ? { background: "linear-gradient(135deg,#7C3AED,#A855F7)" } : {}}
              >
                {b.t}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-3 right-3 rounded-lg border border-white/10 bg-white/5 p-2 text-[8px] text-white/70 backdrop-blur">
        <div className="font-semibold text-white">12 hrs / week saved</div>
        <div className="text-[#c9b0ff]">automated replies</div>
      </div>
    </div>
  );
}

function MockupMetaAds() {
  return (
    <div className="relative h-full w-full bg-[#0a0a0c] p-4">
      <div className="flex items-center justify-between">
        <div className="text-[10px] font-semibold text-white">Campaigns · BuildRight</div>
        <div className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[8px] text-emerald-300">
          Active · 4
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
          <div className="text-[7px] uppercase tracking-wider text-white/40">ROAS</div>
          <div className="mt-1 font-display text-[18px] font-semibold text-white">3.4×</div>
          <div className="mt-1 text-[7px] text-emerald-400">+128% vs last 60d</div>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
          <div className="text-[7px] uppercase tracking-wider text-white/40">CPL</div>
          <div className="mt-1 font-display text-[18px] font-semibold text-white">$8.20</div>
          <div className="mt-1 text-[7px] text-emerald-400">−62% vs baseline</div>
        </div>
      </div>
      <div className="mt-3 rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
        <div className="mb-2 flex items-center justify-between text-[8px] text-white/50">
          <span>Spend vs Return</span>
          <span className="text-[#A855F7]">60 days</span>
        </div>
        <div className="flex items-end gap-1 h-14">
          {[30, 45, 38, 55, 60, 72, 68, 82, 88, 95].map((h, i) => (
            <div key={i} className="flex-1 rounded-t"
              style={{
                height: `${h}%`,
                background: `linear-gradient(180deg, #A855F7 0%, #7C3AED ${h}%, rgba(124,58,237,0.15) 100%)`,
              }} />
          ))}
        </div>
      </div>
    </div>
  );
}

const CASES = [
  { Mockup: MockupRoofing, industry: "Roofing · Web Development",
    title: "Redmond Roofing Co.", result: "+312% qualified leads in 90 days",
    tech: ["Web Design", "SEO", "Booking"] },
  { Mockup: MockupAIDashboard, industry: "Home Services · AI Automation",
    title: "PrimeHome AI Suite", result: "AI receptionist booking 40+ jobs / week",
    tech: ["AI Agent", "CRM", "Dashboard"] },
  { Mockup: MockupWhatsApp, industry: "Cleaning · WhatsApp",
    title: "SparkleOps Automation", result: "12 hrs saved weekly · 4× reply speed",
    tech: ["WhatsApp API", "Automation"] },
  { Mockup: MockupMetaAds, industry: "Construction · Paid Ads",
    title: "BuildRight Meta Ads", result: "3.4× ROAS · $8.20 cost per lead",
    tech: ["Meta Ads", "Landing Page", "CRO"] },
];

function Work() {
  return (
    <section id="work" className="relative border-t border-white/[0.06] py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <SectionNumber n="04" label="Selected Work" />
            <h2 className="mt-5 font-display text-4xl font-medium tracking-tight text-white md:text-6xl">
              Case studies with <span className="italic font-normal text-white/60">real numbers.</span>
            </h2>
          </div>
          <a href="#contact" className="group inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white">
            Start your project
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {CASES.map((c, i) => {
            const Mockup = c.Mockup;
            return (
              <article key={c.title}
                className="reveal group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] transition-all duration-500 hover:-translate-y-1 hover:border-white/25">
                <div className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(168,85,247,0.15), transparent 60%)" }} />
                <div className="relative aspect-[16/10] overflow-hidden border-b border-white/[0.06]">
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]">
                    <Mockup />
                  </div>
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                    <span className="rounded-full border border-white/10 bg-black/60 px-2.5 py-1 text-[10px] uppercase tracking-widest text-[#c9b0ff] backdrop-blur">
                      {c.industry}
                    </span>
                    <span className="font-mono text-[10px] text-white/40">0{i + 1} / 04</span>
                  </div>
                </div>
                <div className="relative flex items-center justify-between gap-4 p-6">
                  <div>
                    <h3 className="font-display text-xl font-medium tracking-tight text-white md:text-2xl">
                      {c.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-white/60">{c.result}</p>
                  </div>
                  <div className="hidden shrink-0 flex-wrap items-center gap-1.5 md:flex">
                    {c.tech.map((t) => (
                      <span key={t} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-white/50">{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Results ---------- */
const RESULTS = [
  { end: 180, suffix: "+", label: "Businesses Helped", bar: 62 },
  { end: 220, suffix: "+", label: "Websites Delivered", bar: 75 },
  { end: 47, suffix: "K+", label: "Leads Generated", bar: 88 },
  { end: 12, suffix: "K+", label: "Appointments Automated", bar: 70 },
  { end: 3, suffix: "M+", prefix: "$", label: "Ad Spend Managed", bar: 92 },
];

function Results() {
  return (
    <section id="results" className="relative overflow-hidden border-t border-white/[0.06] py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-aurora opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <SectionNumber n="05" label="Results" />
            <h2 className="mt-5 font-display text-4xl font-medium tracking-tight text-white md:text-6xl">
              Numbers that move <span className="italic font-normal text-white/60">the needle.</span>
            </h2>
          </div>
          <p className="max-w-xs text-[13px] text-white/50">
            Aggregated across every client engagement since 2021 — verified in our internal reporting.
          </p>
        </div>

        <div className="reveal mt-16 overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02]">
          {RESULTS.map((r, i) => (
            <ResultRow key={r.label} {...r} index={i} last={i === RESULTS.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ResultRow({ end, prefix = "", suffix, label, bar, index, last }: any) {
  const { val, ref } = useCounter(end);
  const barRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!barRef.current) return;
    const io = new IntersectionObserver((e) => e[0].isIntersecting && setInView(true), { threshold: 0.3 });
    io.observe(barRef.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={barRef} className={`group relative grid grid-cols-12 items-center gap-4 px-6 py-8 transition-colors hover:bg-white/[0.02] md:px-10 ${last ? "" : "border-b border-white/[0.06]"}`}>
      <div className="col-span-2 md:col-span-1 font-mono text-xs text-[#A855F7]">
        {String(index + 1).padStart(2, "0")}
      </div>
      <div className="col-span-10 md:col-span-3">
        <div className="font-display text-4xl font-medium tracking-tight md:text-5xl">
          <span className="text-white/50">{prefix}</span>
          <span ref={ref} className="text-white">{val}</span>
          <span className="text-[#A855F7]">{suffix}</span>
        </div>
      </div>
      <div className="col-span-8 md:col-span-4 text-sm uppercase tracking-widest text-white/55">
        {label}
      </div>
      <div className="col-span-12 md:col-span-4">
        <div className="relative h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className="absolute inset-y-0 left-0 rounded-full transition-all duration-[1600ms] ease-out"
            style={{
              width: inView ? `${bar}%` : "0%",
              background: "linear-gradient(90deg,#7C3AED,#A855F7)",
              boxShadow: "0 0 20px rgba(168,85,247,0.5)",
            }}
          />
        </div>
      </div>
    </div>
  );
}



/* ---------- Testimonials ---------- */
const TESTIMONIALS = [
  { q: "Often Tech completely transformed our website. The new design looks incredible and has increased our inquiries significantly.",
    n: "David R.", r: "Roofing Company" },
  { q: "The AI appointment system now books customers while we sleep.", n: "Michael T.", r: "Home Services" },
  { q: "Our WhatsApp automation saves hours every single week.", n: "Sarah L.", r: "Cleaning Business" },
  { q: "Their website design alone made our company look ten times more professional.", n: "James P.", r: "Construction Company" },
];

function Testimonials() {
  return (
    <section className="relative border-t border-white/[0.06] py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="reveal max-w-3xl">
          <SectionNumber n="06" label="Testimonials" />
          <h2 className="mt-5 font-display text-4xl font-medium tracking-tight text-white md:text-6xl">
            Loved by founders who <span className="italic font-normal text-white/60">get results.</span>
          </h2>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <figure key={i} className="reveal group relative rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8 transition-colors hover:border-white/20">
              <div className="flex items-center gap-0.5 text-[#A855F7]">
                {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-3.5 w-3.5 fill-current" />)}
              </div>
              <blockquote className="mt-5 font-display text-xl leading-snug tracking-tight text-white/90 md:text-2xl">
                "{t.q}"
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3 text-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 font-semibold text-white">
                  {t.n[0]}
                </div>
                <div>
                  <div className="font-medium text-white">{t.n}</div>
                  <div className="text-white/50">{t.r}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Referral ---------- */
function Referral() {
  return (
    <section className="relative border-t border-white/[0.06] py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="reveal relative overflow-hidden rounded-3xl border border-white/10 p-10 md:p-16"
          style={{ background: "linear-gradient(135deg, rgba(124,58,237,0.18) 0%, rgba(10,10,10,1) 60%)" }}>
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full opacity-40 blur-[120px]" style={{ background: "#7C3AED" }} />
          <div className="relative grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <SectionNumber n="07" label="Referral Program" />
              <h2 className="mt-5 font-display text-4xl font-medium tracking-tight text-white md:text-5xl">
                Refer businesses. Earn <span className="italic font-normal text-[#c9b0ff]">rewards.</span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] text-white/60">
                Refer a client to Often Tech. When they become our client, you receive
                <span className="font-medium text-white"> 10% commission </span> or
                <span className="font-medium text-white"> marketing credit</span>.
              </p>
              <div className="mt-8">
                <PrimaryBtn href="#contact">Become a Referral Partner <ArrowRight className="h-4 w-4" /></PrimaryBtn>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <div className="font-display text-5xl font-medium text-white">10<span className="text-[#A855F7]">%</span></div>
                <div className="mt-3 text-sm text-white/55">Cash Commission</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <div className="font-display text-5xl font-medium text-white">2<span className="text-[#A855F7]">×</span></div>
                <div className="mt-3 text-sm text-white/55">Marketing Credit</div>
              </div>
              <div className="col-span-2 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <div className="font-display text-xl font-medium text-white">No cap on referrals</div>
                <div className="mt-1 text-sm text-white/50">Paid monthly · No hidden clauses</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
const FAQS = [
  { q: "How long does a website take?", a: "Most premium builds ship in 3–5 weeks. Landing pages can go live in as little as 7 days." },
  { q: "Do you provide hosting?", a: "Yes — we handle blazing-fast managed hosting, domains, SSL and ongoing maintenance." },
  { q: "Can you redesign my existing website?", a: "Absolutely. We audit your current site, rebuild with conversion in mind and migrate everything cleanly." },
  { q: "Can AI automate my appointments?", a: "Yes. Our AI setter qualifies leads and books meetings 24/7 across web, WhatsApp, SMS and email." },
  { q: "Do you provide support after launch?", a: "Every project includes support. We also offer ongoing growth retainers for continuous optimization." },
  { q: "Do you manage Meta Ads?", a: "Yes — creative, targeting, retargeting and scaling. We optimize for booked calls, not vanity clicks." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative border-t border-white/[0.06] py-32">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <div className="reveal max-w-2xl">
          <SectionNumber n="08" label="FAQ" />
          <h2 className="mt-5 font-display text-4xl font-medium tracking-tight text-white md:text-6xl">
            Questions, <span className="italic font-normal text-white/60">answered.</span>
          </h2>
        </div>
        <div className="mt-14 divide-y divide-white/[0.06] border-y border-white/[0.06]">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="reveal">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left"
                >
                  <span className="flex items-center gap-4">
                    <span className="font-mono text-xs text-[#A855F7]">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-lg font-medium text-white md:text-xl">{f.q}</span>
                  </span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-white/40 transition-transform duration-300 ${isOpen ? "rotate-180 text-[#A855F7]" : ""}`} />
                </button>
                <div className={`grid transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="pl-10 pr-8 text-[15px] leading-relaxed text-white/60">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Final CTA ---------- */
function FinalCTA() {
  return (
    <section id="contact" className="relative overflow-hidden py-32">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <div className="reveal relative overflow-hidden rounded-3xl border border-white/10 p-12 text-center md:p-24"
          style={{ background: "radial-gradient(ellipse at top, rgba(124,58,237,0.28), rgba(5,5,5,1) 70%)" }}>
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="relative">
            <Eyebrow>Let's build</Eyebrow>
            <h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-tight text-white md:text-7xl">
              Ready to grow <span className="italic font-normal text-gradient">your business?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-white/60">
              Let's build a website and AI system that helps your business generate more
              leads, book more appointments and increase revenue.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <PrimaryBtn href="mailto:oftentechsolutions@gmail.com">
                Book Free Strategy Call <ArrowRight className="h-4 w-4" />
              </PrimaryBtn>
              <GhostBtn href="https://wa.me/14434423129">
                <MessageCircle className="h-4 w-4" /> Chat On WhatsApp
              </GhostBtn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-black pt-24 pb-10">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <OftenLogo className="h-11 w-11 rounded-lg" showWordmark={false} />
              <div>
                <div className="font-display text-lg font-semibold tracking-tight text-white">
                  Often<span className="text-[#A855F7]">Tech</span>
                </div>
                <div className="text-[11px] uppercase tracking-widest text-white/40">Your Digital Growth Partner</div>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-sm text-white/55">
              Premium websites and AI systems that turn visitors into customers. Built
              for founders who are ready to scale.
            </p>
            <div className="mt-8 space-y-2.5 text-sm text-white/70">
              <a href="mailto:oftentechsolutions@gmail.com" className="flex items-center gap-2.5 hover:text-white">
                <Mail className="h-4 w-4 text-[#A855F7]" /> oftentechsolutions@gmail.com
              </a>
              <a href="tel:+14434423129" className="flex items-center gap-2.5 hover:text-white">
                <Phone className="h-4 w-4 text-[#A855F7]" /> +1 (443) 442-3129
              </a>
              <div className="flex items-center gap-2.5 text-white/55">
                <MapPin className="h-4 w-4 text-[#A855F7]" /> Remote · Serving worldwide
              </div>
            </div>
          </div>
          <div className="md:col-span-4">
            <div className="font-mono text-[11px] uppercase tracking-widest text-white/40">Services</div>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              {["Website Development","AI Appointment Setting","WhatsApp Automation","Meta Ads","Lead Generation","Email Marketing","AI Sales Funnel Optimization"].map((s) => (
                <li key={s}><a href="#services" className="hover:text-white">{s}</a></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-widest text-white/40">Company</div>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              {[["Home","#top"],["Services","#services"],["Portfolio","#work"],["Testimonials","#results"],["FAQ","#faq"],["Contact","#contact"],["Privacy Policy","#"],["Terms","#"]].map(([l,h]) => (
                <li key={l}><a href={h} className="hover:text-white">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-white/40 md:flex-row">
          <div>© {new Date().getFullYear()} Often Tech. All rights reserved.</div>
          <div className="font-mono uppercase tracking-widest">Crafted with intent · Engineered to convert</div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Sticky floating ---------- */
function StickyActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <a href="https://wa.me/14434423129"
        aria-label="Chat on WhatsApp"
        className="btn-magnetic group flex h-12 w-12 items-center justify-center rounded-full text-white shadow-glow md:h-auto md:w-auto md:px-4 md:py-3 md:text-sm md:font-semibold md:gap-2"
        style={{ background: "#25D366" }}>
        <MessageCircle className="h-5 w-5 md:h-4 md:w-4" />
        <span className="hidden md:inline">WhatsApp</span>
      </a>
      <a href="#contact"
        className="btn-magnetic group inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white shadow-glow"
        style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
        <Send className="h-4 w-4" />
        <span className="hidden sm:inline">Book Free Call</span>
      </a>
    </div>
  );
}

/* ---------- Page ---------- */
function OftenTechHome() {
  useReveal();
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <MouseGlow />
      <Nav />
      <Hero />
      <TrustBar />
      <IndustriesMarquee />
      <Services />

      <WhyUs />
      <Process />
      <Work />
      <Results />
      <Testimonials />
      <Referral />
      <FAQ />
      <FinalCTA />
      <Footer />
      <StickyActions />
    </main>
  );
}
