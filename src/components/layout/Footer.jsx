export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>Maheer</h3>
          <p>Structured Quran learning, guided by certified instructors — anywhere, anytime.</p>
        </div>
        <div className="footer-meta">
          <p>maheercomp@gmail.com</p>
          <p>Jakarta, Indonesia</p>
        </div>
      </div>
      <p className="footer-copyright">© {year} Maheer. All rights reserved.</p>
    </footer>
  );
}
