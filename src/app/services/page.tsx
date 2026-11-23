import Link from "next/link";

const servicesList = [
  {
    id: "air-conditioning",
    name: "Air Conditioning Design & Installation",
    tagline: "HVAC & Thermal Comfort Engineering",
    description:
      "Design, installation, and lifecycle maintenance of VRF, central chiller, and package DX systems for commercial complexes, healthcare facilities, and residential estates. We engineer energy-efficient climate control systems tailored to tropical operating conditions.",
    image: "https://images.unsplash.com/photo-1631545806609-4b9c9b8f3c7c?auto=format&fit=crop&w=1200&q=85",
    features: [
      "VRF & Central Chiller Plants",
      "Precision Ductwork & Air Balancing",
      "Mini-Split & Multi-Split Solutions",
      "Routine & Emergency Maintenance"
    ]
  },
  {
    id: "electrical",
    name: "Electrical & High Voltage Installation",
    tagline: "Power Infrastructure & Automation",
    description:
      "Kinetic is at the forefront of the design and installation of Medium Voltage (MV), Low Voltage (LV), Extra Low Voltage (ELV), and industrial instrumentation systems. Our team evaluates, plans, and commissions power systems built with equipment from leading global manufacturers.",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=85",
    features: [
      "MV/LV Substations & Transformers",
      "Switchgear & Distribution Panels",
      "ELV, BMS & Access Control Systems",
      "Surge Protection & Earthing Networks"
    ]
  },
  {
    id: "plumbing",
    name: "Plumbing Systems Design & Installation",
    tagline: "Hydraulic Engineering & Sanitation",
    description:
      "End-to-end water supply, treatment, and drainage systems engineering. From borehole extraction and water filtration to sanitary distribution and wastewater reticulation, we ensure sustainable and hygienic water infrastructure for all building scales.",
    image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1200&q=85",
    features: [
      "Potable Water Treatment & Storage",
      "Soil, Waste & Stormwater Reticulation",
      "Sanitary Fixture Installation & Testing",
      "Sewage Treatment Plants (STP)"
    ]
  },
  {
    id: "facility-management",
    name: "Facility Management",
    tagline: "Lifecycle Upkeep & Asset Preservation",
    description:
      "Comprehensive facility management solutions for corporate headquarters, industrial plants, and premium residential properties. We deploy trained maintenance staff and 24/7 standby emergency technicians, keeping critical electro-mechanical infrastructure operating at peak reliability.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    features: [
      "24/7 Standby Emergency Teams",
      "Planned Preventive Maintenance (PPM)",
      "Energy Efficiency & Power Auditing",
      "Regulatory Compliance & Safety Audits"
    ]
  },
  {
    id: "mechanical",
    name: "Mechanical Installation & Fire Protection",
    tagline: "Heavy Industrial Rigging & Fire Safety",
    description:
      "Specialized mechanical installation, equipment rigging, and certified automatic/manual fire protection systems. Sourcing directly from reputable global manufacturers, we install robust sprinkler systems, fire hydrants, pump stations, and industrial process piping.",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=85",
    features: [
      "Automatic Sprinklers & Standpipe Systems",
      "FM200 & Gas Clean Agent Suppression",
      "Industrial Process Piping & Valves",
      "Heavy Equipment Rigging & Alignment"
    ]
  }
];

export default function ServicesPage() {
  return (
    <main className="services-page">
      <div className="services-breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">&gt;</span>
        <span>Our products and services</span>
      </div>

      <section className="services-hero" aria-labelledby="services-title">
        <div className="services-hero-title">
          <h1 id="services-title">Our products and services</h1>
        </div>
      </section>

      <div className="services-intro">
        <p>
          KINETIC ELECTROMECHANIC provides a comprehensive service ranging from inspection, design,
          planning, procurement, installation, commissioning of projects and maintenance of residential
          and industrial facilities. We focus on providing value-added services to our customers by creating
          a successful partnership with them throughout the construction and installation process thereby
          deliver best cost effective services at all times.
        </p>
      </div>

      <section className="services-grid-section" aria-labelledby="services-offerings-heading">
        <div className="services-section-header">
          <p className="services-section-eyebrow">Expertise &amp; Capabilities</p>
          <h2 id="services-offerings-heading">Comprehensive Engineering Solutions</h2>
        </div>

        <div className="services-cards-stack">
          {servicesList.map((service, index) => (
            <article className="service-card-item" id={service.id} key={service.id}>
              <div
                className="service-card-image"
                role="img"
                aria-label={service.name}
                style={{ backgroundImage: `url("${service.image}")` }}
              >
                <span className="service-number-badge">0{index + 1}</span>
              </div>
              <div className="service-card-content">
                <span className="service-card-tagline">{service.tagline}</span>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <div className="service-feature-chips">
                  {service.features.map((feature) => (
                    <span className="feature-chip" key={feature}>
                      <span className="chip-bullet" aria-hidden="true">✓</span>
                      {feature}
                    </span>
                  ))}
                </div>
                <div className="service-card-actions">
                  <Link className="service-cta-btn" href="/contact">
                    Request Consultation
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="services-cta-banner" aria-labelledby="services-cta-title">
        <div className="services-cta-inner">
          <h2 id="services-cta-title">Ready to Discuss Your Project Requirements?</h2>
          <p>
            Connect with our engineering specialists today for expert consultations, technical evaluations,
            and competitive project estimates.
          </p>
          <Link className="services-cta-primary" href="/contact">
            Get in Touch With Our Team
          </Link>
        </div>
      </section>
    </main>
  );
}
