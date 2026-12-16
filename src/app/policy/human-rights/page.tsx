import { AnimatedHeading } from "@/components/ui/animated-heading";
import { SiteBreadcrumbs } from "@/components/ui/site-breadcrumbs";
import { RelatedPolicyCards } from "@/components/sections/related-policy-cards";

const humanRightsCommitments = [
  "Report transparently on corporate support and performance on human rights.",
  "Prohibit child labour, forced labour, human trafficking, discrimination, and harassment of our employees.",
  "Provide fair wages and benefits, compensate for overtime hours worked and freedom of association.",
  "Implement policies and processes to identify, prevent, mitigate, and remediate human rights risks and impacts.",
  "Engage openly and regularly with stakeholders on issues that impact human rights, including with affected or potentially affected rights holders or their legitimate representatives.",
  "Adopt business policies and practices that protect privacy and data security of Kinetic Electromechanic Nig Ltd customers.",
  "Contribute to global communities by promoting the benefits of increased connection and communication through the use of technologies that support freedom of expression, support diversity and employee engagement.",
  "Work with suppliers and partners to uphold these same values and implement similar policies and practices."
];

export default function HumanRightsPolicyPage() {
  return (
    <main className="human-rights-page">
      <SiteBreadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Our Policy", href: "/policy" },
          { label: "Human Rights Policy" }
        ]}
      />

      <section className="human-rights-hero" aria-labelledby="human-rights-title">
        <AnimatedHeading id="human-rights-title">Human Rights Policy</AnimatedHeading>
      </section>

      <article className="human-rights-content">
        <p>
          KINETIC ELECTROMECHANIC NIG LTD is committed to developing an organizational culture
          which implements a policy of support for the internationally recognized human rights
          contained within the Universal Declaration of Human Rights and seeks to avoid complicity
          in human rights abuses.
        </p>

        <p>
          We will make the following commitments to respect, support, and promote human rights.
        </p>

        <ul className="human-rights-commitments">
          {humanRightsCommitments.map((commitment) => (
            <li key={commitment}>{commitment}</li>
          ))}
        </ul>

      </article>
      <RelatedPolicyCards currentPolicy="human-rights" />
    </main>
  );
}
