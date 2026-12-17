import { X } from "lucide-react";
import { useRef, useState } from "react";
import type { MouseEvent } from "react";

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
        className="flex grow cursor-zoom-in items-center justify-center hover:shadow-[0_0_10px_rgba(33,37,37,0.5)]"
        data-testid="thumbnail"
      >
        <img
          src={src}
          alt={alt}
          className="max-h-full max-w-full object-scale-down"
        />
      </a>
      {expanded && (
        <a
          href="#"
          ref={backgroundRef}
          data-testid="background"
          className="fixed top-0 left-0 z-1000 flex size-full max-h-full max-w-full items-center justify-center bg-black/50 p-8"
          onClick={backgroundClick}
        >
          <img
            data-testid="full-screen-image"
            src={src}
            alt={alt}
            className="max-h-full max-w-full object-scale-down"
          />
          <button
            data-testid="close"
            className="hover:text-primary absolute top-0 right-0 flex cursor-pointer items-center justify-center border-none bg-transparent p-2 text-slate-50"
            onClick={() => setExpanded(false)}
          >
            <X size={24} />
          </button>
        </a>
      )}
    </>
  );
}
