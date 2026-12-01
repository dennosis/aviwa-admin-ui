import { X } from "lucide-react";
import { useRef, useState } from "react";
import type { MouseEvent } from "react";

import styles from "./styles.module.scss";

interface FullScreenImageProps {
  src: string;
  alt?: string;
}
export function FullScreenImage({ src, alt }: FullScreenImageProps) {
  const [expanded, setExpanded] = useState(false);
  const backgroundRef = useRef<HTMLAnchorElement>(null);

  const thumbnailClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.stopPropagation();
    setExpanded(true);
  };

  const backgroundClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.stopPropagation();
    if (event.target !== backgroundRef.current) return;
    setExpanded(false);
  };

  return (
    <>
      <a
        href="#"
        onClick={thumbnailClick}
        className={styles.imageThumbnail}
        data-testid="thumbnail"
      >
        <img src={src} alt={alt} />
      </a>
      {expanded && (
        <a
          href="#"
          ref={backgroundRef}
          data-testid="background"
          className={styles.background}
          onClick={backgroundClick}
        >
          <img data-testid="full-screen-image" src={src} alt={alt} />
          <button
            data-testid="close"
            className={styles.close}
            onClick={() => setExpanded(false)}
          >
            <X size={2} />
          </button>
        </a>
      )}
    </>
  );
}
