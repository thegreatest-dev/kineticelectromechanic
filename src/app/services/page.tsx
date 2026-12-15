import Link from "next/link";
import { ImageWithSkeleton } from "@/components/ui/image-with-skeleton";

const servicesList = [
  {
    id: "air-conditioning",
    name: "Air Conditioning Design & Installation",
    description:
      "Design, installation and maintenance of VRF, chiller and DX systems for residential, commercial and public facilities. Air-conditioning services include VRF systems, chillers, split and mini central systems, and services and maintenance.",
    image: "https://images.unsplash.com/photo-1631545806609-4b9c9b8f3c7c?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "electrical",
    name: "Electrical & High Voltage Installation",
    description:
      "Kinetic prides itself on being at the forefront of the design and installation of MV, LV, ELV and instrumentation systems. Our expert design, installation and service team evaluates, plans and executes projects tailored to each client’s needs. We focus on delivering value and reliable electrical equipment manufactured by leading companies.",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=85",
    href: "/services/electrical-installation"
  },
  {
    id: "plumbing",
    name: "Plumbing Systems Design & Installation",
    description:
      "Plumbing design and installation, including firefighting pump systems for safer buildings. We provide comprehensive water distribution, drainage, sanitary reticulation, water treatment, and borehole infrastructure for commercial and residential developments.",
    image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1200&q=85",
    href: "/services/plumbing-installation"
  },
  {
    id: "facility-management",
    name: "Facility Management",
    description:
      "Kinetic Electromechanic offers overall facility management for commercial, residential and industrial facilities. We work closely with our clients to achieve set goals and provide satisfaction, with well-trained staff and standby technicians available for emergencies while emphasizing quality, HSE and customer satisfaction.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "mechanical",
    name: "Mechanical Installation",
    description:
      "Kinetic purchases plumbing and mechanical materials directly from leading manufacturers worldwide, reducing costs while ensuring the use of cutting-edge materials. Our expertise includes firefighting equipment, automatic and manual fire protection solutions, process piping, and heavy equipment handling.",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=85",
    href: "/services/mechanical-installation"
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

      <section className="services-cards-section" aria-labelledby="services-list-title">
        <h2 id="services-list-title" className="visually-hidden">Our Core Services</h2>
        <div className="services-cards-list">
          {servicesList.map((service) => (
            <article className="service-row-card" id={service.id} key={service.id}>
              <ImageWithSkeleton
                className="service-row-image"
                alt={service.name}
                loading="lazy"
                src={service.image}
              />
              <div className="service-row-content">
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <Link className="service-row-link" href={service.href ?? "/contact"}>
                  <span className="link-arrow" aria-hidden="true">▶</span>
                  <span>Learn more</span>
                </Link>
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
