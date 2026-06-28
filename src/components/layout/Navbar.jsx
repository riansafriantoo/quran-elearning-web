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
 
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#" className="navbar-brand" onClick={scrollToTop}>
          <img src="/icon.png" alt="Al-Quran Learn logo" className="navbar-logo" />
          <span>Maheer</span>
        </a>
        <nav className="navbar-links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={(e) => scrollTo(e, link.href)}>
              {link.label}
            </a>
          ))}
        </nav>
        <a href="#newsletter" className="btn btn-primary navbar-cta" onClick={(e) => scrollTo(e, "#newsletter")} >
          Start Free Trial
        </a>
      </div>
    </header>
  );
}
