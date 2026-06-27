export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="contact">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>Al-Quran Learn</h3>
          <p>Structured Quran learning, guided by certified instructors — anywhere, anytime.</p>
        </div>
        <div className="footer-meta">
          <p>support@alquranlearn.example</p>
          <p>Jakarta, Indonesia</p>
        </div>
      </div>
      <p className="footer-copyright">© {year} Al-Quran Learn. All rights reserved.</p>
    </footer>
  );
}
