import { createFileRoute } from "@tanstack/react-router";

import { profile } from "@/lib/profile";

const title = "Nguyên — Profile cá nhân";
const description = "Giới thiệu bản thân, kỹ năng, dự án và thông tin liên hệ.";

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

// Khung nội dung chưa có thiết kế: phong cách sẽ được chọn sau.
function Index() {
  return (
    <main className="mx-auto max-w-2xl space-y-12 px-6 py-16">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">{profile.name}</h1>
        <p className="text-muted-foreground">{profile.headline}</p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Giới thiệu</h2>
        <p>{profile.about}</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Kỹ năng</h2>
        <ul className="list-disc pl-5">
          {profile.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Dự án</h2>
        {profile.projects.map((project) => (
          <article key={project.title}>
            <h3 className="font-medium">{project.title}</h3>
            <p className="text-muted-foreground">{project.summary}</p>
          </article>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Liên hệ</h2>
        <p>{profile.contact.invite}</p>
        <a className="underline" href={`mailto:${profile.contact.email}`}>
          {profile.contact.email}
        </a>
      </section>
    </main>
  );
}
