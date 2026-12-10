import { useId } from 'react';
import { Link } from 'react-router-dom';
import './footer.css';

const COLUMNS = [
  {
    title: 'Marketing',
    links: [
      { label: 'GEO services', to: '/solutions/geo' },
      { label: 'AEO services', to: '/solutions/aeo' },
      { label: 'SEO services', to: '/solutions/seo' },
      { label: 'Content marketing', to: '/solutions/content-marketing' },
    ],
  },
  {
    title: 'Technology',
    links: [
      { label: 'AI automation', to: '/solutions/ai-automations' },
      { label: 'Full stack development', to: '/solutions/full-stack' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', to: '/about' },
      { label: 'Case studies', to: '/case-studies' },
      { label: 'Blog / Insights', to: '/blogs' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'info@myaibo.in', href: 'mailto:info@myaibo.in' },
      { label: 'LinkedIn', href: 'https://in.linkedin.com/company/myaibo' },
      { label: 'YouTube', href: 'https://www.youtube.com/@my-aibo' },
      { label: 'Instagram', href: 'https://www.instagram.com/my_aibo/' },
      { label: 'X', href: 'https://x.com/my_aibo2' },
    ],
  },
];

const OFFICES = [
  { country: 'India', address: 'ECC Road, Whitefield, Bengaluru - 560066' },
  { country: 'Czech Republic', address: 'Na Babě, Dejvice, Praha - 16000' },
  { country: 'USA', address: 'Peachtree Industrial Blvd, Duluth, GA 30097' },
];

export default function Footer() {
  const subId = `sub-${useId().replace(/:/g, '')}`;
  return (
    <footer className="site-foot">
      <div className="sf-wrap">
        <div className="sf-row">
          <div className="f-brand">
            <Link to="/" aria-label="MyAibo home">
              <img src="/myaibo-logo-white-wide.png" alt="MyAibo" width={256} height={72} loading="lazy" />
            </Link>
            <p>A boutique agency building custom AI workforces and comprehensive marketing solutions. Engineered for growth.</p>
            <div className="sub">
              <label htmlFor={subId}>Email address</label>
              <div className="sub-row">
                <input id={subId} type="email" placeholder="you@company.com" />
                <button type="button">Subscribe</button>
              </div>
            </div>
          </div>
          {COLUMNS.map((col) => (
            <nav className="f-col" aria-label={col.title} key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.to ? (
                      <Link to={l.to}>{l.label}</Link>
                    ) : l.href.startsWith('mailto:') ? (
                      <a href={l.href}>{l.label}</a>
                    ) : (
                      <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="sf-row offices">
          <h4>Our offices</h4>
          {OFFICES.map((o) => (
            <p className="office" key={o.country}><b>{o.country}</b><span>{o.address}</span></p>
          ))}
        </div>
        <p className="legal">© 2025 Hillsa Ventures Pvt Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
}
