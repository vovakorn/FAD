import type { Metadata } from "next";

export const SITE_URL = "https://zero-inbox.ru";

export type Article = Readonly<{
  slug: string;
  title: string;
  description: string;
  // Only add values verified and shown in the article. Do not invent dates or authors.
  author?: Readonly<{ name: string; url?: string }>;
  datePublished?: string;
  dateModified?: string;
  image?: Readonly<{ url: string; alt: string }>;
}>;

// Register only complete, approved articles that have a real static page.
// Planned slugs: razobrat-rabochuyu-pochtu, inbox-zero-gmail, inbox-zero-outlook.
// Registered, editorially approved articles.
export const publishedArticles: readonly Article[] = [
  {
    "slug": "razobrat-rabochuyu-pochtu",
    "title": "Как разобрать рабочую почту и не потерять важные письма",
    "description": "Пошаговый разбор рабочей почты без удаления писем: Inbox Zero, простые решения FAD, безопасная архивация, задачи и план на 7–14 дней."
  },
  {
    "slug": "inbox-zero-gmail",
    "title": "Как настроить Inbox Zero в Gmail: архив, фильтры, ярлыки и задачи",
    "description": "Как навести порядок в Gmail: безопасно разобрать входящие, настроить ярлыки и фильтры, перенести дела в Google Задачи и не пропустить ответы."
  },
  {
    "slug": "inbox-zero-outlook",
    "title": "Как организовать рабочую почту Outlook: правила, категории и задачи",
    "description": "Пошаговая организация рабочей почты Outlook: архив, правила, категории, флаги, To Do, проверка версий и безопасный план на 7–14 дней."
  }
];

export function articlePath(article: Pick<Article, "slug">): `/blog/${string}/` {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) {
    throw new Error(`Invalid article slug: ${article.slug}`);
  }
  return `/blog/${article.slug}/`;
}

export function articleMetadata(article: Article): Metadata {
  const url = `${SITE_URL}${articlePath(article)}`;
  const images = article.image ? [{ url: article.image.url, alt: article.image.alt }] : undefined;
  return {
    title: { absolute: article.title },
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      url,
      siteName: "FAD Inbox Zero",
      locale: "ru_RU",
      ...(images && { images }),
      ...(article.author?.url && { authors: [article.author.url] }),
      ...(article.datePublished && { publishedTime: article.datePublished }),
      ...(article.dateModified && { modifiedTime: article.dateModified }),
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title: article.title,
      description: article.description,
      ...(images && { images: article.image!.url }),
    },
  };
}

export function articleSchema(article: Article) {
  const url = `${SITE_URL}${articlePath(article)}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    inLanguage: "ru",
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(article.author && { author: { "@type": "Person", ...article.author } }),
    ...(article.datePublished && { datePublished: article.datePublished }),
    ...(article.dateModified && { dateModified: article.dateModified }),
    ...(article.image && { image: new URL(article.image.url, SITE_URL).href }),
  };
}

export function breadcrumbSchema(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Главная", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: article.title, item: `${SITE_URL}${articlePath(article)}` },
    ],
  };
}

// Avoid embedding raw `<` in script text even when article titles contain markup-like text.
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function sitemapEntries(articles: readonly Article[] = publishedArticles) {
  const paths = articles.map(articlePath);
  if (new Set(paths).size !== paths.length) throw new Error("Duplicate article slug");
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly" as const, priority: 1 },
    ...articles.map((article, index) => ({
      url: `${SITE_URL}${paths[index]}`,
      ...(article.dateModified && { lastModified: article.dateModified }),
    })),
  ];
}
