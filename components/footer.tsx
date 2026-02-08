export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-xs text-muted-foreground">
          Designed & Built by Alex Chen
        </p>
        <p className="font-mono text-xs text-muted-foreground">
          Built with Next.js & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
