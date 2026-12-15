import Link from "next/link";
import { ImageWithSkeleton } from "@/components/ui/image-with-skeleton";
import {
  getProjects,
  getProjectsByCategory,
  type ProjectCategory
} from "@/sanity/lib/projects";

const categories: { label: string; value: ProjectCategory }[] = [
  { label: "HVAC & Air Conditioning", value: "hvac" },
  { label: "Electrical Engineering", value: "electrical" },
  { label: "Mechanical Installation", value: "mechanical" },
  { label: "Plumbing & Piping", value: "plumbing" },
  { label: "Facility Management", value: "facility" },
  { label: "Other", value: "other" }
];

function isProjectCategory(value: string | string[] | undefined): value is ProjectCategory {
  return typeof value === "string" && categories.some((category) => category.value === value);
}

export default async function ProjectsPage({
  searchParams
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category: categoryParam } = await searchParams;
  const selectedCategory = isProjectCategory(categoryParam) ? categoryParam : undefined;
  const projects = selectedCategory
    ? await getProjectsByCategory(selectedCategory)
    : await getProjects();

  return (
    <main className="portfolio-page">
      <header className="portfolio-heading">
        <h1>Project Gallery</h1>
        <Link className="portfolio-contact-link" href="/contact">
          Contact Us
        </Link>
      </header>

      <div className="portfolio-intro">
        <p>
          Explore projects delivered by Kinetic Electromechanical, providing reliable engineering
          solutions for commercial, industrial, and public facilities.
        </p>
        <p>Browse our project gallery to see the range of work we deliver for our clients.</p>
      </div>

      <nav className="portfolio-filters" aria-label="Filter projects by category">
        <Link
          className={`portfolio-filter${selectedCategory ? "" : " is-active"}`}
          href="/projects"
          aria-current={selectedCategory ? undefined : "page"}
        >
          Show all
        </Link>
        {categories.map((category) => (
          <Link
            className={`portfolio-filter${selectedCategory === category.value ? " is-active" : ""}`}
            href={`/projects?category=${category.value}`}
            aria-current={selectedCategory === category.value ? "page" : undefined}
            key={category.value}
          >
            {category.label}
          </Link>
        ))}
      </nav>

      {projects.length > 0 ? (
        <section className="portfolio-grid" aria-label="Projects">
          {projects.map((project) => {
            const imageUrl = project.coverImage?.asset?.url;
            const categoryLabel =
              categories.find((category) => category.value === project.category)?.label ?? "Project";

            return (
              <Link
                className="portfolio-card"
                href={`/projects/${encodeURIComponent(project.slug)}`}
                key={project._id}
              >
                {imageUrl ? (
                  <ImageWithSkeleton
                    className="portfolio-card-image"
                    alt={project.coverImage?.alt || project.title}
                    src={imageUrl}
                  />
                ) : (
                  <div className="portfolio-card-image portfolio-card-image-empty" aria-hidden="true" />
                )}
                <div className="portfolio-card-overlay">
                  <span className="portfolio-card-category">{categoryLabel}</span>
                  <h2>{project.title}</h2>
                  {project.location && <p>{project.location}</p>}
                </div>
              </Link>
            );
          })}
        </section>
      ) : (
        <p className="portfolio-empty-state">
          {selectedCategory
            ? "There are no published projects in this category yet."
            : "No published projects are available yet."}
        </p>
      )}
    </main>
  );
}
