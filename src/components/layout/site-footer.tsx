import Link from "next/link";

interface FooterLinkItem {
  label: string;
  href: string;
}

const quickLinks: FooterLinkItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Our Identity", href: "/about/identity" },
  { label: "Our Services", href: "/services" },
  { label: "Our Policy", href: "/policy" },
  { label: "Project Portfolio", href: "/projects" },
  { label: "Contact Us", href: "/contact" }
];

const coreServices: FooterLinkItem[] = [
  { label: "Air Conditioning Design & Installation", href: "/services#air-conditioning" },
  { label: "Electrical & High Voltage Installation", href: "/services/electrical-installation" },
  { label: "Plumbing Systems & Fire Fighting", href: "/services/plumbing-installation" },
  { label: "Facility Management", href: "/services#facility-management" },
  { label: "Mechanical Installation", href: "/services/mechanical-installation" }
];

const specialistServices: FooterLinkItem[] = [
  { label: "HVAC & VRF Systems", href: "/services#air-conditioning" },
  { label: "MV, LV & ELV Infrastructure", href: "/services/electrical-installation" },
  { label: "Fire Protection & Pump Stations", href: "/services#plumbing" },
  { label: "Value Engineering & Audits", href: "/about/identity" },
  { label: "Commercial Facility Maintenance", href: "/services#facility-management" }
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <section className="footer-column footer-contact">
          <h2>Contact Us</h2>
          <address>
            <p><img className="footer-icon" src="/icons/location.png" alt="" aria-hidden="true" /><span>16B Estate Road, Bons Avenue, Rumuogba, Port Harcourt, Rivers State, Nigeria</span></p>
            <p><img className="footer-icon" src="/icons/phone.png" alt="" aria-hidden="true" /><span>Phone: <a href="tel:+2348035457405">+234 803 545 7405</a></span></p>
            <p>
              <img className="footer-icon" src="/icons/mail.png" alt="" aria-hidden="true" />
              <span>
                Contact: <a href="mailto:info@kineticelectromechanic.com">info@kineticelectromechanic.com</a><br />
                Customer Service: <a href="mailto:customerservice@kineticelectromechanic.com">customerservice@kineticelectromechanic.com</a><br />
                Careers: <a href="mailto:careers@kineticelectromechanic.com">careers@kineticelectromechanic.com</a>
              </span>
            </p>
          </address>
          <div className="footer-socials" aria-label="Social media">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><img src="/icons/facebook.png" alt="" /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><img src="/icons/twitter.png" alt="" /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><img src="/icons/linkedin.png" alt="" /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><img src="/icons/instagram.png" alt="" /></a>
          </div>
        </section>
        <FooterLinks title="Quick Links" links={quickLinks} />
        <FooterLinks title="Core Services" links={coreServices} />
        <FooterLinks title="Specialist Solutions" links={specialistServices} />
      </div>
      <div className="footer-bottom">
        <p>© 2026 Kinetic Electromechanical. All rights reserved.</p>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links }: { title: string; links: FooterLinkItem[] }) {
  return (
    <section className="footer-column">
      <h2>{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
