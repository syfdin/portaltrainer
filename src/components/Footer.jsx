import { siteConfig } from '../data/links';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__copyright">
          © {year} <span>{siteConfig.brand}</span> · {siteConfig.department}.
          Hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}
