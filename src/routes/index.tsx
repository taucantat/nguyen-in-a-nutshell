import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { profile } from "@/lib/profile";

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
  { href: "#gioi-thieu", label: "Giới thiệu" },
  { href: "#ky-nang", label: "Kỹ năng" },
  { href: "#du-an", label: "Dự án" },
];

function Section({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid gap-6 border-t py-16 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-12 md:py-24"
    >
      <h2
        id={`${id}-title`}
        className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground md:pt-2"
      >
        {label}
      </h2>
      <div>{children}</div>
    </section>
  );
}

function Index() {
  return (
    <div className="mx-auto max-w-5xl px-6 md:px-10">
      <header className="flex items-center justify-between gap-4 py-6">
        <a href="#dau-trang" className="font-display text-2xl font-semibold">
          {profile.name}
        </a>
        <nav aria-label="Điều hướng chính" className="flex items-center gap-8 text-sm">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hidden text-muted-foreground transition-colors hover:text-foreground sm:block"
            >
              {link.label}
            </a>
          ))}
          <a href="#lien-he" className="font-medium text-primary underline-offset-4 hover:underline">
            Liên hệ
          </a>
        </nav>
      </header>

      <main id="dau-trang">
        <div className="py-14 md:py-20">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
            {profile.headline}
          </p>
          <h1 className="mt-4 font-display text-8xl font-medium leading-none tracking-tight md:text-[9rem]">
            {profile.name}
            <span className="text-primary">.</span>
          </h1>
          <p className="mt-8 max-w-md text-lg font-light leading-relaxed text-muted-foreground">
            {profile.intro}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Button asChild size="lg">
              <a href="#lien-he">Tuyển dụng mình</a>
            </Button>
            <a
              href="#du-an"
              className="text-sm font-medium underline decoration-border underline-offset-8 transition-colors hover:decoration-foreground"
            >
              Xem dự án
            </a>
          </div>
        </div>

        <Section id="gioi-thieu" label="Giới thiệu">
          <p className="max-w-2xl font-display text-3xl leading-snug md:text-4xl">{profile.about}</p>
        </Section>

        <Section id="ky-nang" label="Kỹ năng">
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {profile.skills.map((skill) => (
              <li key={skill} className="border-b py-4 font-display text-2xl">
                {skill}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="du-an" label="Dự án">
          <div className="divide-y">
            {profile.projects.map((project) => (
              <article key={project.title} className="py-8 first:pt-0 last:pb-0">
                <p className="text-xs uppercase tracking-[0.2em] text-primary">{project.kind}</p>
                <h3 className="mt-3 font-display text-4xl font-medium">{project.title}</h3>
                <p className="mt-3 max-w-lg font-light leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="lien-he" label="Tuyển dụng">
          <p className="max-w-xl font-display text-4xl leading-tight md:text-5xl">
            {profile.contact.invite}
          </p>
          <Button asChild size="lg" variant="outline" className="mt-10">
            <a href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a>
          </Button>
        </Section>
      </main>

      <footer className="border-t py-8 text-xs text-muted-foreground">© 2026 {profile.name}</footer>
    </div>
  );
}
