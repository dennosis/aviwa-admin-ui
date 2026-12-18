import { useStableCallback } from "@/shared/ui/hooks/stable-callback";
import { useLayoutEffect, useRef, useState } from "react";

interface InfiniteScrollProps {
  disabled: boolean;
  next: () => void;
  children?: React.ReactNode;
}

export const SCROLL_THRESHOLD = 25;

export function InfiniteScroll({
  disabled,
  next: providedNext,
  children,
}: InfiniteScrollProps) {
  const [observer, setObserver] = useState<HTMLDivElement | null>(null);
  const next = useStableCallback(providedNext);

  const atBottom = useRef(false);

  const disabledRef = useRef(disabled);
  disabledRef.current = disabled;

  useLayoutEffect(() => {
    if (!observer) {
      return;
    }
    const scrollable = observer.parentElement;
    if (!scrollable) return;

    const onScroll = () => {
      const remainingScroll =
        scrollable.scrollHeight -
        (scrollable.scrollTop + scrollable.clientHeight);
      const reachedBottom = remainingScroll <= SCROLL_THRESHOLD;

      if (!atBottom.current && reachedBottom && !disabledRef.current) {
        next();
      }
      atBottom.current = reachedBottom;
    };

    scrollable.addEventListener("scroll", onScroll);
    return () => {
      scrollable.removeEventListener("scroll", onScroll);
    };
  }, [observer, next]);

  return (
    <div style={{ display: "contents" }} ref={setObserver}>
      {children}
    </div>
  );
}
