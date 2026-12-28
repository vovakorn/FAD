import type { ReactNode } from "react";
import { articlePath, articleSchema, breadcrumbSchema, jsonLd, publishedArticles, type Article } from "./articles";

/** Internal navigation only links approved, registered pages. */
export function ArticleLinks({ except }: { except?: string }) {
  const articles = publishedArticles.filter(article => article.slug !== except);
  if (!articles.length) return null;
  return (
    <section className="section-shell article-links" aria-labelledby="article-links-heading">
      <h2 id="article-links-heading">Полезные материалы</h2>
      <ul>{articles.map(article => <li key={article.slug}><a href={articlePath(article)}>{article.title}</a></li>)}</ul>
    </section>
  );
}

/** Render this from a literal app/blog/<slug>/page.tsx when content is approved. */
export function ArticlePage({ article, children }: { article: Article; children: ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(articleSchema(article)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema(article)) }} />
      <header className="site-header">
        <a className="brand" href="/" aria-label="FAD — главная"><span className="brand-mark">FAD</span><span>Inbox Zero</span></a>
        <a className="header-cta article-course-link" href="/#program">О курсе <span aria-hidden="true">↗</span></a>
      </header>
      <main className="article-main">
        <article className="section-shell article-shell">
          <nav className="article-breadcrumbs" aria-label="Путь до страницы">
            <a href="/">Главная</a><span aria-hidden="true">/</span><span aria-current="page">{article.title}</span>
          </nav>
          <h1>{article.title}</h1>
          <p className="article-description">{article.description}</p>
          {(article.author || article.datePublished || article.dateModified) && <div className="article-byline">
            {article.author && (article.author.url ? <a href={article.author.url}>{article.author.name}</a> : <span>{article.author.name}</span>)}
            {article.datePublished && <span>Опубликовано: <time dateTime={article.datePublished}>{article.datePublished}</time></span>}
            {article.dateModified && <span>Обновлено: <time dateTime={article.dateModified}>{article.dateModified}</time></span>}
          </div>}
          {article.image && <img className="article-image" src={article.image.url} alt={article.image.alt} />}
          <div className="article-body">{children}</div>
          <p className="article-return"><a href="/#program">Посмотреть программу курса Inbox Zero</a></p>
        </article>
        <ArticleLinks except={article.slug} />
      </main>
      <footer><div className="footer-inner"><a className="brand" href="/"><span className="brand-mark">FAD</span><span>Inbox Zero</span></a><p>Практический курс по управлению электронной почтой</p><a href="/">На главную ↗</a></div></footer>
    </>
  );
}
