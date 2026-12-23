import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode, RefObject } from "react";

import {
  IconRocket,
  Reveal,
  SketchCheck,
  SketchCircle,
  SketchFrame,
  SketchUnderline,
  Sparkle,
} from "#/components/sketch";
import { Accordion, AccordionItem } from "#/components/ui/accordion";
import { cn } from "#/lib/utils";

export const Route = createFileRoute("/")({ component: Home });

// ── Content ──────────────────────────────────────────────────────────────────

const CONTACT_URL = "mailto:nyptechnopreneurs@gmail.com";
const JOIN_URL = "https://nyptech.fillout.com/t/gFof1XTvNrus";

const STATS = [
  { value: "14+", label: "Startups Launched" },
  { value: "20+", label: "Mentors" },
  { value: "$30K+", label: "Funding Support" },
  { value: "2", label: "Flagship Events" },
];

const PERSONAS = [
  {
    tag: "Explorer",
    body: "Here to learn, curious, no idea yet.",
  },
  {
    tag: "Ideator",
    body: "Has an idea and needs help validating, growing, and doing it.",
  },
  {
    tag: "Builder",
    body: "Actively building and looking for collaborators or direction.",
  },
  {
    tag: "Founder",
    body: "Something real is already running, such as Camoji or Keypiece.",
  },
];

const STORIES = [
  {
    startup: "Virage",
    icon: "/assets/startups/virage.png",
    title: "From final-year project to scam defense.",
    story:
      "Inspired by digital-skills work with seniors, the team built realistic AI voice-scam simulations that make cybersecurity training more practical and memorable.",
    outcome: "AI-powered vishing awareness and training.",
  },
  {
    startup: "ProcoLink",
    icon: "/assets/startups/procolink.png",
    title: "Turning AI support into a real business.",
    story:
      "What began as a final-year project became a registered company. Its flagship product, AIRES, gives teams a human-like AI helpdesk for IT operations.",
    outcome: "Registered AI company with a flagship helpdesk product.",
  },
  {
    startup: "AM Digiparts",
    icon: "/assets/startups/amdigiparts.svg",
    title: "Making physical catalogues searchable.",
    story:
      "Built around a motorcycle retailer's daily search problem, the team used OCR and analytics to turn printed catalogues into a fast, searchable parts platform.",
    outcome: "16% productivity gain in its first industry pilot.",
  },
];

const STARTUPS = [
  {
    name: "Virage",
    category: "Cybersecurity",
    blurb:
      "An AI-powered vishing simulation platform that helps organizations and communities recognize scam calls through realistic, localized training.",
    metric: "Build vigilance. Combat vishing.",
    image: "/assets/startups/virage.png",
    url: "https://virage.app/",
  },
  {
    name: "Camoji",
    category: "Event Tech",
    blurb:
      "An event contact-capture platform that uses QR codes and business-card scanning to manage registration, check-in, and follow-up.",
    metric: "From event sign-up to meaningful follow-up.",
    image: "/assets/startups/camoji.svg",
    url: "https://camoji.io/",
  },
  {
    name: "AM Digiparts",
    category: "Industry AI",
    blurb:
      "An OCR and analytics platform that converts printed motorcycle-parts catalogues into searchable data, helping repair teams find parts in seconds.",
    metric: "16% productivity gain in its first industry pilot.",
    image: "/assets/startups/amdigiparts.svg",
    url: "https://www.amdigiparts.com/",
  },
  {
    name: "ProcoLink",
    category: "Applied AI",
    blurb:
      "A suite of AI tools for customer support and sales. Its AIRES helpdesk supports IT operations and system administration with human-like assistance.",
    metric: "A registered company built from an NYP final-year project.",
    image: "/assets/startups/procolink.png",
    url: "https://proco.link/",
  },
  {
    name: "And More",
    category: "Student Ventures",
    blurb:
      "Beyond the featured portfolio, NYP students are building ventures across AI, event technology, productivity, digital trade, and community impact.",
    metric: "A growing network of builders, prototypes, and founders.",
    isMilestone: true,
  },
];

const STARTUP_LOGOS = [
  { name: "AirQueue", src: "/assets/startups/airqueue.svg", url: "https://airqueue.app/" },
  { name: "AkitaVault", src: "/assets/startups/akitavault.svg", url: "https://akitavault.com/" },
  { name: "AM Digiparts", src: "/assets/startups/amdigiparts.svg", url: "https://www.amdigiparts.com/" },
  { name: "ArchAIve", src: "/assets/startups/archaive.svg", url: "https://archaiveapp.com/" },
  { name: "Bihance", src: "/assets/startups/bihance.png", url: "https://bihance.app/" },
  { name: "Camoji", src: "/assets/startups/camoji.svg", url: "https://camoji.io/" },
  { name: "Initiate", src: "/assets/startups/initiate.svg", url: "https://initiate.global/" },
  { name: "Keypiece AI", src: "/assets/startups/keypiece.svg", url: "https://www.keypiece.ai/" },
  { name: "NetVet", src: "/assets/startups/netvet.svg", url: "https://netvet.io/" },
  { name: "OneLLM", src: "/assets/startups/onellm.png", url: "https://onellm.dev/" },
  { name: "ProcoLink", src: "/assets/startups/procolink.png", url: "https://proco.link/" },
  { name: "Virage", src: "/assets/startups/virage.png", url: "https://virage.app/" },
  { name: "Proton", src: "/assets/startups/proton.svg", url: "https://proton.me/" },
  { name: "SparkJob", src: "/assets/startups/sparkjob.svg", url: "https://sparkjob.app/" },
  { name: "Tyllage", src: "/assets/startups/tyllage.svg", url: "https://tyllage.com/" },
];

const FAQS = [
  {
    q: "Who can apply?",
    a: "NYP Technopreneurship is a student community at Nanyang Polytechnic. Its activities are for students exploring entrepreneurship, from first ideas to early ventures.",
  },
  {
    q: "Do I need a fully formed idea?",
    a: "No. The club's workshops and community activities are designed to help students explore problems, test ideas, and learn by building.",
  },
  {
    q: "Does it cost anything? Do you take equity?",
    a: "The public club information does not state current participation fees or equity terms. Contact the club directly for the latest details.",
  },
  {
    q: "What do I actually walk away with?",
    a: "You can take part in workshops, meet other builders, and learn about grants and funding opportunities. Specific support varies by activity.",
  },
  {
    q: "Can I apply with just an idea and no team?",
    a: "Reach out with your idea. The club can share the current ways to get involved and connect you with its builder community.",
  },
];

const NAV_LINKS = [
  { label: "Program", href: "#program" },
  { label: "Startups", href: "#startups" },
  { label: "FAQ", href: "#faq" },
];

const SOCIALS = [
  { name: "Instagram", icon: "/assets/icons/instagram.svg", href: "https://www.instagram.com/nyptech/" },
  { name: "LinkedIn", icon: "/assets/icons/linkedin.svg", href: "https://sg.linkedin.com/company/nyptech" },
  { name: "Discord", icon: "/assets/icons/discord.svg", href: "https://discord.gg/qxcvnAYN69" },
  { name: "Telegram", icon: "/assets/icons/telegram.svg", href: "https://go.nyptech.club/telegram" },
];

// ── Shared primitives ─────────────────────────────────────────────────────────

type CtaVariant = "primary" | "secondary";

const CTA_BASE =
  "group inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-200 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2";

const CTA_VARIANTS: Record<CtaVariant, string> = {
  primary:
    "bg-brand-strong text-brand-foreground shadow-sm hover:brightness-90 hover:shadow-md focus-visible:outline-brand",
  secondary: "border border-border bg-background text-foreground hover:bg-muted focus-visible:outline-brand",
};

function CtaLink({
  href,
  children,
  variant = "primary",
  external = false,
  arrow = false,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: CtaVariant;
  external?: boolean;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={cn(CTA_BASE, CTA_VARIANTS[variant], className)}
    >
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />}
    </a>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-brand-strong uppercase">
      <Sparkle className="size-3.5" />
      {children}
    </span>
  );
}

// The page works without scroll animations, so a failed download only skips them.
async function loadGsap() {
  try {
    const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
    gsap.registerPlugin(ScrollTrigger);
    return { gsap, ScrollTrigger };
  } catch {
    return undefined;
  }
}

function useGsapSectionAnimations(sectionRef: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduced) return;

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    const cleanups: (() => void)[] = [];

    (async () => {
      const loaded = await loadGsap();
      if (cancelled || !loaded) return;
      const { gsap, ScrollTrigger } = loaded;

      ctx = gsap.context(() => {
        const heading = section.querySelector<HTMLElement>("[data-gsap-heading]");
        const items = gsap.utils.toArray<HTMLElement>(section.querySelectorAll("[data-gsap-item]"));
        const floats = gsap.utils.toArray<HTMLElement>(section.querySelectorAll("[data-gsap-float]"));
        const tiltCards = gsap.utils.toArray<HTMLElement>(section.querySelectorAll("[data-gsap-tilt]"));

        if (heading) {
          gsap.fromTo(
            heading,
            { opacity: 0, y: 34, clipPath: "inset(0 0 100% 0)" },
            {
              opacity: 1,
              y: 0,
              clipPath: "inset(0 0 0% 0)",
              // The finished clip would still cut off the sketches drawn around the heading.
              clearProps: "clipPath",
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: heading, start: "top 82%", once: true },
            },
          );
        }

        if (items.length) {
          gsap.fromTo(
            items,
            { opacity: 0, y: 42, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.85,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: { trigger: section, start: "top 72%", once: true },
            },
          );
        }

        floats.forEach((el, i) => {
          gsap.to(el, {
            y: i % 2 === 0 ? -28 : 24,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });

        tiltCards.forEach((card) => {
          const onMove = (event: PointerEvent) => {
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            gsap.to(card, {
              rotateX: y * -4,
              rotateY: x * 5,
              y: -6,
              duration: 0.35,
              ease: "power2.out",
              transformPerspective: 900,
            });
          };
          const onLeave = () => {
            gsap.to(card, { rotateX: 0, rotateY: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.55)" });
          };

          card.addEventListener("pointermove", onMove);
          card.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            card.removeEventListener("pointermove", onMove);
            card.removeEventListener("pointerleave", onLeave);
          });
        });
      }, section);

      ScrollTrigger.refresh();
    })();

    return () => {
      cancelled = true;
      cleanups.forEach((cleanup) => cleanup());
      ctx?.revert();
    };
  }, [reduced, sectionRef]);
}

function SectionShell({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  useGsapSectionAnimations(sectionRef);

  return (
    <section ref={sectionRef} id={id} className={cn("px-6 py-24 md:py-32 lg:px-10", className)}>
      <div className="mx-auto max-w-[1440px]">{children}</div>
    </section>
  );
}

// ── Navbar ─────────────────────────────────────────────────────────────────────

// A nav link that draws a loose hand-drawn ink circle around itself on hover or
// keyboard focus (and un-draws on leave/blur). Reuses the site's SketchCircle
// ellipse path, stretched to the link via preserveAspectRatio="none".
function NavLink({ href, label }: { href: string; label: string }) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(false);

  return (
    <span className="relative inline-flex">
      <a
        href={href}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        className="relative -m-2.5 p-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
      >
        {label}
      </a>
      <svg
        viewBox="0 0 220 90"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -right-3.5 -bottom-2 -left-3.5 text-brand"
      >
        <motion.path
          d="M128 7c-40-6-92-2-112 18-18 18-6 41 30 51 39 11 110 9 150-9 30-14 26-40-8-54-20-8-46-11-70-11"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={false}
          animate={{ pathLength: active ? 1 : 0, opacity: active ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </span>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled ? "border-border/70 bg-background/80 shadow-sm backdrop-blur-md" : "border-transparent bg-transparent",
      )}
    >
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between px-6 transition-all duration-300",
          scrolled ? "h-14" : "h-16",
        )}
      >
        <a href="#top" className="flex min-h-10 items-center gap-2.5">
          <img src="/icon2.jpeg" alt="" className="size-8 rounded-full" />
          <span className="text-[15px] font-semibold tracking-tight text-foreground">NYP Technopreneurship</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.href} href={link.href} label={link.label} />
          ))}
        </div>

        <CtaLink href={CONTACT_URL} variant="primary" className="px-4 py-2 text-[13px]">
          Get in Touch
        </CtaLink>
      </nav>
    </header>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  const reduced = useReducedMotion();
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: reduced ? { duration: 0 } : { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="top" className="relative overflow-hidden bg-background px-6 pt-32 pb-20 md:pt-40 md:pb-28">
      {/* atmosphere — soft brand glow + faint dot grid on white */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(48% 36% at 50% 18%, var(--brand-soft) 0%, transparent 72%), linear-gradient(180deg, transparent 0%, color-mix(in oklab, var(--muted) 72%, transparent) 78%, var(--background) 100%)",
        }}
      />
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-36 bg-gradient-to-b from-transparent via-background/75 to-background" />
      <div
        className="pointer-events-none absolute inset-0 text-brand opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage: "radial-gradient(70% 60% at 50% 30%, black, transparent)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.h1
          {...rise(0)}
          className="text-[2.6rem] leading-[1.05] font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl"
        >
          Build the company
          <br />
          you keep{" "}
          <span className="relative inline-block whitespace-nowrap text-brand">
            talking about.
            <SketchUnderline className="absolute -bottom-2 left-0 h-3 w-full" />
          </span>
        </motion.h1>

        <motion.p
          {...rise(0.1)}
          className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
        >
          NYP's student incubator for builders turning ideas into ventures through mentorship, resources, funding
          guidance, and a startup community.
        </motion.p>

        <motion.div {...rise(0.2)} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <CtaLink href={JOIN_URL} external variant="primary" arrow>
            Register Your Interest
          </CtaLink>
          <CtaLink href="#startups" variant="secondary">
            See Startups
          </CtaLink>
        </motion.div>

        <motion.p {...rise(0.3)} className="mt-5 text-[13px] text-muted-foreground">
          Student-led &middot; multidisciplinary &middot; built for doers
        </motion.p>
      </div>
    </section>
  );
}

// ── Trust band ─────────────────────────────────────────────────────────────────

function TrustBand() {
  return (
    <section className="border-b border-border bg-gradient-to-b from-background via-background to-muted/25 px-6 py-12">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 md:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="text-center">
            <p className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{s.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ── Program overview ─────────────────────────────────────────────────────────

function GrowthSketch() {
  const reduced = useReducedMotion();
  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-brand-soft/60 p-8">
        <SketchFrame className="pointer-events-none absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)]" />
        <svg viewBox="0 0 340 260" className="relative w-full text-brand" fill="none" aria-hidden="true">
          {/* axes */}
          <path d="M40 20v200h270" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2.5" strokeLinecap="round" />
          {/* rising hand-drawn curve */}
          <motion.path
            d="M44 206c40 6 70-8 104-44 30-32 52-86 96-118"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: reduced ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
          <path
            d="M244 44l-2-22m2 22l20-6"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <IconRocket className="absolute top-12 right-16 size-8 text-brand" />
        <Sparkle className="absolute bottom-16 left-20 size-4 text-brand/50" />
        <div className="absolute bottom-8 left-20 max-w-28 font-serif text-sm leading-none text-muted-foreground xl:bottom-12">
          you are here
        </div>
        <div className="absolute top-24 right-6 max-w-28 text-right font-serif text-sm leading-none font-medium text-brand-strong xl:top-18 xl:right-24">
          Demo Day
        </div>
      </div>
    </div>
  );
}

function ProgramOverview() {
  return (
    <SectionShell id="program">
      <div className="grid items-center gap-14 md:grid-cols-2">
        <Reveal>
          <Eyebrow>The Program</Eyebrow>
          <h2
            data-gsap-heading
            className="mt-5 font-serif text-4xl leading-[1.1] font-medium tracking-tight text-foreground md:text-5xl"
          >
            So, what is it,
            <br />
            <span className="relative inline-block">
              really?
              <SketchCircle className="absolute -inset-x-4 -inset-y-3 h-[calc(100%+1.5rem)] w-[calc(100%+2rem)]" />
            </span>
          </h2>
          <div data-gsap-item className="mt-7 space-y-5 text-[15px] leading-relaxed text-muted-foreground">
            <p>
              NYP Technopreneurship is where students explore the startup world by building, testing, and sharing ideas
              with people who are doing the same.
            </p>
            <p>
              Workshops, founder conversations, community events, and funding guidance make it easier to move from a
              first problem to a real prototype.
            </p>
            <p className="font-medium text-foreground">
              Most of all, it is a community of students serious about building useful things.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div data-gsap-item data-gsap-float data-gsap-tilt>
            <GrowthSketch />
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}

// ── Who should apply ─────────────────────────────────────────────────────────

function WhoShouldApply() {
  const dont = ["a finished product", "a technical co-founder", "prior experience", "a perfect idea"];
  const need = ["an idea you can't shake", "a problem you care about", "the will to build", "to be an NYP student"];

  return (
    <SectionShell id="who">
      <Reveal className="max-w-2xl">
        <Eyebrow>Who It's For</Eyebrow>
        <h2
          data-gsap-heading
          className="mt-5 text-4xl leading-tight font-bold tracking-tight text-foreground md:text-5xl"
        >
          You don't have to be a <span className="font-serif italic">“startup person.”</span>
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          You just need an idea you can't stop thinking about — and the will to build it. The rest, we'll figure out
          together.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PERSONAS.map((p, i) => (
          <Reveal key={p.tag} delay={(i % 4) * 0.07}>
            <div data-gsap-item data-gsap-tilt className="h-full rounded-2xl border border-border bg-background p-6">
              <span className="font-serif text-lg font-medium text-brand-strong">{p.tag}</span>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          <div data-gsap-item className="bg-background p-8">
            <p className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">You Don't Need</p>
            <ul className="mt-5 space-y-3.5">
              {dont.map((item) => (
                <li key={item} className="flex items-center gap-3 text-[15px] text-muted-foreground">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-muted">
                    <X className="size-3 text-muted-foreground" />
                  </span>
                  <span className="line-through decoration-muted-foreground/40">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div data-gsap-item className="bg-background p-8">
            <p className="text-sm font-semibold tracking-wide text-brand-strong uppercase">You Just Need</p>
            <ul className="mt-5 space-y-3.5">
              {need.map((item) => (
                <li key={item} className="flex items-center gap-3 text-[15px] font-medium text-foreground">
                  <SketchCheck className="size-5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}

// ── Startup stories ─────────────────────────────────────────────────────────

function SuccessStories() {
  return (
    <SectionShell id="stories">
      <Reveal className="max-w-2xl">
        <Eyebrow>Startup Stories</Eyebrow>
        <h2
          data-gsap-heading
          className="mt-5 font-serif text-4xl leading-[1.1] font-medium tracking-tight text-foreground md:text-5xl"
        >
          From student problems to ventures with real-world impact.
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {STORIES.map((s, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <article
              data-gsap-item
              data-gsap-tilt
              className="relative flex h-full flex-col rounded-2xl border border-border bg-background p-7"
            >
              <p className="text-xs font-semibold tracking-[0.16em] text-brand-strong uppercase">Startup Story</p>
              <h3 className="mt-4 font-serif text-2xl leading-tight font-medium text-foreground">{s.title}</h3>
              <p className="mt-4 flex-1 text-[15px] leading-relaxed text-muted-foreground">{s.story}</p>
              <div className="mt-6 border-t border-border pt-5">
                <div className="flex items-center gap-3">
                  <div className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl border border-border bg-background">
                    <img loading="lazy" src={s.icon} alt={`${s.startup} logo`} className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{s.startup}</p>
                    <p className="text-xs text-muted-foreground">{s.outcome}</p>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

// ── Startups showcase ────────────────────────────────────────────────────────

function StartupLogoGrid({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex aspect-square w-full items-center justify-center rounded-[2rem] border border-border/70 p-6 shadow-[0_24px_70px_rgba(15,23,42,0.10)]",
        className,
      )}
    >
      <div className="grid w-full max-w-2xl grid-cols-2 justify-items-center gap-x-6 gap-y-7 sm:grid-cols-4 sm:gap-x-8">
        {STARTUP_LOGOS.map((logo) => (
          <a
            key={logo.name}
            href={logo.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Visit ${logo.name}`}
            className="flex size-16 items-center justify-center overflow-hidden rounded-xl transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <img loading="lazy" src={logo.src} alt={logo.name} className="h-full w-full object-cover" />
          </a>
        ))}
      </div>
    </div>
  );
}

function PinnedStartups() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const triggerRef = useRef<{ start: number; end: number } | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (!section || !pin) return;

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    (async () => {
      const loaded = await loadGsap();
      if (cancelled || !loaded) return;
      const { gsap, ScrollTrigger } = loaded;

      const maxIdx = STARTUPS.length - 1;
      const FALLOFF = 1.8; // how many neighbours away the emphasis reaches

      // Continuously style each name by its distance from the fractional
      // active position: t = 1 at the active name, 0 far away.
      const applyEmphasis = (frac: number) => {
        itemRefs.current.forEach((el, i) => {
          if (!el) return;
          const d = Math.min(Math.abs(i - frac), FALLOFF);
          const t = 1 - d / FALLOFF;
          gsap.set(el, {
            y: -4 * t,
            scale: 0.92 + 0.12 * t, // 0.92 -> 1.04, restrained and polished
            opacity: 0.7 + 0.3 * t, // 0.7 -> 1, the faintest that stays readable
          });
        });
      };

      ctx = gsap.context(() => {
        const st = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: () => "+=" + window.innerHeight * maxIdx * 0.9,
          pin: pin,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self: { progress: number }) => {
            const frac = self.progress * maxIdx;
            applyEmphasis(frac);
            const idx = Math.round(frac);
            setActive((prev) => (prev === idx ? prev : idx));
          },
        });
        triggerRef.current = st;
        applyEmphasis(0);
      }, section);
      ScrollTrigger.refresh();
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  const jumpTo = (i: number) => {
    const t = triggerRef.current;
    if (!t) {
      setActive(i);
      return;
    }
    const top = t.start + (t.end - t.start) * (i / (STARTUPS.length - 1));
    window.scrollTo({ top, behavior: "smooth" });
  };

  const current = STARTUPS[active];

  return (
    <div ref={sectionRef} className="relative">
      <div ref={pinRef} className="flex min-h-screen flex-col justify-center px-6 py-16 md:py-20 lg:px-10">
        <div className="mx-auto grid w-full max-w-[1440px] items-center gap-8 md:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          {/* Left — vertical startup list */}
          <div>
            <ul className="flex flex-col gap-9 md:gap-11 lg:gap-12">
              {STARTUPS.map((s, i) => (
                <li key={s.name} className={cn(s.isMilestone && "pt-8 md:pt-12")}>
                  <button
                    type="button"
                    ref={(el) => {
                      itemRefs.current[i] = el;
                    }}
                    onClick={() => jumpTo(i)}
                    aria-current={i === active ? "true" : undefined}
                    style={{ transformOrigin: "left center" }}
                    className={`block cursor-pointer font-sans text-4xl leading-none tracking-[-0.045em] transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand md:text-5xl lg:text-[3.6rem] ${
                      i === active ? "font-semibold text-foreground" : "font-medium text-muted-foreground"
                    }`}
                  >
                    <motion.span
                      key={i === active ? `${s.name}-active` : `${s.name}-inactive`}
                      initial={i === active ? { color: "var(--foreground)" } : false}
                      animate={i === active ? { color: "var(--brand)" } : undefined}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="relative inline-block pb-3"
                    >
                      {s.name}
                      {i === active && (
                        <motion.span
                          aria-hidden="true"
                          initial={{ scaleX: 0, opacity: 0 }}
                          animate={{ scaleX: 1, opacity: 1 }}
                          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute right-0 -bottom-1 left-0 h-3 origin-left text-brand"
                        >
                          <SketchUnderline className="h-full w-full" />
                        </motion.span>
                      )}
                    </motion.span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <motion.article
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-border bg-background p-8 shadow-[0_24px_70px_rgba(15,23,42,0.08)]"
            >
              {current.isMilestone ? (
                <>
                  <span className="text-xs font-semibold tracking-[0.16em] text-brand-strong uppercase">
                    {current.category}
                  </span>
                  <h3 className="mt-3 font-serif text-4xl font-medium text-foreground">{current.name}</h3>
                  <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{current.blurb}</p>
                  <p className="mt-5 text-sm font-semibold text-brand-strong">{current.metric}</p>
                  <StartupLogoGrid className="mt-7 aspect-auto min-h-72" />
                </>
              ) : (
                <>
                  <div className="flex size-24 items-center justify-center overflow-hidden rounded-2xl border border-border bg-background">
                    <img
                      loading="lazy"
                      src={current.image}
                      alt={`${current.name} logo`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="mt-6 block text-xs font-semibold tracking-[0.16em] text-brand-strong uppercase">
                    {current.category}
                  </span>
                  <h3 className="mt-3 font-serif text-4xl font-medium text-foreground">{current.name}</h3>
                  <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{current.blurb}</p>
                  <p className="mt-5 text-sm font-semibold text-brand-strong">{current.metric}</p>
                </>
              )}
              {"url" in current && current.url && (
                <CtaLink href={current.url} external variant="secondary" arrow className="mt-6">
                  Visit Startup
                </CtaLink>
              )}
            </motion.article>
          </div>
        </div>
      </div>
    </div>
  );
}

function StackedStartups() {
  return (
    <div className="mx-auto grid max-w-5xl gap-4 px-6">
      {STARTUPS.map((s) => (
        <Reveal key={s.name}>
          {s.isMilestone ? (
            <article className="rounded-2xl border border-border bg-background p-6 md:p-8">
              <span className="inline-flex rounded-full border border-brand/15 bg-brand-soft px-3 py-1 text-xs font-semibold tracking-wide text-brand-strong uppercase">
                {s.category}
              </span>
              <h3 className="mt-4 font-serif text-3xl leading-tight font-medium text-foreground">{s.name}</h3>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{s.blurb}</p>
              <p className="mt-4 text-sm font-semibold text-brand-strong">{s.metric}</p>
              <StartupLogoGrid className="mt-7 aspect-auto min-h-72" />
            </article>
          ) : (
            <article className="flex flex-col gap-5 rounded-2xl border border-border bg-background p-6 sm:flex-row sm:items-start md:px-8 md:py-7">
              <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-background">
                <img loading="lazy" src={s.image} alt={`${s.name} logo`} className="h-full w-full object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-xs font-semibold tracking-[0.16em] text-brand-strong uppercase">
                  {s.category}
                </span>
                <h3 className="mt-2 font-serif text-3xl leading-tight font-medium text-foreground">{s.name}</h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{s.blurb}</p>
                <p className="mt-4 text-sm font-semibold text-brand-strong">{s.metric}</p>
              </div>
              {"url" in s && s.url && (
                <CtaLink href={s.url} external variant="secondary" arrow className="shrink-0 sm:self-center">
                  Visit Startup
                </CtaLink>
              )}
            </article>
          )}
        </Reveal>
      ))}
    </div>
  );
}

function StartupsShowcase() {
  const reduced = useReducedMotion();
  const [enhanced, setEnhanced] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const update = () => setEnhanced(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, [reduced]);

  return (
    <section id="startups" className="bg-muted/30 py-24 md:py-28">
      <h2 className="sr-only">Community Startups</h2>
      {enhanced ? <PinnedStartups /> : <StackedStartups />}
    </section>
  );
}

// ── FAQ ────────────────────────────────────────────────────────────────────────

function Faq() {
  return (
    <SectionShell id="faq">
      <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <Eyebrow>Questions</Eyebrow>
          <h2
            data-gsap-heading
            className="mt-5 text-4xl leading-tight font-bold tracking-tight text-foreground md:text-5xl"
          >
            Good questions.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
            Still unsure about something? Reach out. We would rather you ask than leave an idea unexplored.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div data-gsap-item>
            <Accordion>
              {FAQS.map((f, i) => (
                <AccordionItem key={i} value={`faq-${i}`} question={f.q}>
                  {f.a}
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}

// ── Final CTA ─────────────────────────────────────────────────────────────────

function FinalCta() {
  const sectionRef = useRef<HTMLElement>(null);
  useGsapSectionAnimations(sectionRef);

  return (
    <section ref={sectionRef} id="apply" className="px-6 py-20">
      <div
        data-gsap-item
        data-gsap-tilt
        className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-brand/15 bg-brand-soft/50 px-6 py-20 text-center md:py-28"
      >
        <div
          className="pointer-events-none absolute inset-0 text-brand opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
        <Sparkle className="absolute top-12 left-[15%] size-6 text-brand/30" />
        <Sparkle className="absolute right-[18%] bottom-16 size-5 text-brand/25" />

        <Reveal className="relative mx-auto max-w-2xl">
          <h2
            data-gsap-heading
            className="font-serif text-5xl leading-[1.05] font-medium tracking-tight text-foreground md:text-6xl"
          >
            It's never too early
            <br />
            to{" "}
            <span className="relative inline-block whitespace-nowrap text-brand">
              start.
              <SketchUnderline className="absolute -bottom-2 left-0 h-3 w-full" />
            </span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
            The worst thing you can do with an idea is wait. Reach out to learn about upcoming activities and ways to
            get involved.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <CtaLink href={CONTACT_URL} variant="primary" arrow>
              Get in Touch
            </CtaLink>
            <CtaLink href="#faq" variant="secondary">
              Read the FAQ
            </CtaLink>
          </div>
          <p className="mt-5 text-[13px] text-muted-foreground">
            Workshops &middot; community &middot; founder support
          </p>
        </Reveal>
      </div>
    </section>
  );
}

// ── Footer ─────────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="border-t border-border bg-background px-6 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <img src="/icon2.jpeg" alt="" className="size-8 rounded-full" />
              <span className="text-[15px] font-semibold tracking-tight text-foreground">NYP Technopreneurship</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Nanyang Polytechnic's student community for builders turning ideas into ventures.
            </p>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:gap-16">
            <nav aria-label="Footer" className="flex flex-col md:gap-3">
              <p className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">Explore</p>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-foreground md:min-h-0"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">Get Started</p>
              <CtaLink href={CONTACT_URL} variant="primary" arrow className="w-fit px-4 py-2 text-[13px]">
                Get in Touch
              </CtaLink>
              <div className="mt-1 flex items-center gap-2.5">
                {SOCIALS.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    aria-label={s.name}
                    target="_blank"
                    rel="noreferrer"
                    className="grid size-10 place-items-center rounded-full border border-border transition-colors hover:border-brand/40 hover:bg-brand-soft"
                  >
                    <img loading="lazy" src={s.icon} alt="" className="size-4 opacity-50" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 NYP Technopreneurship. All rights reserved.</p>
          <p>Built by students, for students.</p>
        </div>
      </div>
    </footer>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <TrustBand />
        <StartupsShowcase />
        <ProgramOverview />
        <WhoShouldApply />
        <FinalCta />
        <SuccessStories />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
