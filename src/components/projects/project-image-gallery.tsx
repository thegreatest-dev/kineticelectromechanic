"use client";

import { useState } from "react";
import { ImageWithSkeleton } from "@/components/ui/image-with-skeleton";

interface ProjectGalleryImage {
  src: string;
  alt: string;
}

interface ProjectImageGalleryProps {
  images: ProjectGalleryImage[];
  title: string;
}

export function ProjectImageGallery({ images, title }: ProjectImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div className="project-image-empty" role="img" aria-label={`No images available for ${title}`}>
        Project images unavailable
      </div>
    );
  }

  const activeImage = images[activeIndex];
  const showControls = images.length > 1;

  return (
    <section className="project-image-gallery" aria-label={`${title} image gallery`}>
      <div className="project-image-stage">
        <ImageWithSkeleton
          className="project-main-image"
          alt={activeImage.alt}
          loading="eager"
          src={activeImage.src}
        />
        {showControls && (
          <>
            <button
              className="project-image-control project-image-previous"
              type="button"
              aria-label="Show previous project image"
              onClick={() => setActiveIndex((index) => (index - 1 + images.length) % images.length)}
            >
              <span aria-hidden="true">‹</span>
            </button>
            <button
              className="project-image-control project-image-next"
              type="button"
              aria-label="Show next project image"
              onClick={() => setActiveIndex((index) => (index + 1) % images.length)}
            >
              <span aria-hidden="true">›</span>
            </button>
          </>
        )}
      </div>

      {showControls && (
        <div className="project-image-thumbnails" aria-label="Choose a project image">
          {images.map((image, index) => (
            <button
              className={`project-image-thumbnail${index === activeIndex ? " is-active" : ""}`}
              type="button"
              aria-label={`Show image ${index + 1} of ${images.length}: ${image.alt}`}
              aria-pressed={index === activeIndex}
              key={`${image.src}-${index}`}
              onClick={() => setActiveIndex(index)}
            >
              <ImageWithSkeleton
                className="project-thumbnail-image"
                alt=""
                src={image.src}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
