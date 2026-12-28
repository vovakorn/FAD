"use client";

import { useEffect, useRef, type ReactNode, type MouseEvent } from "react";
import { COURSE_URLS, getTrackedCourseUrl, type CtaType } from "./course-url";

const METRIKA_COUNTER_ID = 111780110;

declare global {
  interface Window {
    ym?: (...args: unknown[]) => void;
  }
}

type CourseLinkProps = {
  children: ReactNode;
  className?: string;
  position: "header" | "hero" | "outcomes" | "program" | "final" | "footer" | "article";
  ctaType: CtaType;
};

export function CourseLink({ children, className, position, ctaType }: CourseLinkProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (linkRef.current) linkRef.current.href = getTrackedCourseUrl(ctaType, window.location.search);
  }, [ctaType]);

  function trackStepikClick(event: MouseEvent<HTMLAnchorElement>) {
    const destination = getTrackedCourseUrl(ctaType, window.location.search);
    event.currentTarget.href = destination;
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey || !window.ym) return;

    event.preventDefault();

    // Open while still in the user gesture, then wait at most 800 ms for Metrika.
    // Avoid retaining a reference from the external page back to this site.
    const stepikTab = window.open("", "_blank");
    if (stepikTab) stepikTab.opener = null;
    let redirected = false;

    const continueToCourse = () => {
      if (redirected) return;
      redirected = true;
      if (stepikTab) stepikTab.location.href = destination;
      else window.location.href = destination;
    };

    window.setTimeout(continueToCourse, 800);
    try {
      // Both interactions are outbound clicks, not paid purchases.
      window.ym(METRIKA_COUNTER_ID, "reachGoal", "stepik_click",
        { cta_position: position, cta_type: ctaType }, continueToCourse);
    } catch {
      continueToCourse();
    }
  }

  return (
    <a ref={linkRef} className={className} href={COURSE_URLS[ctaType]} onClick={trackStepikClick}
      target="_blank" rel="noopener noreferrer" data-cta-type={ctaType}
      data-cta-position={position}>
      {children}
    </a>
  );
}
