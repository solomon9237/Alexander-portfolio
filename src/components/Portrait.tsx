import { useEffect, useRef, useState } from "react";
import { person } from "../content";
import { usePaths } from "../lib/root";
import { hasPortrait } from "../lib/site";

interface PortraitProps {
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}

/** Shows the real portrait, or the initials if the file is missing or fails to load. */
export function Portrait({ sizes, priority = false, className = "", imageClassName = "" }: PortraitProps) {
  const { file } = usePaths();
  const [failed, setFailed] = useState(!hasPortrait);
  const image = useRef<HTMLImageElement>(null);

  // The image can fail before React attaches onError.
  useEffect(() => {
    const el = image.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <div className={`overflow-hidden bg-raised ${className}`}>
      {failed ? (
        <div role="img" aria-label={person.portraitAlt} className="grid h-full w-full place-items-center bg-linear-to-br from-raised to-electric-deep">
          <span className="font-display text-7xl text-ink">AS</span>
        </div>
      ) : (
        <img
          ref={image}
          src={file("images/portrait-800.webp")}
          srcSet={[480, 800, 1088].map((w) => `${file(`images/portrait-${w}.webp`)} ${w}w`).join(", ")}
          sizes={sizes}
          width={1088}
          height={1352}
          alt={person.portraitAlt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imageClassName}`}
        />
      )}
    </div>
  );
}
