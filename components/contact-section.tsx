import { Github, Linkedin, Mail, Twitter } from "lucide-react";

const socials = [
  { label: "GitHub", href: "https://github.com", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
  { label: "X / Twitter", href: "https://x.com", icon: Twitter },
  { label: "Email", href: "mailto:hello@alexchen.dev", icon: Mail },
];

export function ContactSection() {
  return (
    <section id="contact" className="px-6 py-32 lg:px-16">
      <div className="mx-auto max-w-2xl text-center">
        <span className="font-mono text-xs text-primary">04.</span>
        <h2 className="mt-4 text-balance text-2xl font-bold text-foreground">
          Get In Touch
        </h2>
        <p className="mx-auto mt-5 max-w-sm text-[0.9375rem] leading-relaxed text-muted-foreground/80">
          I&apos;m currently open to new opportunities. Whether you have a
          question or just want to say hi, my inbox is always open.
        </p>

        <a
          href="mailto:hello@alexchen.dev"
          className="mt-10 inline-flex items-center gap-2 rounded border border-primary/80 bg-primary/10 px-6 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
        >
          Say Hello
        </a>

        <div className="mt-14 flex items-center justify-center gap-6">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label={social.label}
            >
              <social.icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
