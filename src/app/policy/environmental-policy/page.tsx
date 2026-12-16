import { AnimatedHeading } from "@/components/ui/animated-heading";
import { SiteBreadcrumbs } from "@/components/ui/site-breadcrumbs";
import { RelatedPolicyCards } from "@/components/sections/related-policy-cards";

const environmentalCommitments = [
  {
    title: "Compliance",
    description:
      "We will adhere to all applicable environmental laws, regulations, and ISO 14001:2015 requirements, striving to exceed them when possible."
  },
  {
    title: "Carbon Footprint Reduction",
    description:
      "We are committed to implementing strategies to reduce greenhouse gas emissions, focusing on energy efficiency and renewable energy sources."
  },
  {
    title: "Pollution Prevention",
    description:
      "We will minimize emissions, discharges, and waste through cleaner technologies and sustainable practices."
  },
  {
    title: "Resource Efficiency",
    description:
      "We will optimize the use of energy, water, and materials, promoting recycling and renewable resources."
  },
  {
    title: "Continuous Improvement",
    description:
      "We will establish, monitor, and review environmental and carbon reduction objectives, ensuring alignment with ISO 14001:2015 for continual improvement."
  },
  {
    title: "Risk Management",
    description:
      "We will identify and manage environmental risks and opportunities to enhance environmental performance."
  },
  {
    title: "Employee Engagement",
    description:
      "We will educate and involve employees in reducing our carbon footprint and participating in environmental initiatives."
  },
  {
    title: "Stakeholder Collaboration",
    description:
      "We are committed to working with clients, suppliers, and partners who share our commitment to sustainability and ISO 14001:2015 principles."
  },
  {
    title: "Community Involvement",
    description:
      "We will support environmental initiatives that benefit local communities and contribute to a lower carbon footprint."
  }
];

export default function EnvironmentalPolicyPage() {
  return (
    <main className="environmental-page">
      <SiteBreadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Our Policy", href: "/policy" },
          { label: "Environmental Policy" }
        ]}
      />

      <section className="environmental-hero" aria-labelledby="environmental-title">
        <AnimatedHeading id="environmental-title">Environmental Policy</AnimatedHeading>
      </section>

      <article className="environmental-content">
        <p>
          At <strong>KINETIC ELECTROMECHANIC NIG. LTD.</strong>, we are committed to conducting our
          business in a manner that respects and protects the environment. Our goal is to minimize
          our environmental impact and promote sustainability in line with ISO 14001:2015 standards,
          ensuring that our operations contribute positively to the communities in which we operate.
        </p>

        <section className="environmental-commitments" aria-labelledby="environmental-commitments-title">
          <h2 id="environmental-commitments-title">Our Commitment:</h2>
          <ul>
            {environmentalCommitments.map((commitment) => (
              <li key={commitment.title}>
                <strong>{commitment.title}:</strong> {commitment.description}
              </li>
            ))}
          </ul>
        </section>

        <p>
          By integrating environmental considerations into our decision-making processes,{" "}
          <strong>KINETIC ELECTROMECHANIC NIG. LTD.</strong> aims to create a sustainable future for
          our company, our stakeholders, and the planet.
        </p>
      </article>
      <RelatedPolicyCards currentPolicy="environmental-policy" />
    </main>
  );
}
