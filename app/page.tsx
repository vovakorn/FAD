import type { Metadata } from "next";
import { CourseLink } from "./course-link";
import { COURSE_URLS } from "./course-url";
import { SITE_URL } from "./articles";
import { ArticleLinks } from "./article-page";

const HOME_TITLE = "Inbox Zero: как навести порядок в рабочей почте";
const HOME_DESCRIPTION = "Практический курс Inbox Zero по методу FAD: разберите входящие, вынесите задачи из почты и настройте режим проверки. 5 часов практики за 7–14 дней. Два первых урока бесплатно.";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: `${SITE_URL}/`,
    siteName: "FAD Inbox Zero",
    type: "website",
    locale: "ru_RU",
    images: [{ url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: "Курс Inbox Zero по методу FAD" }],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [`${SITE_URL}/og.png`],
  },
};

const outcomes = [
  "Разберёте входящие без страха потерять важное письмо",
  "Перестанете использовать почту как список задач",
  "Настроите уведомления и окна проверки почты",
  "Создадите правила, которые не дадут хаосу вернуться",
];

const audiences = [
  "Во «Входящих» давно больше 100 писем",
  "Проверяете почту «на всякий случай» весь день",
  "Важное теряется среди рассылок и уведомлений",
  "Письма одновременно служат вам напоминаниями и задачами",
];

const faq = [
  ["Подойдёт ли курс для моей почты?", "Да. Принципы работают в Gmail, Outlook, Яндекс Почте, Mail.ru и корпоративных почтовых сервисах."],
  ["Нужно ли сначала вручную разобрать весь архив?", "Нет. Вы начнёте с безопасного архива и остановите дальнейшее накопление писем, а затем постепенно наведёте порядок."],
  ["Сколько времени займёт обучение?", "Около 5 часов активной настройки и практики в течение 7–14 дней. Уроки короткие, по 10–20 минут; можно заниматься в своём темпе."],
  ["Есть ли практика?", "Да. В каждом блоке есть конкретные действия с вашей реальной почтой, а ключевые темы закрепляются ситуационными вопросами и тестами."],
];

export default function Home() {
  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Inbox Zero: порядок в почте за 5 часов по методу FAD",
    description: "Практический курс по управлению электронной почтой, Inbox Zero и методу File, Act, Defer.",
    provider: { "@type": "Person", name: "Владимир Корниенко" },
    inLanguage: "ru",
    timeRequired: "PT5H",
    url: `${SITE_URL}/`,
    offers: { "@type": "Offer", price: "399", priceCurrency: "RUB", url: COURSE_URLS.purchase, availability: "https://schema.org/InStock" },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="FAD — наверх">
          <span className="brand-mark">FAD</span>
          <span>Inbox Zero</span>
        </a>
        <nav aria-label="Навигация по странице">
          <a href="#method">Метод</a>
          <a href="#program">Программа</a>
          <a href="#author">Автор</a>
        </nav>
        <CourseLink className="header-cta" position="header" ctaType="purchase">Купить курс <span>↗</span></CourseLink>
      </header>

      <main id="top">
        <section className="hero section-shell">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse" /> Практический курс на Stepik</div>
            <h1><em>Inbox Zero:</em> как навести порядок в рабочей почте</h1>
            <p className="hero-lead">Inbox Zero — подход к обработке входящих писем. За 5 часов практики разберите почту и настройте режим проверки по методу FAD: <strong>File · Act · Defer</strong>.</p>
            <div className="hero-actions">
              <CourseLink className="button button-primary" position="hero" ctaType="demo">Начать бесплатно <span aria-hidden="true">↗</span></CourseLink>
              <a className="button button-secondary" href="#method">Как работает FAD <span>↓</span></a>
            </div>
            <p className="hero-offer"><b>399 ₽</b> за весь курс · первые два урока бесплатно</p>
            <div className="trust-row" aria-label="Параметры курса">
              <span><b>5 часов</b><small>в течение 7–14 дней</small></span>
              <span><b>18 уроков</b><small>текстовых, по 10–20 мин</small></span>
              <span><b>12 тестов</b><small>на рабочих ситуациях</small></span>
            </div>
          </div>

          <div className="inbox-visual" aria-label="Иллюстрация разбора входящих по методу FAD">
            <div className="visual-top"><span className="dot red" /><span className="dot amber" /><span className="dot green" /><span className="visual-title">Входящие</span><span className="count">128</span></div>
            <div className="mail-stack">
              <div className="mail-card muted"><span className="sender">weekly@digest</span><span>Новости за неделю</span><b className="tag file">FILE</b></div>
              <div className="mail-card active"><span className="sender">Анна · Проект</span><span>Нужна финальная версия</span><b className="tag act">ACT</b></div>
              <div className="mail-card"><span className="sender">Сергей · Партнёры</span><span>Созвон на следующей неделе</span><b className="tag defer">DEFER</b></div>
            </div>
            <div className="zero-state"><span className="check">✓</span><div><b>Решение принято</b><small>Письмо больше не живёт во «Входящих»</small></div></div>
            <div className="visual-caption"><span>Открыть</span><i>→</i><span>Решить</span><i>→</i><span>Убрать</span></div>
          </div>
        </section>

        <section className="problem-section">
          <div className="section-shell two-col">
            <div>
              <p className="kicker">Знакомая картина?</p>
              <h2>«Быстро проверить входящие» — и вот уже прошло полчаса</h2>
            </div>
            <div className="audience-list">
              {audiences.map((item, index) => <div key={item}><span>0{index + 1}</span><p>{item}</p></div>)}
            </div>
          </div>
        </section>

        <section className="method-section section-shell" id="method">
          <div className="section-heading">
            <p className="kicker">Три решения вместо десятков папок</p>
            <h2>Каждому письму — одно действие</h2>
            <p>FAD (File, Act, Defer) — три решения: сохранить, выполнить или отложить действие. Такой подход описал <a className="source-link" href="https://fi.co/insight/how-to-take-control-of-your-email-build-the-inbox-zero-habit-in-exactly-21-days">Маршалл Хьюз</a>.</p>
          </div>
          <div className="method-grid">
            <article className="method-card file-card"><span className="letter">F</span><div className="method-word">FILE</div><h3>Сохранить</h3><p>Архивировать письмо, если оно не требует действия. Информация остаётся доступной, а входящие — чистыми.</p><span className="example">«Оставить на будущее»</span></article>
            <article className="method-card act-card"><span className="letter">A</span><div className="method-word">ACT</div><h3>Сделать</h3><p>Ответить, переслать, уточнить или закрыть вопрос сразу, если действие занимает всего несколько минут.</p><span className="example">«Сделать прямо сейчас»</span></article>
            <article className="method-card defer-card"><span className="letter">D</span><div className="method-word">DEFER</div><h3>Отложить</h3><p>Перенести объёмное дело в задачи, календарь или список ожидания — туда, где им можно управлять.</p><span className="example">«Запланировать, а не забыть»</span></article>
          </div>
        </section>

        <section className="outcomes-section">
          <div className="section-shell outcomes-grid">
            <div className="outcomes-copy"><p className="kicker light">Результат курса</p><h2>Не просто пустая папка. Понятная рабочая система.</h2><p>Inbox Zero — подход <a className="source-link" href="https://speakerdeck.com/merlinmann/inbox-zero-action-based-email">Мерлина Манна</a>: принимать решения по письмам, не держать дела во «Входящих». Цель — не идеальный ноль, а свободное внимание.</p><CourseLink className="text-link" position="outcomes" ctaType="demo">Посмотреть бесплатные уроки на Stepik <span>↗</span></CourseLink></div>
            <div className="outcomes-list">{outcomes.map((item, index) => <div key={item}><span>{index + 1}</span><p>{item}</p></div>)}</div>
          </div>
        </section>

        <section className="program-section section-shell" id="program">
          <div className="section-heading left">
            <p className="kicker">Программа</p><h2>От безопасной очистки до устойчивой привычки</h2>
          </div>
          <div className="program-list">
            <article><span className="program-index">01</span><div><p className="program-label">Основа</p><h3>Подготовка и первая очистка почты для Inbox Zero</h3><p>Архив, синхронизация, безопасная очистка входящих и правила FAD.</p></div><span className="lessons">7 уроков</span></article>
            <article><span className="program-index">02</span><div><p className="program-label">Система</p><h3>Границы и коммуникация</h3><p>Управление ожиданиями, рабочими договорённостями и границами коммуникации.</p></div><span className="lessons">5 уроков</span></article>
            <article><span className="program-index">03</span><div><p className="program-label">Привычка</p><h3>Автоматизация и закрепление</h3><p>Настройки, рабочие привычки и практика устойчивого процесса Inbox Zero.</p></div><span className="lessons">6 уроков</span></article>
          </div>
          <div className="program-note"><span aria-hidden="true">✦</span><p><b>Первые два урока доступны бесплатно.</b> Уроки текстовые, с практикой на своей почте. После прохождения курса — сертификат Stepik.</p></div>
          <aside className="lesson-preview" aria-labelledby="lesson-preview-title">
            <div><p className="kicker">Фрагмент первого урока</p><h3 id="lesson-preview-title">Архив и синхронизация</h3><p>Архив убирает письмо из папки «Входящие», но не удаляет его. Письмо можно найти через поиск или в архиве.</p><p><b>Практика:</b> архивируйте неважное письмо и найдите его через поиск. Проверьте, что оно исчезло из входящих на другом устройстве.</p></div>
            <CourseLink className="button button-secondary" position="program" ctaType="demo">Открыть урок <span aria-hidden="true">↗</span></CourseLink>
          </aside>
        </section>

        <section className="author-section" id="author">
          <div className="section-shell author-grid">
            <div className="author-photo-wrap"><img src="/author.jpg" alt="Владимир Корниенко — автор курса" width="520" height="520" /><span className="experience">15+ лет<br /><small>в IT и digital</small></span></div>
            <div className="author-copy"><p className="kicker">Автор курса</p><h2>Владимир Корниенко</h2><p className="author-role">IT-менеджер и специалист по рабочим системам</p><p>С 2010 года работает в IT, с 2015-го — в управленческих ролях: ведёт проекты, команды, клиентские коммуникации и оптимизацию процессов.</p><p>В обучении делает упор на короткие объяснения и практику. Вопросы о применении метода можно задать в комментариях к урокам.</p><a className="author-link" href="https://stepik.org/users/31051080" target="_blank" rel="noopener noreferrer">Профиль автора на Stepik <span aria-hidden="true">↗</span></a><blockquote>«Почта должна помогать работе, а не съедать весь день»</blockquote></div>
          </div>
        </section>

        <section className="faq-section section-shell">
          <div className="section-heading left"><p className="kicker">Коротко о важном</p><h2>Вопросы о курсе</h2></div>
          <div className="faq-list">{faq.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
        </section>

        <ArticleLinks />

        <section className="final-cta">
          <div className="cta-orbit orbit-one" /><div className="cta-orbit orbit-two" />
          <div className="section-shell cta-content"><span className="cta-icon">✉</span><p className="kicker light">18 коротких уроков · 12 тестов · практика</p><h2>Верните себе внимание.<br />Начните с почты.</h2><p>Первые два урока доступны бесплатно на Stepik.</p><div className="final-actions"><CourseLink className="button button-light" position="final" ctaType="purchase">Купить курс за 399 ₽ <span aria-hidden="true">↗</span></CourseLink><CourseLink className="button button-outline-light" position="final" ctaType="demo">Начать бесплатно <span aria-hidden="true">↗</span></CourseLink></div><small>Курс в удобном темпе · Доступ сразу после оплаты</small></div>
        </section>
      </main>

      <footer><div className="footer-inner"><a className="brand" href="#top"><span className="brand-mark">FAD</span><span>Inbox Zero</span></a><p>Практический курс по управлению электронной почтой</p><CourseLink position="footer" ctaType="purchase">Купить курс на Stepik ↗</CourseLink></div></footer>
    </>
  );
}
