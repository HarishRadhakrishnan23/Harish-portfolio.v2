const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-bg/80 backdrop-blur-md">
      <nav className="container-x flex items-center justify-between py-4">
        <a href="#top" className="font-bold text-ink">
          Harish Radhakrishnan
        </a>
        <div className="hidden gap-7 text-sm md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-ink-dim transition-colors hover:text-accent"
            >
              {l.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
