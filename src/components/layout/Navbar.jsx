const NAV_LINKS = [
  { label: "Courses", href: "#courses" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const scrollTo = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#" className="navbar-brand">
          Al-Quran<span>Learn</span>
        </a>
        <nav className="navbar-links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={(e) => scrollTo(e, link.href)}>
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#newsletter"
          className="btn btn-primary navbar-cta"
          onClick={(e) => scrollTo(e, "#newsletter")}
        >
          Start Free Trial
        </a>
      </div>
    </header>
  );
}
