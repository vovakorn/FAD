export const COURSE_URLS = {
  demo: "https://stepik.org/lesson/1726205/step/1",
  purchase: "https://stepik.org/a/239349/pay?promo=4d37e51baa88139a",
} as const;

export type CtaType = keyof typeof COURSE_URLS;

const TRACKING_PARAMS = [
  "utm_source", "utm_medium", "utm_campaign", "utm_content",
  "utm_term", "yclid", "openstat",
] as const;

export function getTrackedCourseUrl(type: CtaType, search: string) {
  const destination = new URL(COURSE_URLS[type]);
  const source = new URLSearchParams(search);
  for (const parameter of TRACKING_PARAMS) {
    const value = source.get(parameter);
    if (value) destination.searchParams.set(parameter, value);
  }
  return destination.toString();
}
