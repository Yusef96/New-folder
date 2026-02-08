const skillCategories = [
  {
    title: "Languages",
    skills: ["TypeScript", "JavaScript", "HTML", "CSS", "Python"],
  },
  {
    title: "Frameworks",
    skills: ["React", "Next.js", "Vue.js", "Svelte", "Astro"],
  },
  {
    title: "Styling",
    skills: ["Tailwind CSS", "CSS Modules", "Styled Components", "Sass", "Radix UI"],
  },
  {
    title: "Tools",
    skills: ["Git", "Figma", "Storybook", "Vite", "Vercel"],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="px-6 py-32 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 flex items-center gap-4">
          <span className="font-mono text-xs text-primary">03.</span>
          <h2 className="text-2xl font-bold text-foreground">
            Skills & Technologies
          </h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category) => (
            <div key={category.title}>
              <h3 className="mb-5 font-mono text-xs font-medium uppercase tracking-wider text-primary">
                {category.title}
              </h3>
              <ul className="flex flex-col gap-3">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-3 text-sm text-muted-foreground/80"
                  >
                    <span className="h-1 w-1 rounded-full bg-primary/50" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
