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
    title: "Building Services",
    links: [
      { label: "Air Conditioning Design & Installation", href: "/services#air-conditioning" },
      { label: "Electrical & High Voltage Installation", href: "/services/electrical-installation" },
      { label: "Plumbing Systems Design & Installation", href: "/services/plumbing-installation" },
      { label: "Facility Management", href: "/services#facility-management" },
      { label: "Mechanical Installation", href: "/services/mechanical-installation" }
    ]
  },
  {
    title: "Industrial & Plant Services",
    links: [
      { label: "Instrumentation Services", href: "/services" },
      { label: "Industrial Maintenance and Plant Services", href: "/services" },
      { label: "Fabrication and Structural Works", href: "/services" }
    ]
  },
  {
    title: "Construction & EPC",
    links: [
      { label: "Civil Construction and MEP Works", href: "/services" },
      { label: "Engineering, Procurement and Construction (EPC)", href: "/services" }
    ]
  }
];

const policyMenu: MenuSectionData[] = [
  {
    title: "Our policy",
    links: [
      { label: "Environmental Policy", href: "/policy/environmental-policy" },
      { label: "Health, Safety & Environment", href: "/policy/health-safety-environment" },
      { label: "Quality Assurance", href: "/policy/quality" },
      { label: "Human Rights Policy", href: "/policy/human-rights" }
    ]
  }
];

const careersMenu: MenuSectionData[] = [
  {
    title: "Careers",
    links: [
      { label: "Working with Us", href: "/careers#opportunities" },
      { label: "Our People & Teams", href: "/careers#teams" },
      { label: "Professional Development", href: "/careers#development" }
    ]
  }
];

interface MobileNavItem {
  id: string;
  label: string;
  href: string;
  children?: SubLink[];
}


interface MobileUtilityLink {
  label: string;
  href: string;
  icon: "phone" | "mail" | "laptop";
  isExternal?: boolean;
}

const mobileNavItems: MobileNavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "company", label: "Our Company", href: "/about", children: companyMenu[0].links },
  { id: "services", label: "Services", href: "/services", children: servicesMenu.flatMap((section) => section.links) },
  { id: "policy", label: "Policy", href: "/policy", children: policyMenu[0].links },
  { id: "portfolio", label: "Portfolio", href: "/projects" },
  { id: "careers", label: "Careers", href: "/careers", children: careersMenu[0].links },
  { id: "contact", label: "Contact Us", href: "/contact" }
];

const mobileUtilityLinks: MobileUtilityLink[] = [
  { label: "+234 803 545 7405", href: "tel:+2348035457405", icon: "phone", isExternal: true },
  { label: "info@kineticelectromechanic.com", href: "mailto:info@kineticelectromechanic.com", icon: "mail", isExternal: true },
  { label: "Clients websites", href: "/", icon: "laptop" }
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(null);
  const [desktopMenuDismissed, setDesktopMenuDismissed] = useState(false);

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

  useEffect(() => {
    if (!menuOpen) setExpandedMobileItem(null);
  }, [menuOpen]);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}${menuOpen ? " menu-open" : ""}`}>
      <Link className="brand" href="/" aria-label="Kinetic Electromechanic home">
        <img className="brand-logo" src="/logos/logo1.png" alt="Kinetic Electromechanic" />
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
        <nav
          className={`main-nav${desktopMenuDismissed ? " is-dismissed" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
          onClick={() => setDesktopMenuDismissed(true)}
          onFocusCapture={() => setDesktopMenuDismissed(false)}
          onPointerLeave={() => setDesktopMenuDismissed(false)}
        >
          <div className="company-nav-item" onPointerEnter={() => setDesktopMenuDismissed(false)}>
            <Link href="/about" className="company-nav-link">Our Company</Link>
            <MegaMenu sections={companyMenu} />
          </div>
          <div className="company-nav-item" onPointerEnter={() => setDesktopMenuDismissed(false)}>
            <Link href="/services" className="company-nav-link">Services</Link>
            <MegaMenu sections={servicesMenu} />
          </div>
          <div className="company-nav-item" onPointerEnter={() => setDesktopMenuDismissed(false)}>
            <Link href="/policy" className="company-nav-link">Policy</Link>
            <MegaMenu sections={policyMenu} />
          </div>
          <Link href="/projects">Portfolio</Link>
          <div className="company-nav-item" onPointerEnter={() => setDesktopMenuDismissed(false)}>
            <Link href="/careers" className="company-nav-link">Careers</Link>
            <MegaMenu sections={careersMenu} />
          </div>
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
            {mobileNavItems.map((item) => {
              const isExpanded = expandedMobileItem === item.id;
              const submenuId = `mobile-submenu-${item.id}`;

              return (
                <li key={item.id} className="mobile-panel-nav-item">
                  <div className="mobile-panel-nav-row">
                    <Link
                      href={item.href}
                      className="mobile-panel-nav-link"
                      onClick={() => setMenuOpen(false)}
                    >
                      <span>{item.label}</span>
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        className="mobile-panel-chevron-toggle"
                        aria-label={`${isExpanded ? "Collapse" : "Expand"} ${item.label} menu`}
                        aria-expanded={isExpanded}
                        aria-controls={submenuId}
                        onClick={() => setExpandedMobileItem(isExpanded ? null : item.id)}
                      >
                        <span className="mobile-panel-chevron" aria-hidden="true">
                          <ChevronRightIcon />
                        </span>
                      </button>
                    )}
                  </div>
                  {item.children && (
                    <ul id={submenuId} className="mobile-panel-subnav" hidden={!isExpanded}>
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Link href={child.href} onClick={() => setMenuOpen(false)}>
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Clean, authentic utility section */}
        {/* Utility section with actual icon files */}
        <div className="mobile-panel-utility">
          {mobileUtilityLinks.map((link) => {
            const iconSrc =
              link.icon === "phone"   ? "/icons/phone.png" :
              link.icon === "mail"    ? "/icons/mail.png" :
                                        "/icons/laptop.png";
            return link.isExternal ? (
              <a
                key={link.label}
                href={link.href}
                className="mobile-panel-utility-link"
              >
                <span className="mobile-panel-utility-icon" aria-hidden="true">
                  <img src={iconSrc} alt="" />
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
                  <img src={iconSrc} alt="" />
                </span>
                <span>{link.label}</span>
              </Link>
            );
          })}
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
