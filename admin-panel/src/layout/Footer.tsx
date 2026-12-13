export default function Footer() {
  return (
    <footer className="footer">
      <div className="text-muted">
        {new Date().getFullYear()} &copy; <span className="fw-semibold text-body">POS Master</span>
      </div>
      <nav className="footer-links">
        <a href="#about">About</a>
        <a href="#support">Support</a>
        <a href="#pricing">Pricing</a>
      </nav>
    </footer>
  );
}
