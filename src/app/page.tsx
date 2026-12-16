import { CompanyOverviewSection } from "@/components/sections/company-overview-section";
import { CoreServicesSection } from "@/components/sections/core-services-section";
import { HeroSection } from "@/components/sections/hero-section";
import { TrustedPartnersSection } from "@/components/sections/trusted-partners-section";
import { getProjects } from "@/sanity/lib/projects";

export default async function HomePage() {
  const projects = await getProjects();
  const ncdmbProject = projects.find((project) => project.slug === "ncdmb-multilevel-carpark");
  const plumbingProject = projects.find(
    (project) => project.slug === "plumbing-systems-design-and-installation"
  );
  const plumbingFireImage = plumbingProject?.gallery?.find(
    (image) => image.caption === "Fire Fighting System" && image.asset?.url
  );
  const heroSlides = [
    { project: ncdmbProject, image: ncdmbProject?.coverImage },
    { project: plumbingProject, image: plumbingProject?.coverImage },
    { project: plumbingProject, image: plumbingFireImage }
  ].flatMap(({ project, image }) => {
    const src = image?.asset?.url;
    return project && src
      ? [{ src, alt: image.alt || image.caption || project.title }]
      : [];
  });

  if (heroSlides.length !== 3) {
    throw new Error("The homepage slideshow requires published NCDMB and plumbing project images.");
  }

  return (
    <main>
      <HeroSection slides={heroSlides} />
      <CompanyOverviewSection />
      <CoreServicesSection />
      <TrustedPartnersSection />
    </main>
  );
}
