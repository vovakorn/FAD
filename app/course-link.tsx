"use client";

import { useEffect, useState, type ReactNode } from "react";

const COURSE_URL = "https://stepik.org/a/239349/pay?promo=4d37e51baa88139a";
const METRIKA_COUNTER_ID = 111780110;
const TRACKING_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "yclid",
  "openstat",
] as const;

declare global {
  interface Window {
    ym?: (...args: unknown[]) => void;
  }
}

type CourseLinkProps = {
  children: ReactNode;
  className?: string;
  position: "header" | "hero" | "outcomes" | "final" | "footer";
};

function getTrackedCourseUrl() {
  const destination = new URL(COURSE_URL);
  const source = new URLSearchParams(window.location.search);

  for (const parameter of TRACKING_PARAMS) {
    const value = source.get(parameter);
    if (value) destination.searchParams.set(parameter, value);
  }

  return destination.toString();
}

export function CourseLink({ children, className, position }: CourseLinkProps) {
  const [href, setHref] = useState(COURSE_URL);

  useEffect(() => {
    setHref(getTrackedCourseUrl());
  }, []);

  function trackStepikClick() {
    window.ym?.(METRIKA_COUNTER_ID, "reachGoal", "stepik_click", {
      cta_position: position,
    });
  }

  return (
    <a
      className={className}
      href={href}
      onClick={trackStepikClick}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}
