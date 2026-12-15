
import '../styles/footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <a href="#home" className="footer-logo">G.</a>
          <p>Creating, learning and exploring.</p>
        </div>

        <div className="footer-links">
          <a href="#designs">Designs</a>
          <a href="#development">Development</a>
          <a href="#blog">Blog</a>
          <a href="#contact">Contact</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Gülperi. All rights reserved.</p>
        <p>Made with creativity & code ♡</p>
      </div>
    </footer>
  );
}

export default Footer;
