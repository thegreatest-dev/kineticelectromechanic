"use client";

import { useEffect, useRef, useState } from "react";

interface ImageWithSkeletonProps {
  alt: string;
  className: string;
  loading?: "eager" | "lazy";
  src: string;
}

export function ImageWithSkeleton({
  alt,
  className,
  loading = "lazy",
  src
}: ImageWithSkeletonProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  useEffect(() => {
    const image = imageRef.current;
    if (!image?.complete) {
      setStatus("loading");
      return;
    }

    setStatus(image.naturalWidth > 0 ? "loaded" : "error");
  }, [src]);

  return (
    <div className={`image-with-skeleton ${className}`} data-image-state={status}>
      <img
        alt={alt}
        className="image-with-skeleton__img"
        decoding="async"
        loading={loading}
        onError={() => setStatus("error")}
        onLoad={() => setStatus("loaded")}
        ref={imageRef}
        src={src}
      />
      {status === "loading" && (
        <span className="image-with-skeleton__skeleton" aria-hidden="true" />
      )}
      {status === "error" && (
        <span className="image-with-skeleton__error" role="status">
          Image unavailable
        </span>
      )}
    </div>
  );
}
