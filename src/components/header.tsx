import { CoffeeBeanIcon } from "./icons";

export function Header() {
  const navLinks = ["About", "Menu", "Gallery", "Testimonials"];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <a href="#" className="flex items-center gap-2" aria-label="Khalifa Cafe Home">
          <CoffeeBeanIcon className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-xl">Khalifa Cafe</span>
        </a>
        <nav className="hidden md:flex">
          <ul className="flex items-center gap-6 text-sm">
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="text-foreground/60 transition-colors hover:text-foreground/80"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
