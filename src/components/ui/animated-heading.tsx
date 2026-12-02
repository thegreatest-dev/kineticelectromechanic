import { Fragment } from "react";

interface AnimatedHeadingProps {
  children: string;
  id: string;
}

export function AnimatedHeading({ children, id }: AnimatedHeadingProps) {
  const words = children.trim().split(/\s+/);

  return (
    <h1 id={id} aria-label={children}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span
            aria-hidden="true"
            className="hero-title-word"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {word}
          </span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </h1>
  );
}
