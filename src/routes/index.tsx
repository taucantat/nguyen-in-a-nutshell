import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, Check, CodeXml, Copy, Pause, PenTool, Play } from "lucide-react";
import { useState, type CSSProperties, type ReactNode } from "react";

import { CursorEffects } from "@/components/motion/cursor-effects";
import { HeroArt } from "@/components/motion/hero-art";
import { useActiveSection, useMotionToggle, useScroll } from "@/components/motion/hooks";
import { NearText } from "@/components/motion/near-text";
import { PixelPortrait } from "@/components/motion/pixel-portrait";
import { ProjectArt } from "@/components/motion/project-art";
import { Reveal } from "@/components/motion/reveal";
import { ScrollRail } from "@/components/motion/scroll-rail";
import { SiteNav } from "@/components/motion/site-nav";
import { Splash } from "@/components/motion/splash";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/profile";
import { cn } from "@/lib/utils";

const title = "Nguyên — Designer & Vibecoder";
const description =
  "Profile của Nguyên: học tập, thiết kế và vibecoding. Kỹ năng, dự án và liên hệ tuyển dụng.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const navLinks = [
  { id: "gioi-thieu", label: "Giới thiệu" },
  { id: "ky-nang", label: "Kỹ năng" },
  { id: "quy-trinh", label: "Quy trình" },
  { id: "du-an", label: "Dự án" },
];
const stops = [...navLinks, { id: "lien-he", label: "Liên hệ" }];
const sectionIds = stops.map((stop) => stop.id);
const pillarIcons = [BookOpen, PenTool, CodeXml];

const delayStyle = (ms: number) =>
  ({ animationDelay: `calc(var(--intro) + ${ms}ms)` }) as CSSProperties;

function Section({
  id,
  number,
  label,
  ink = false,
  children,
}: {
  id: string;
  number: string;
  label: string;
  ink?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        "scroll-mt-20 py-16 md:py-20",
        // Khối nền mực tràn hết chiều ngang dù nằm trong khung nội dung.
        ink
          ? "ink relative left-1/2 w-screen -translate-x-1/2 bg-background px-[max(1.5rem,calc((100vw-59rem)/2))]"
          : "border-t first:border-t-0",
      )}
    >
      <Reveal className="mb-10 flex items-baseline gap-4 md:mb-14">
        <span aria-hidden="true" className="font-display text-lg italic text-primary">
          {number}
        </span>
        <h2
          id={`${id}-title`}
          className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground"
        >
          {label}
        </h2>
        <span aria-hidden="true" className="h-px flex-1 self-center bg-border" />
      </Reveal>
      {children}
    </section>
  );
}

function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Trình duyệt chặn clipboard: email vẫn hiển thị để chép tay.
    }
  }

  return (
    <Button
      data-magnetic
      type="button"
      size="lg"
      variant="ghost"
      onClick={copy}
      className="hover:bg-primary-foreground/10 hover:text-primary-foreground"
    >
      {copied ? <Check /> : <Copy />}
      <span aria-live="polite">{copied ? "Đã sao chép" : "Sao chép email"}</span>
    </Button>
  );
}

function Index() {
  const { motion, toggle } = useMotionToggle();
  const { percent, scrolled, marks } = useScroll(sectionIds);
  const active = useActiveSection(sectionIds);
  const letters = Array.from(profile.name.normalize("NFC"));
  const marqueeItems = [...profile.skills, ...profile.skills];

  return (
    <div data-motion={motion} className="overflow-x-clip">
      <Splash name={profile.name} lines={profile.splash} />
      <CursorEffects enabled={motion === "playing"} />
      <SiteNav name={profile.name} links={navLinks} active={active} scrolled={scrolled} />
      <ScrollRail stops={stops} marks={marks} active={active} percent={percent} />

      <main id="dau-trang">
        <div className="mx-auto max-w-5xl px-6 pb-14 pt-4 md:px-10 md:pb-20">
          <div className="rise flex flex-wrap items-center justify-between gap-3" style={delayStyle(0)}>
            <p className="inline-flex items-center gap-3 rounded-full border bg-card px-4 py-1.5 text-xs font-medium">
              <span aria-hidden="true" className="relative flex size-2">
                <span className="loop ping absolute inset-0 rounded-full bg-primary" />
                <span className="size-2 rounded-full bg-primary" />
              </span>
              {profile.status}
            </p>
            <p className="text-xs font-medium uppercase tracking-[0.25em]">
              <NearText text={profile.headline} by="word" />
            </p>
          </div>
          <h1
            aria-label={profile.name}
            className="name-giant mt-4 whitespace-nowrap pb-[0.12em] text-center font-display text-[clamp(4.5rem,min(26vw,34vh),18rem)] font-semibold leading-[0.95] tracking-tighter text-primary"
          >
            <span data-near-group>
              {letters.map((letter, index) => (
                <span
                  key={index}
                  aria-hidden="true"
                  data-near
                  className="letter near near-big"
                  style={delayStyle(200 + index * 80)}
                >
                  {letter}
                </span>
              ))}
              <span aria-hidden="true" className="letter text-foreground" style={delayStyle(800)}>
                .
              </span>
            </span>
          </h1>
          <div className="mt-4 grid items-start gap-12 border-t-2 border-foreground pt-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div>
              <p
                className="rise max-w-xl font-display text-2xl leading-snug md:text-[1.75rem]"
                style={delayStyle(600)}
              >
                <NearText text={profile.intro} by="word" />
              </p>
              <div className="rise mt-6 flex flex-wrap items-center gap-6" style={delayStyle(750)}>
                <Button asChild size="lg" className="shine h-12 rounded-full px-8 text-base">
                  <a data-magnetic href="#lien-he">Tuyển dụng mình</a>
                </Button>
                <a data-magnetic href="#du-an" className="nav-link text-sm font-medium">
                  Xem dự án
                </a>
              </div>
            </div>
            <figure
              className="rise ink mx-auto w-full max-w-xs rotate-2 overflow-hidden rounded-2xl pixel-frame p-3 shadow-xl transition-transform duration-500 hover:rotate-0 hover:scale-[1.03] md:mr-0"
              style={delayStyle(300)}
            >
              <PixelPortrait label={`Chân dung pixel của ${profile.name}`} />
              <figcaption className="flex items-center justify-between gap-3 px-1 pb-1 pt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                <span>{profile.name}</span>
                <span className="text-primary">{profile.location}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div aria-hidden="true" className="overflow-hidden py-8">
          {[
            { tone: "bg-primary text-primary-foreground -rotate-2", direction: "" },
            { tone: "bg-foreground text-background rotate-1 -mt-3", direction: "marquee-reverse" },
          ].map((band) => (
            <div key={band.tone} className={cn("relative -mx-4 py-4", band.tone)}>
              <div className={cn("loop marquee flex w-max", band.direction)}>
                {[0, 1].map((copy) => (
                  <div key={copy} className="flex shrink-0 items-center">
                    {marqueeItems.map((skill, index) => (
                      <span key={index} className="flex items-center whitespace-nowrap">
                        <span className="px-8 font-display text-4xl italic">{skill.title}</span>
                        <span>✦</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto max-w-5xl px-6 md:px-10">
          <Section id="gioi-thieu" number="01" label="Giới thiệu">
            <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
              <Reveal>
                <p className="font-display text-3xl leading-snug md:text-4xl">
                  <NearText text={profile.about} by="word" />
                </p>
              </Reveal>
              <div className="mx-auto w-full max-w-xs">
                <HeroArt interactive={motion === "playing"} />
              </div>
            </div>
            <div className="mt-14 grid gap-4 md:grid-cols-3">
              {profile.pillars.map((pillar, index) => {
                const Icon = pillarIcons[index] ?? BookOpen;
                return (
                  <Reveal key={pillar.title} delay={index * 140}>
                    <div className="group h-full rounded-lg border bg-card p-6 transition duration-500 hover:-translate-y-1 hover:border-primary hover:shadow-lg">
                      <Icon
                        aria-hidden="true"
                        className="size-6 text-primary transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110"
                        strokeWidth={1.5}
                      />
                      <h3 className="mt-8 font-display text-2xl">
                        <NearText text={pillar.title} />
                      </h3>
                      <p className="mt-2 text-sm font-light leading-relaxed text-muted-foreground">
                        {pillar.detail}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </Section>

          <Section id="ky-nang" number="02" label="Kỹ năng">
            <ul className="border-t">
              {profile.skills.map((skill, index) => (
                <li key={skill.title} className="border-b">
                  <Reveal delay={index * 90}>
                    <div className="skill-row group grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-4 px-2 py-6 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1fr)] md:px-4">
                      <span aria-hidden="true" className="font-display italic text-primary">
                        0{index + 1}
                      </span>
                      <h3 className="font-display text-2xl transition-transform duration-500 group-hover:translate-x-2 md:text-3xl">
                        <NearText text={skill.title} />
                      </h3>
                      <p className="col-start-2 mt-2 text-sm font-light leading-relaxed text-muted-foreground md:col-start-3 md:mt-0">
                        {skill.detail}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="quy-trinh" number="03" label="Cách mình làm việc">
            <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
              {profile.process.map((step, index) => (
                <li key={step.title}>
                  <Reveal delay={index * 220} className="step">
                    <div aria-hidden="true" className="flex items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary font-display text-lg text-primary">
                        {index + 1}
                      </span>
                      <span className="step-line h-px flex-1 bg-primary/40" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl">
                      <NearText text={step.title} />
                    </h3>
                    <p className="mt-2 text-sm font-light leading-relaxed text-muted-foreground">
                      {step.detail}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="du-an" number="04" label="Dự án" ink>
            <div className="grid gap-10 md:grid-cols-2 md:gap-8">
              {profile.projects.map((project, index) => (
                <Reveal key={project.title} delay={index * 160} className="h-full">
                  <article className="group flex h-full flex-col">
                    <div className="overflow-hidden rounded-lg border transition duration-500 group-hover:-translate-y-2 group-hover:shadow-xl">
                      <ProjectArt variant={project.art} />
                    </div>
                    <p className="mt-6 text-xs uppercase tracking-[0.2em] text-primary">
                      {project.kind}
                    </p>
                    <h3 className="mt-3 font-display text-4xl font-medium">
                      <NearText text={project.title} />
                    </h3>
                    <p className="mt-3 font-light leading-relaxed text-muted-foreground">
                      {project.summary}
                    </p>
                    <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                      {project.tags.map((tag) => (
                        <li key={tag} className="rounded-full border px-3 py-1 text-xs">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </Section>

          <section id="lien-he" aria-labelledby="lien-he-title" className="scroll-mt-20 py-16 md:py-20">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-16 text-primary-foreground md:px-14 md:py-24">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 200"
                  className="pointer-events-none absolute -right-16 -top-16 size-72 fill-none stroke-primary-foreground/25 md:size-96"
                >
                  <g className="loop spin">
                    <circle cx="100" cy="100" r="96" className="[stroke-dasharray:1_6]" />
                    <circle cx="100" cy="4" r="4" className="fill-primary-foreground" />
                  </g>
                  <circle cx="100" cy="100" r="70" />
                  <g className="loop spin-reverse">
                    <circle cx="100" cy="100" r="44" className="[stroke-dasharray:40_12]" />
                  </g>
                </svg>
                <div className="relative">
                  <h2
                    id="lien-he-title"
                    className="text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground"
                  >
                    Tuyển dụng
                  </h2>
                  <p className="mt-6 max-w-xl text-balance font-display text-4xl leading-tight md:text-5xl">
                    <NearText text={profile.contact.invite} />
                  </p>
                  <div className="mt-10 flex flex-wrap items-center gap-3">
                    <Button asChild size="lg" variant="secondary" className="shine">
                      <a data-magnetic href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a>
                    </Button>
                    <CopyEmail email={profile.contact.email} />
                    <Button
                      asChild
                      size="lg"
                      variant="ghost"
                      className="hover:bg-primary-foreground/10 hover:text-primary-foreground"
                    >
                      <a data-magnetic href={profile.contact.github} target="_blank" rel="noreferrer">
                        GitHub
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          <footer className="border-t pb-20 pt-8 text-xs text-muted-foreground">
            <span>© 2026 {profile.name}</span>
          </footer>
        </div>
      </main>

      <Button
        data-magnetic
        type="button"
        size="icon"
        variant="outline"
        onClick={toggle}
        aria-label={motion === "paused" ? "Bật chuyển động" : "Tạm dừng chuyển động"}
        title={motion === "paused" ? "Bật chuyển động" : "Tạm dừng chuyển động"}
        className="fixed bottom-4 right-4 z-30 rounded-full shadow-md"
      >
        {motion === "paused" ? <Play /> : <Pause />}
      </Button>
    </div>
  );
}
