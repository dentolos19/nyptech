import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { motion, type MotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { Brand } from "#/components/brand";
import { IconRocket, Reveal, SketchCheck, SketchCircle, SketchClimb, SketchUnderline } from "#/components/sketch";
import { Accordion, AccordionItem } from "#/components/ui/accordion";
import { Popover, PopoverContent, PopoverTrigger } from "#/components/ui/popover";
import { cn } from "#/lib/utils";

export const Route = createFileRoute("/")({ component: Home });

// ── Content ──────────────────────────────────────────────────────────────────

const CONTACT_EMAIL = "nyptechnopreneurs@gmail.com";
const CONTACT_URL = `mailto:${CONTACT_EMAIL}`;
const JOIN_URL = "https://nyptech.fillout.com/t/gFof1XTvNrus";

const STATS = [
  { value: "14+", label: "Startups Launched" },
  { value: "20+", label: "Mentors" },
  { value: "$30K+", label: "Funding Support" },
  { value: "2", label: "Flagship Events" },
];

const OFFERINGS = [
  { name: "Workshops", body: "Explore problems, test ideas, and learn by building." },
  { name: "Founder conversations", body: "Talk with founders about building a startup." },
  { name: "Community events", body: "Meet other student builders and share your ideas." },
  { name: "Funding guidance", body: "Learn about grants and funding opportunities." },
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

const STORIES: { startup: string; icon: string; bleed?: boolean; title: string; story: string; outcome: string }[] = [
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
    bleed: true,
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

const STARTUPS: {
  name: string;
  category: string;
  blurb: string;
  metric: string;
  image?: string;
  bleed?: boolean;
  isMilestone?: boolean;
  url?: string;
}[] = [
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
    bleed: true,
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

// `cover` fills the tile and crops the wide empty margins some logos have; `bleed` removes padding for dark full-bleed marks.
const STARTUP_LOGOS: { name: string; src: string; url: string; cover?: boolean; bleed?: boolean }[] = [
  { name: "AirQueue", src: "/assets/startups/airqueue.svg", url: "https://airqueue.app/" },
  { name: "AkitaVault", src: "/assets/startups/akitavault.svg", url: "https://akitavault.com/", cover: true },
  { name: "AM Digiparts", src: "/assets/startups/amdigiparts.svg", url: "https://www.amdigiparts.com/" },
  { name: "ArchAIve", src: "/assets/startups/archaive.svg", url: "https://archaiveapp.com/" },
  { name: "Bihance", src: "/assets/startups/bihance.png", url: "https://bihance.app/", bleed: true },
  { name: "Camoji", src: "/assets/startups/camoji.svg", url: "https://camoji.io/" },
  { name: "Initiate", src: "/assets/startups/initiate.svg", url: "https://initiate.global/" },
  { name: "Keypiece AI", src: "/assets/startups/keypiece.svg", url: "https://www.keypiece.ai/" },
  { name: "NetVet", src: "/assets/startups/netvet.svg", url: "https://netvet.io/", cover: true },
  { name: "OneLLM", src: "/assets/startups/onellm.png", url: "https://onellm.dev/" },
  { name: "ProcoLink", src: "/assets/startups/procolink.png", url: "https://proco.link/", bleed: true },
  { name: "Virage", src: "/assets/startups/virage.png", url: "https://virage.app/" },
  { name: "Proton", src: "/assets/startups/proton.svg", url: "https://proton.me/" },
  { name: "SparkJob", src: "/assets/startups/sparkjob.svg", url: "https://sparkjob.app/" },
  { name: "Tyllage", src: "/assets/startups/tyllage.svg", url: "https://tyllage.com/" },
];

const FAQS: { q: string; a: string; contact?: string }[] = [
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
    a: "Fees and equity terms are not published here.",
    contact: "Email the club for the latest details",
  },
  {
    q: "What do I actually walk away with?",
    a: "You can take part in workshops, meet other builders, and learn about grants and funding opportunities. Specific support varies by activity.",
  },
  {
    q: "Can I apply with just an idea and no team?",
    a: "The club can share the current ways to get involved and connect you with its builder community.",
    contact: "Email the club with your idea",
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

type CtaVariant = "primary" | "secondary" | "inverse" | "inverse-outline";

const CTA_BASE =
  "group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-200 active:translate-y-px";

const CTA_VARIANTS: Record<CtaVariant, string> = {
  primary: "bg-brand-strong text-brand-foreground shadow-sm hover:brightness-90 hover:shadow-md",
  secondary: "border border-border bg-background text-foreground hover:border-brand/40 hover:bg-muted",
  inverse: "bg-background text-brand-strong hover:bg-brand-soft",
  "inverse-outline": "border border-brand-foreground/60 text-brand-foreground hover:bg-brand-foreground/10",
};

const TEXT_LINK = "rounded-sm font-medium text-brand-strong underline underline-offset-4 hover:text-foreground";

function CtaLink({
  href,
  children,
  variant = "primary",
  external = false,
  arrow = false,
  className,
  label,
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: CtaVariant;
  external?: boolean;
  arrow?: boolean;
  className?: string;
  label?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      onClick={onClick}
      className={cn(CTA_BASE, CTA_VARIANTS[variant], className)}
    >
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />}
    </a>
  );
}

function SectionHeading({ children, eyebrow }: { children: ReactNode; eyebrow: string }) {
  return (
    <>
      <p className="font-medium text-brand-strong">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-4xl leading-[1.1] font-medium tracking-tight text-balance text-foreground md:text-5xl">
        {children}
      </h2>
    </>
  );
}

function SectionShell({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("px-6 py-16 md:py-24", className)}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

// ── Navbar ─────────────────────────────────────────────────────────────────────

// A nav link that draws a loose hand-drawn underline beneath itself on hover or
// keyboard focus (and un-draws on leave/blur), matching the site's SketchUnderline.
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
        className="relative -m-2.5 p-2.5 text-sm font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:text-foreground"
      >
        {label}
      </a>
      <svg
        viewBox="0 0 200 14"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-0.5 -left-0.5 h-2.5 w-[calc(100%+0.25rem)] text-brand"
      >
        <motion.path
          d="M3 9C36 3 64 11 98 6c30-4 64 6 99 1"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={false}
          animate={{ pathLength: active ? 1 : 0, opacity: active ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </span>
  );
}

// The section links and calls to action, for screens too narrow to show them in the bar.
function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label={open ? "Close Menu" : "Open Menu"}
        className="-mr-2.5 grid size-11 cursor-pointer place-items-center rounded-lg text-foreground transition-colors hover:bg-muted md:hidden"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={12}
        backdrop
        className="w-[calc(100vw-2rem)] max-w-sm gap-4 rounded-2xl border border-border p-4 shadow-xl ring-0 md:hidden"
      >
        <nav aria-label="Menu" className="flex flex-col">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={close}
              className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium transition-colors hover:bg-muted"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex flex-col gap-2 border-t border-border pt-3">
          <CtaLink href={JOIN_URL} external onClick={close}>
            Register Your Interest
          </CtaLink>
          <CtaLink href={CONTACT_URL} variant="secondary" onClick={close}>
            Get in Touch
          </CtaLink>
        </div>
      </PopoverContent>
    </Popover>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  // On phones, a register button takes the place of the club's name once the hero's own button is out of view.
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      setPastHero(window.scrollY > 440);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b bg-background px-6 transition-all duration-300",
        scrolled ? "border-border" : "border-transparent",
      )}
    >
      <nav
        aria-label="Main"
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between transition-all duration-300",
          scrolled ? "h-14" : "h-16",
        )}
      >
        <a href="#top" className="flex min-h-11 items-center">
          <Brand compact={pastHero} />
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.href} href={link.href} label={link.label} />
          ))}
        </div>

        <CtaLink href={JOIN_URL} external className="hidden min-h-10 px-4 py-2 text-[13px] md:inline-flex">
          Register Your Interest
        </CtaLink>
        <div className="flex items-center gap-3 md:hidden">
          {pastHero && (
            <CtaLink
              href={JOIN_URL}
              external
              label="Register Your Interest"
              className="animate-in px-4 py-2 text-[13px] duration-200 fade-in"
            >
              Register
            </CtaLink>
          )}
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────

// The hero enters with CSS instead of Motion, so it shows before the scripts load.
const RISE = "animate-in fade-in slide-in-from-bottom-5 fill-mode-both duration-700 ease-out";

// Community logos stuck around the headline on wide screens, and in a row under the buttons elsewhere.
const STICKERS: { src: string; bleed?: boolean; className: string }[] = [
  { src: "/assets/startups/virage.png", className: "xl:top-[20%] xl:left-[7%] xl:-rotate-8 delay-300" },
  { src: "/assets/startups/keypiece.svg", className: "xl:top-[44%] xl:left-[2.5%] xl:rotate-5 delay-500" },
  {
    src: "/assets/startups/procolink.png",
    bleed: true,
    className: "xl:top-[67%] xl:left-[10%] xl:-rotate-4 delay-700",
  },
  { src: "/assets/startups/camoji.svg", className: "xl:top-[17%] xl:right-[5%] xl:rotate-7 delay-400" },
  { src: "/assets/startups/amdigiparts.svg", className: "xl:top-[45%] xl:right-[2%] xl:-rotate-6 delay-600" },
  { src: "/assets/startups/airqueue.svg", className: "xl:top-[68%] xl:right-[9%] xl:rotate-4 delay-800" },
];

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pt-28 pb-14 md:pt-40 md:pb-24">
      <div className="mx-auto max-w-4xl text-center">
        <h1
          className={cn(
            RISE,
            "text-[clamp(1.75rem,9.6vw,3.75rem)] leading-[1.05] font-bold tracking-tight text-foreground md:text-7xl",
          )}
        >
          Build the company
          <br />
          you keep{" "}
          <span className="relative inline-block whitespace-nowrap text-brand">
            talking about.
            <SketchUnderline className="absolute -bottom-2 left-0 h-3 w-full" />
          </span>
        </h1>

        <p
          className={cn(
            RISE,
            "mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground delay-100 md:text-xl",
          )}
        >
          NYP's student incubator for builders turning ideas into ventures through mentorship, resources, funding
          guidance, and a startup community.
        </p>

        <div
          className={cn(
            RISE,
            "mx-auto mt-10 flex max-w-xs flex-col justify-center gap-3 delay-200 sm:max-w-none sm:flex-row",
          )}
        >
          <CtaLink href={JOIN_URL} external arrow>
            Register Your Interest
          </CtaLink>
          <CtaLink href="#startups" variant="secondary">
            See Startups
          </CtaLink>
        </div>

        <p className={cn(RISE, "mt-5 text-[13px] text-muted-foreground delay-300")}>
          Student-led &middot; multidisciplinary &middot; built for doers
        </p>
      </div>

      <div aria-hidden="true" className="mt-10 flex justify-center gap-2.5 max-[380px]:gap-1.5 xl:mt-0 xl:block">
        {STICKERS.map((s) => (
          <StartupLogo
            key={s.src}
            src={s.src}
            bleed={s.bleed}
            className={cn(
              "size-12 animate-in duration-500 ease-out fill-mode-both zoom-in-50 fade-in max-[380px]:size-10 xl:absolute xl:size-22 xl:rounded-2xl xl:shadow-sm",
              !s.bleed && "xl:p-2",
              s.className,
            )}
          />
        ))}
      </div>
    </section>
  );
}

// ── Trust band ─────────────────────────────────────────────────────────────────

function TrustBand() {
  return (
    <section className="px-6 pb-12">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-8 border-t border-border pt-10 md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className={cn(RISE, "flex flex-col-reverse gap-1 text-center delay-200")}>
            <dt className="text-sm text-muted-foreground">{s.label}</dt>
            <dd className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// ── Program overview ─────────────────────────────────────────────────────────

function GrowthSketch() {
  const reduced = useReducedMotion();
  return (
    <div className="rounded-2xl bg-brand-soft/60 p-6 md:p-8">
      <div className="relative">
        <svg viewBox="0 0 340 246" className="w-full text-brand" fill="none" aria-hidden="true">
          {/* axes */}
          <path d="M36 16v198h284" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2.5" strokeLinecap="round" />
          {/* rising hand-drawn curve */}
          <motion.path
            d="M54 194c44 4 78-12 108-48 28-34 50-74 96-96"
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
            d="M240 47l18 3-9 16"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="54" cy="194" r="6" fill="currentColor" />
          <text x="48" y="238" className="fill-muted-foreground font-serif text-[15px]">
            you are here
          </text>
          <text x="256" y="92" className="fill-brand-strong font-serif text-[15px] font-medium">
            Demo Day
          </text>
        </svg>
        <IconRocket className="absolute top-0 left-[78%] size-[12%] rotate-45" />
      </div>
    </div>
  );
}

function ProgramOverview() {
  return (
    <SectionShell id="program">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-14">
        <Reveal>
          <SectionHeading eyebrow="The program">
            So, what is it,
            <br />
            <span className="relative mt-3 inline-block">
              really?
              <SketchCircle className="absolute -inset-x-6 -inset-y-2.5 h-[calc(100%+1.25rem)] w-[calc(100%+3rem)]" />
            </span>
          </SectionHeading>
          <div className="mt-8 flex flex-col gap-5 leading-relaxed text-muted-foreground">
            <p>
              NYP Technopreneurship is where students explore the startup world by building, testing, and sharing ideas
              with people who are doing the same.
            </p>
            <p className="font-medium text-pretty text-foreground">
              Most of all, it is a community of students serious about building useful things.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div>
            <GrowthSketch />
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-12 md:mt-16">
        <h3 className="font-serif text-2xl font-medium text-foreground">What you can take part in</h3>
        <dl className="mt-6 grid border-t border-border sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
          {OFFERINGS.map((offering) => (
            <div
              key={offering.name}
              className="border-b border-border py-5 last:border-b-0 sm:nth-3:border-b-0 lg:border-b-0 lg:pb-0"
            >
              <dt className="font-semibold text-foreground">{offering.name}</dt>
              <dd className="mt-1.5 leading-relaxed text-muted-foreground">{offering.body}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </SectionShell>
  );
}

// ── Who should apply ─────────────────────────────────────────────────────────

function WhoShouldApply() {
  const dont = ["a finished product", "a technical co-founder", "prior experience", "a perfect idea"];
  const need = [
    "an idea, or the curiosity to find one",
    "a problem you care about",
    "the will to build",
    "to be an NYP student",
  ];

  return (
    <SectionShell id="who" className="bg-muted">
      <Reveal className="max-w-2xl">
        <SectionHeading eyebrow="Who it's for">You don't have to be a “startup person.”</SectionHeading>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Bring an idea you can't stop thinking about, or the curiosity to find one. The rest, we'll figure out
          together.
        </p>
      </Reveal>

      {/* The four stages climb from left to right on wide screens and run down a line elsewhere. */}
      <Reveal className="relative mt-10 md:mt-12">
        <SketchClimb className="absolute top-0 left-2 hidden h-28 w-[75%] lg:block" />
        <ol className="relative ml-1.5 grid lg:ml-0 lg:grid-cols-4">
          {PERSONAS.map((p) => (
            <li
              key={p.tag}
              className="relative border-l-3 border-brand/50 pb-10 pl-6 last:border-transparent last:pb-0 lg:border-l-0 lg:pr-8 lg:pb-0 lg:pl-0 lg:nth-1:pt-24 lg:nth-2:pt-16 lg:nth-3:pt-8"
            >
              <span className="absolute top-0 -left-[9.5px] z-10 size-4 rounded-full bg-brand ring-4 ring-muted lg:static lg:block lg:ring-0" />
              <h3 className="-mt-2 font-serif text-2xl font-medium text-foreground lg:mt-5">{p.tag}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{p.body}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          <div className="bg-background p-6 md:p-8">
            <h3 className="font-serif text-xl font-medium text-muted-foreground">You don't need</h3>
            <ul className="mt-5 flex flex-col gap-3.5">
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
          <div className="bg-background p-6 md:p-8">
            <h3 className="font-serif text-xl font-medium text-brand-strong">You just need</h3>
            <ul className="mt-5 flex flex-col gap-3.5">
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
    <SectionShell id="stories" className="bg-muted">
      <Reveal className="max-w-2xl">
        <SectionHeading eyebrow="Startup stories">
          From student problems to ventures with <span className="whitespace-nowrap">real-world</span> impact.
        </SectionHeading>
      </Reveal>

      <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
        {STORIES.map((s, i) => (
          <Reveal key={s.startup} delay={i * 0.1} className="h-full md:px-8 md:first:pl-0 md:last:pr-0">
            <article className="flex h-full flex-col">
              <div className="flex items-center gap-3">
                <StartupLogo name={s.startup} src={s.icon} bleed={s.bleed} className="size-12" />
                <p className="font-semibold text-foreground">{s.startup}</p>
              </div>
              <h3 className="mt-6 font-serif text-2xl leading-tight font-medium text-balance text-foreground">
                {s.title}
              </h3>
              <p className="mt-3 mb-6 leading-relaxed text-muted-foreground">{s.story}</p>
              <p className="mt-auto border-t border-border pt-4 text-sm font-semibold text-brand-strong md:min-h-14">
                {s.outcome}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

// ── Startups showcase ────────────────────────────────────────────────────────

function StartupLogo({
  bleed = false,
  className,
  cover = false,
  name,
  src,
}: {
  bleed?: boolean;
  className?: string;
  cover?: boolean;
  name?: string;
  src: string;
}) {
  return (
    <span
      className={cn(
        "flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-background",
        !bleed && "p-1",
        className,
      )}
    >
      <img
        loading={name ? "lazy" : undefined}
        src={src}
        alt={name ? `${name} logo` : ""}
        className={cn(
          "size-full",
          bleed && "object-cover",
          !bleed && "rounded-lg",
          !bleed && (cover ? "aspect-square w-auto object-cover" : "object-contain"),
        )}
      />
    </span>
  );
}

function StartupLogoGrid({ className }: { className?: string }) {
  return (
    <ul className={cn("grid grid-cols-3 gap-3 sm:grid-cols-5", className)}>
      {STARTUP_LOGOS.map((logo) => (
        <li key={logo.name}>
          <a
            href={logo.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Visit ${logo.name}`}
            className="block rounded-xl transition-transform duration-200 hover:-translate-y-0.5"
          >
            <StartupLogo
              name={logo.name}
              src={logo.src}
              cover={logo.cover}
              bleed={logo.bleed}
              className={cn("aspect-square size-auto w-full sm:aspect-auto sm:h-20", !logo.bleed && "p-1.5")}
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

function StartupsHeading() {
  return <SectionHeading eyebrow="Startups">Built by our community.</SectionHeading>;
}

const LAST_STARTUP = STARTUPS.length - 1;

function PinnedStartupName({
  active,
  index,
  name,
  onSelect,
  progress,
}: {
  active: boolean;
  index: number;
  name: string;
  onSelect: () => void;
  progress: MotionValue<number>;
}) {
  // Emphasis fades with the distance from the scroll position: 1 at this name, 0 from 1.8 names away.
  const emphasis = useTransform(progress, (value) => 1 - Math.min(Math.abs(index - value * LAST_STARTUP), 1.8) / 1.8);
  const opacity = useTransform(emphasis, [0, 1], [0.78, 1]); // 0.78 keeps muted-foreground above 4:1 on white.
  const scale = useTransform(emphasis, [0, 1], [0.92, 1.04]);

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-current={active ? "true" : undefined}
      style={{ opacity, scale, transformOrigin: "left center" }}
      className={cn(
        "relative block cursor-pointer pb-3 font-sans text-4xl leading-none tracking-[-0.045em] transition-colors duration-500 lg:text-5xl",
        active ? "font-semibold text-brand" : "font-medium text-muted-foreground hover:text-foreground",
      )}
    >
      {name}
      {active && <SketchUnderline className="absolute -bottom-1 left-0 h-3 w-full" delay={0} />}
    </motion.button>
  );
}

// Sticks to the window while the page scrolls through the startups. The height comes from CSS alone, so links to the
// sections below land in the right place before the scripts load.
function PinnedStartups({ className }: { className?: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const hasMounted = useRef(false);
  const [active, setActive] = useState(0);
  useEffect(() => {
    hasMounted.current = true;
  }, []);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (value) => setActive(Math.round(value * LAST_STARTUP)));

  const select = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const start = track.getBoundingClientRect().top + window.scrollY;
    const distance = track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: start + distance * (index / LAST_STARTUP), behavior: "smooth" });
  };

  const current = STARTUPS[active];

  return (
    <div ref={trackRef} className={cn("relative h-[340vh]", className)}>
      <div className="sticky top-0 flex h-screen flex-col justify-center px-6 pt-20 pb-8">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-[0.82fr_1.18fr] items-center gap-8 lg:gap-10">
          <div>
            <StartupsHeading />
            <ul className="mt-10 flex flex-col gap-4 lg:gap-5">
              {STARTUPS.map((s, i) => (
                <li key={s.name}>
                  <PinnedStartupName
                    active={i === active}
                    index={i}
                    name={s.name}
                    onSelect={() => select(i)}
                    progress={scrollYProgress}
                  />
                </li>
              ))}
            </ul>
          </div>

          <motion.article
            key={active}
            initial={hasMounted.current ? { opacity: 0, y: 8 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-[29rem] min-w-0 flex-col items-start rounded-2xl border border-border bg-background p-8 lg:p-10"
          >
            {current.image && (
              <StartupLogo
                name={current.name}
                src={current.image}
                bleed={current.bleed}
                className="mb-6 size-24 rounded-2xl"
              />
            )}
            <p className="text-sm font-medium text-brand-strong">{current.category}</p>
            <h3 className="mt-3 font-serif text-4xl font-medium text-foreground">{current.name}</h3>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground lg:text-lg">{current.blurb}</p>
            {current.isMilestone ? (
              <>
                <p className="mt-4 text-sm font-semibold text-brand-strong">{current.metric}</p>
                <StartupLogoGrid className="mt-7 w-full" />
              </>
            ) : (
              <div className="mt-auto flex w-full flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                <p className="max-w-sm text-sm font-semibold text-brand-strong">{current.metric}</p>
                {current.url && (
                  <CtaLink href={current.url} external variant="secondary" arrow className="shrink-0">
                    Visit {current.name}
                  </CtaLink>
                )}
              </div>
            )}
          </motion.article>
        </div>
      </div>
    </div>
  );
}

function StackedStartups({ className }: { className?: string }) {
  return (
    <div className={cn("mx-auto max-w-6xl px-6 py-16 md:py-24", className)}>
      <Reveal>
        <StartupsHeading />
      </Reveal>
      <div className="mt-10 grid gap-4">
        {STARTUPS.map((s) => (
          <Reveal key={s.name}>
            <article className="flex flex-col gap-5 rounded-2xl border border-border bg-background p-6 sm:flex-row sm:items-start md:px-8 md:py-7">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-4">
                  {s.image && <StartupLogo name={s.name} src={s.image} bleed={s.bleed} className="size-16" />}
                  <div>
                    <p className="text-sm font-medium text-brand-strong">{s.category}</p>
                    <h3 className="mt-1 font-serif text-3xl leading-tight font-medium text-foreground">{s.name}</h3>
                  </div>
                </div>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{s.blurb}</p>
                <p className="mt-3 text-sm font-semibold text-brand-strong">{s.metric}</p>
                {s.isMilestone && <StartupLogoGrid className="mt-6 max-w-xl" />}
              </div>
              {s.url && (
                <CtaLink href={s.url} external variant="secondary" arrow className="shrink-0 sm:self-center">
                  Visit {s.name}
                </CtaLink>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

// The server renders both layouts and CSS shows one, so the page never changes height after it loads.
function StartupsShowcase() {
  return (
    <section id="startups" className="pinned:-scroll-mt-14">
      <PinnedStartups className="hidden pinned:block" />
      <StackedStartups className="pinned:hidden" />
    </section>
  );
}

// ── FAQ ────────────────────────────────────────────────────────────────────────

function Faq() {
  return (
    <SectionShell id="faq">
      <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
        <Reveal>
          <SectionHeading eyebrow="Questions">Good questions.</SectionHeading>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Still unsure about something?{" "}
            <a href={CONTACT_URL} className={TEXT_LINK}>
              Reach out
            </a>
            . We would rather you ask than leave an idea unexplored.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div>
            <Accordion>
              {FAQS.map((f, i) => (
                <AccordionItem key={i} value={`faq-${i}`} question={f.q}>
                  {f.a}
                  {f.contact && (
                    <>
                      {" "}
                      <a href={CONTACT_URL} className={TEXT_LINK}>
                        {f.contact}
                      </a>
                      .
                    </>
                  )}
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
  return (
    <section
      id="apply"
      className="bg-brand-strong px-6 py-20 text-center text-brand-foreground [--ring:var(--brand-foreground)] md:py-28"
    >
      <Reveal className="mx-auto max-w-2xl">
        <h2 className="font-serif text-[clamp(1.75rem,9vw,3rem)] leading-[1.05] font-medium tracking-tight md:text-6xl">
          It's never too early
          <br />
          to{" "}
          <span className="relative inline-block whitespace-nowrap">
            start.
            <SketchUnderline className="absolute -bottom-2 left-0 h-3 w-full text-brand-foreground" />
          </span>
        </h2>
        <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-pretty">
          The worst thing you can do with an idea is wait. Reach out to learn about upcoming activities and ways to get
          involved.
        </p>
        <div className="mx-auto mt-10 flex max-w-xs flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
          <CtaLink href={JOIN_URL} external variant="inverse" arrow>
            Register Your Interest
          </CtaLink>
          <CtaLink href={CONTACT_URL} variant="inverse-outline">
            Get in Touch
          </CtaLink>
        </div>
        <p className="mt-5 text-[13px]">Workshops &middot; community &middot; founder support</p>
      </Reveal>
    </section>
  );
}

// ── Footer ─────────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-background px-6 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Brand />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Nanyang Polytechnic's student community for builders turning ideas into ventures.
            </p>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:gap-16">
            <nav aria-label="Footer" className="flex flex-col">
              <p className="text-sm font-semibold text-foreground">Explore</p>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground md:min-h-9"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold text-foreground">Get Started</p>
              <CtaLink
                href={JOIN_URL}
                external
                variant="primary"
                arrow
                className="w-fit px-4 py-2 text-[13px] md:min-h-10"
              >
                Register Your Interest
              </CtaLink>
              <a
                href={CONTACT_URL}
                className="flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground md:min-h-9"
              >
                {CONTACT_EMAIL}
              </a>
              <div className="flex items-center gap-2.5">
                {SOCIALS.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    aria-label={s.name}
                    target="_blank"
                    rel="noreferrer"
                    className="grid size-11 place-items-center rounded-full border border-border transition-colors hover:border-brand/40 hover:bg-brand-soft"
                  >
                    <img loading="lazy" src={s.icon} alt="" className="size-4 opacity-70" />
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
      <a
        href="#main"
        className="sr-only z-60 rounded-lg bg-background text-sm font-semibold focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:px-4 focus:py-3"
      >
        Skip to Content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <TrustBand />
        <ProgramOverview />
        <WhoShouldApply />
        <StartupsShowcase />
        <SuccessStories />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
