import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectImageGallery } from "@/components/projects/project-image-gallery";
import { getProjectBySlug, type ProjectCategory } from "@/sanity/lib/projects";

const categoryLabels: Record<ProjectCategory, string> = {
  hvac: "HVAC & Air Conditioning",
  electrical: "Electrical Engineering",
  mechanical: "Mechanical Installation",
  plumbing: "Plumbing & Piping",
  facility: "Facility Management",
  other: "Other"
};

export default async function ProjectDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const images = [project.coverImage, ...(project.gallery ?? [])]
    .flatMap((image) => {
      const src = image?.asset?.url;
      return src ? [{ src, alt: image.alt || project.title }] : [];
    })
    .filter((image, index, allImages) =>
      allImages.findIndex((candidate) => candidate.src === image.src) === index
    );

  return (
    <main className="project-detail-page">
      <header className="project-detail-heading">
        <h1>{project.title}</h1>
      </header>

      <ProjectImageGallery images={images} title={project.title} />

      <section
        className={`project-detail-content${project.description ? "" : " has-no-description"}`}
        aria-label="Project details"
      >
        <dl className="project-metadata">
          {project.location && (
            <div>
              <dt>Location</dt>
              <dd>{project.location}</dd>
            </div>
          )}
          <div>
            <dt>Category</dt>
            <dd>{categoryLabels[project.category]}</dd>
          </div>
          {project.projectDate && (
            <div>
              <dt>Project Date</dt>
              <dd>
                {new Intl.DateTimeFormat("en", {
                  dateStyle: "long",
                  timeZone: "UTC"
                }).format(new Date(project.projectDate))}
              </dd>
            </div>
          )}
          {project.status && (
            <div>
              <dt>Status</dt>
              <dd>{project.status === "completed" ? "Completed" : "Ongoing"}</dd>
            </div>
          )}
        </dl>

        {project.description && (
          <article className="project-description">
            <h2>Project Overview</h2>
            <p>{project.description}</p>
          </article>
        )}
      </section>

      <Link className="project-detail-back-link" href="/projects">
        Back to project gallery
      </Link>
    </main>
  );
}
