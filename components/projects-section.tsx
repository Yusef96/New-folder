import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Momentum",
    description:
      "A task management app with real-time collaboration, drag-and-drop boards, and seamless team workflows built with React and WebSockets.",
    tags: ["React", "TypeScript", "WebSocket", "Tailwind CSS"],
    link: "#",
    github: "#",
  },
  {
    title: "Aura",
    description:
      "Design system and component library featuring 40+ accessible components, comprehensive documentation, and Figma integration.",
    tags: ["Next.js", "Storybook", "Radix UI", "CSS Modules"],
    link: "#",
    github: "#",
  },
  {
    title: "Pulse Analytics",
    description:
      "Dashboard for visualizing real-time analytics data with interactive charts, custom date ranges, and exportable reports.",
    tags: ["React", "D3.js", "Node.js", "PostgreSQL"],
    link: "#",
    github: "#",
  },
  {
    title: "Zenith",
    description:
      "E-commerce storefront with server-side rendering, optimistic UI updates, and a custom checkout flow with Stripe integration.",
    tags: ["Next.js", "TypeScript", "Stripe", "Prisma"],
    link: "#",
    github: "#",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="px-6 py-32 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 flex items-center gap-4">
          <span className="font-mono text-xs text-primary">02.</span>
          <h2 className="text-2xl font-bold text-foreground">
            Selected Projects
          </h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="grid gap-14 md:grid-cols-2 md:gap-x-8 md:gap-y-16">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col"
            >
              <div className="mb-5 aspect-[16/10] w-full rounded bg-secondary" />

              <div className="mb-3 flex items-baseline justify-between gap-3">
                <h3 className="text-base font-semibold text-foreground">
                  {project.title}
                </h3>
                <a
                  href={project.link}
                  className="shrink-0 text-muted-foreground transition-colors hover:text-primary"
                  aria-label={`View ${project.title}`}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <p className="mb-5 max-w-prose text-sm leading-relaxed text-muted-foreground/80">
                {project.description}
              </p>

              <div className="mt-auto flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
