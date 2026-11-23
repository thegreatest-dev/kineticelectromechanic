"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface SubLink {
  label: string;
  href: string;
}

interface MenuSectionData {
  title: string;
  links: SubLink[];
}

const companyMenu: MenuSectionData[] = [
  {
    title: "Our company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Identity & Profile", href: "/about/identity" }
    ]
  }
];

const servicesMenu: MenuSectionData[] = [
  {
    title: "Our services",
    links: [
      { label: "Air Conditioning Design & Installation", href: "/services#air-conditioning" },
      { label: "Electrical & High Voltage Installation", href: "/services#electrical" },
      { label: "Plumbing Systems Design & Installation", href: "/services#plumbing" },
      { label: "Facility Management", href: "/services#facility-management" },
      { label: "Mechanical Installation", href: "/services#mechanical" }
    ]
  }
];

const policyMenu: MenuSectionData[] = [
  {
    title: "Our policy",
    links: [
      { label: "Sustainability", href: "/policy#sustainability" },
      { label: "Health, Safety & Environment", href: "/policy/health-safety-environment" },
      { label: "Quality Assurance", href: "/policy/quality" },
      { label: "Community & Stakeholders", href: "/policy#community" }
    ]
  }
];

const careersMenu: MenuSectionData[] = [
  {
    title: "Careers",
    links: [
      { label: "Working with Us", href: "/contact" },
      { label: "Our People & Teams", href: "/about" },
      { label: "Professional Development", href: "/about/identity" }
    ]
  }
];

interface MobileNavItem {
  label: string;
  href: string;
  hasChevron?: boolean;
}

interface MobileUtilityLink {
  label: string;
  href: string;
  icon: "phone" | "envelope" | "globe";
  isExternal?: boolean;
}

// Clean, verified menu links strictly matching the project's actual routes
const mobileNavItems: MobileNavItem[] = [
  { label: "Home", href: "/", hasChevron: false },
  { label: "Our Company", href: "/about", hasChevron: true },
  { label: "Our Identity", href: "/about/identity", hasChevron: true },
  { label: "Services", href: "/services", hasChevron: true },
  { label: "Policy", href: "/policy", hasChevron: true },
  { label: "Portfolio", href: "/projects", hasChevron: true },
  { label: "Contact Us", href: "/contact", hasChevron: false }
];

const mobileUtilityLinks: MobileUtilityLink[] = [
  { label: "+234 803 545 7405", href: "tel:+2348035457405", icon: "phone", isExternal: true },
  { label: "info@kineticelectromechanic.com", href: "mailto:info@kineticelectromechanic.com", icon: "envelope", isExternal: true },
  { label: "Port Harcourt, Nigeria", href: "/about/identity", icon: "globe" }
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}${menuOpen ? " menu-open" : ""}`}>
      <Link className="brand" href="/" aria-label="Kinetic Electromechanical home">
        <img className="brand-logo" src="/logos/logo1.png" alt="Kinetic Electromechanical" />
      </Link>

      {/* Mobile top-right actions: search + hamburger toggle */}
      <div className="mobile-header-actions">
        <button type="button" className="mobile-search" aria-label="Search">
          <MobileSearchIcon />
        </button>
        <button
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>

      {/* Desktop nav */}
      <div className="header-content">
        <nav className="main-nav" id="primary-navigation" aria-label="Main navigation">
          <div className="company-nav-item">
            <Link href="/about" className="company-nav-link">Our Company</Link>
            <MegaMenu sections={companyMenu} />
          </div>
          <div className="company-nav-item">
            <Link href="/services" className="company-nav-link">Services</Link>
            <MegaMenu sections={servicesMenu} />
          </div>
          <div className="company-nav-item">
            <Link href="/policy" className="company-nav-link">Policy</Link>
            <MegaMenu sections={policyMenu} />
          </div>
          <Link href="/projects">Portfolio</Link>
          <div className="company-nav-item">
            <Link href="/contact" className="company-nav-link">Careers</Link>
            <MegaMenu sections={careersMenu} />
          </div>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="utility-nav">
          <Link className="client-link" href="/contact">
            Contact Us
          </Link>
        </div>
      </div>

      {/* Mobile nav panel drawer (matches reference image layout & clean links) */}
      <div
        id="mobile-nav-panel"
        className={`mobile-nav-panel${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        {/* Panel top bar: search + bordered square close button */}
        <div className="mobile-nav-panel-top">
          <button type="button" className="mobile-panel-search" aria-label="Search">
            <MobileSearchIcon />
          </button>
          <button
            type="button"
            className="mobile-panel-close"
            aria-label="Close navigation"
            onClick={() => setMenuOpen(false)}
          >
            <MobileCloseIcon />
          </button>
        </div>

        {/* Primary nav links — only valid routes */}
        <nav className="mobile-panel-nav" aria-label="Mobile navigation">
          <ul>
            {mobileNavItems.map((item) => (
              <li key={item.label} className="mobile-panel-nav-item">
                <Link
                  href={item.href}
                  className="mobile-panel-nav-link"
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{item.label}</span>
                </Link>
                {item.hasChevron && (
                  <span className="mobile-panel-chevron" aria-hidden="true">
                    <ChevronRightIcon />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Clean, authentic utility section */}
        <div className="mobile-panel-utility">
          {mobileUtilityLinks.map((link) =>
            link.isExternal ? (
              <a
                key={link.label}
                href={link.href}
                className="mobile-panel-utility-link"
              >
                <span className="mobile-panel-utility-icon" aria-hidden="true">
                  {link.icon === "phone" && <PhoneOutlineIcon />}
                  {link.icon === "envelope" && <EnvelopeIcon />}
                  {link.icon === "globe" && <GlobeIcon />}
                </span>
                <span>{link.label}</span>
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="mobile-panel-utility-link"
                onClick={() => setMenuOpen(false)}
              >
                <span className="mobile-panel-utility-icon" aria-hidden="true">
                  {link.icon === "phone" && <PhoneOutlineIcon />}
                  {link.icon === "envelope" && <EnvelopeIcon />}
                  {link.icon === "globe" && <GlobeIcon />}
                </span>
                <span>{link.label}</span>
              </Link>
            )
          )}
          <div className="mobile-panel-language">
            <span>Nigeria (EN)</span>
            <span className="mobile-panel-chevron" aria-hidden="true">
              <ChevronRightIcon />
            </span>
          </div>
        </div>
      </div>

      {/* Backdrop */}
      {menuOpen && (
        <div
          className="mobile-nav-backdrop"
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </header>
  );
}

function MegaMenu({ sections }: { sections: MenuSectionData[] }) {
  return (
    <div className="company-menu" role="menu">
      {sections.map((section) => (
        <div className="company-menu-column" key={section.title}>
          <MenuSection {...section} />
        </div>
      ))}
    </div>
  );
}

function MenuSection({
  title,
  links
}: {
  title: string;
  links: SubLink[];
}) {
  return (
    <section className="company-menu-section">
      <h2>{title}</h2>
      <MenuLinks links={links} />
    </section>
  );
}

function MenuLinks({ links }: { links: SubLink[] }) {
  return (
    <ul>
      {links.map((link) => (
        <li key={link.label}>
          <Link href={link.href} role="menuitem">
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// SVG icons matching the reference design in red/orange
function MobileSearchIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.2" />
      <line x1="16.5" y1="16.5" x2="21" y2="21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function MobileCloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <line x1="3" y1="3" x2="15" y2="15" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="15" y1="3" x2="3" y2="15" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="8" height="14" viewBox="0 0 8 14" fill="none" aria-hidden="true">
      <path d="M1.5 1.5L6.5 7L1.5 12.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneOutlineIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3.5 3h3l1.8 4.2-1.8 1.8c1.3 2.7 3.2 4.6 5.9 5.9l1.8-1.8 4.2 1.8v3c0 0.8-.7 1.5-1.5 1.5C8.8 19.4 1 11.6 1.4 3.5c0-.8.7-1.5 1.5-1.5h.6Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function EnvelopeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2" y="4" width="16" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <polyline points="2.5,5 10,11 17.5,5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.8" />
      <ellipse cx="10" cy="10" rx="3.5" ry="8" stroke="currentColor" strokeWidth="1.8" />
      <line x1="2.5" y1="7" x2="17.5" y2="7" stroke="currentColor" strokeWidth="1.8" />
      <line x1="2.5" y1="13" x2="17.5" y2="13" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
