"use client";

import { useEffect, useState } from "react";

export function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center px-6 pt-20 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left column */}
          <div className="flex flex-col gap-6">
            <p
              className={`font-mono text-sm text-primary transition-all duration-700 ${mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              Hi, my name is
            </p>
            <h1
              className={`mb-1 text-balance text-5xl font-bold leading-tight tracking-tight text-foreground transition-all delay-100 duration-700 md:text-7xl ${mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              Alex Chen.
            </h1>
            <h2
              className={`text-balance text-2xl font-medium text-muted-foreground transition-all delay-200 duration-700 md:text-4xl ${mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              I build things for the web.
            </h2>
            <p
              className={`max-w-md text-[0.9375rem] leading-relaxed text-muted-foreground/80 transition-all delay-300 duration-700 ${mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              I&apos;m a frontend developer specializing in building exceptional
              digital experiences. Currently focused on creating accessible,
              pixel-perfect interfaces with modern web technologies.
            </p>
            <div
              className={`flex items-center gap-5 pt-4 transition-all delay-500 duration-700 ${mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded border border-primary/80 bg-primary/10 px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded border border-border/60 px-5 py-2.5 text-sm font-normal text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
              >
                Get In Touch
              </a>
            </div>
          </div>

          {/* Right column - decorative code block */}
          <div
            className={`hidden transition-all delay-500 duration-1000 lg:block ${mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
          >
            <div className="rounded-lg border border-border bg-card p-6">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-destructive/60" />
                <span className="h-3 w-3 rounded-full bg-chart-4/60" />
                <span className="h-3 w-3 rounded-full bg-primary/60" />
              </div>
              <pre className="font-mono text-sm leading-relaxed">
                <code>
                  <span className="text-muted-foreground">{"// "}</span>
                  <span className="text-muted-foreground">about.ts</span>
                  {"\n"}
                  <span className="text-primary">{"const "}</span>
                  <span className="text-foreground">developer</span>
                  <span className="text-muted-foreground">{" = {"}</span>
                  {"\n"}
                  {"  "}
                  <span className="text-secondary-foreground">name</span>
                  <span className="text-muted-foreground">{": "}</span>
                  <span className="text-chart-4">
                    {'"Alex Chen"'}
                  </span>
                  <span className="text-muted-foreground">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-secondary-foreground">role</span>
                  <span className="text-muted-foreground">{": "}</span>
                  <span className="text-chart-4">
                    {'"Frontend Developer"'}
                  </span>
                  <span className="text-muted-foreground">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-secondary-foreground">stack</span>
                  <span className="text-muted-foreground">{": ["}</span>
                  {"\n"}
                  {"    "}
                  <span className="text-chart-4">{'"React"'}</span>
                  <span className="text-muted-foreground">,</span>
                  {"\n"}
                  {"    "}
                  <span className="text-chart-4">{'"Next.js"'}</span>
                  <span className="text-muted-foreground">,</span>
                  {"\n"}
                  {"    "}
                  <span className="text-chart-4">{'"TypeScript"'}</span>
                  <span className="text-muted-foreground">,</span>
                  {"\n"}
                  {"    "}
                  <span className="text-chart-4">{'"Tailwind CSS"'}</span>
                  {"\n"}
                  {"  "}
                  <span className="text-muted-foreground">{"],"}</span>
                  {"\n"}
                  {"  "}
                  <span className="text-secondary-foreground">passion</span>
                  <span className="text-muted-foreground">{": "}</span>
                  <span className="text-chart-4">
                    {'"Crafting interfaces"'}
                  </span>
                  {"\n"}
                  <span className="text-muted-foreground">{"}"}</span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
