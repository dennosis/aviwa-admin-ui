import { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

const EXPANSION_TIME_IN_MILLISECONDS = 0;
const REDUCTION_TIME_IN_MILLISECONDS = 500;

interface ExpandableContainerProps {
  expansion: boolean;
}

export function ExpandableContainer({
  expansion,
  children,
}: React.PropsWithChildren<ExpandableContainerProps>) {
  const fixedContainerRef = useRef<HTMLDivElement>(null);
  const expandableContainerRef = useRef<HTMLDivElement>(null);

  const [expanded, setExpanded] = useState(false);
  const [expanding, setExpanding] = useState(false);
  const expandedRef = useRef(expanded);
  expandedRef.current = expanded;

  useEffect(() => {
    if (!fixedContainerRef.current || !expandableContainerRef.current) return;
    const { offsetTop, offsetWidth } = fixedContainerRef.current;
    const { style } = expandableContainerRef.current;
    style.position = "absolute";
    style.width = `${offsetWidth}px`;
    style.top = `${offsetTop}px`;
    style.bottom = "0px";
    style.height = "auto";
    setExpanding(true);
    const timeout = setTimeout(
      () => {
        setExpanding(false);
        setExpanded(expansion);
      },
      expandedRef.current
        ? REDUCTION_TIME_IN_MILLISECONDS
        : EXPANSION_TIME_IN_MILLISECONDS,
    );
    return () => clearTimeout(timeout);
  }, [expansion]);

  useEffect(() => {
    if (!expanding && expandableContainerRef.current) {
      const { style } = expandableContainerRef.current;
      style.position = "";
      style.width = "";
      style.top = "";
      style.bottom = "";
      style.height = "";
    }
  }, [expanding]);

  return (
    <>
      <div
        data-testid="ec-background"
        className={twMerge(
          "visible absolute top-0 left-0 h-full w-full bg-[rgba(33,37,41,0.3)] opacity-100 transition-[visibility,opacity] duration-300 ease-linear",
          (!expanded || expanding) && "invisible opacity-0",
        )}
      />
      <div
        data-testid="ec-fixed-container"
        ref={fixedContainerRef}
        className="flex h-full w-full"
      >
        <div
          data-testid="ec-expandable-container"
          ref={expandableContainerRef}
          className={twMerge(
            "h-full w-full grow transition-all duration-300 ease-in-out",
            expanded && "absolute inset-0 h-auto w-auto",
          )}
        >
          {children}
        </div>
      </div>
    </>
  );
}
