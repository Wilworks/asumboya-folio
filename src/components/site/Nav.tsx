import { Link, useRouterState } from "@tanstack/react-router";

const links = [
  { to: "/research", label: "Research" },
  { to: "/about", label: "About" },
  { to: "/notes", label: "Notes" },
  { to: "/gallery", label: "Gallery" },
  { to: "/projects", label: "Projects" },
  { to: "/cv", label: "CV" },
] as const;

export function Nav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <header className="site-header">
      <div className="page">
        <Link to="/" className="site-name">
          Wilfred Ayine Asumboya
        </Link>
        <nav className="site-nav" aria-label="Main">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className={pathname === l.to ? "active" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
