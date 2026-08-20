import type { Metadata } from "next";
import { headers } from "next/headers";

const COURSE_URL = "https://stepik.org/a/239349/pay?promo=4d37e51baa88139a";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  const image = host ? `${protocol}://${host}/og.png` : undefined;

  return {
    title: "Inbox Zero и метод FAD — порядок в почте за 5 часов",
    description:
      "Практический курс по Inbox Zero и методу FAD: разберите входящие, перестаньте хранить задачи в почте и настройте спокойный режим проверки за 5 часов.",
    keywords: [
      "Inbox Zero",
      "метод FAD",
      "как разобрать почту",
      "управление электронной почтой",
      "порядок во входящих",
      "продуктивность",
    ],
    alternates: { canonical: "/" },
    openGraph: {
      title: "Inbox Zero: порядок в почте за 5 часов",
      description: "File. Act. Defer. Один понятный метод для каждого входящего письма.",
      type: "website",
      locale: "ru_RU",
      images: image ? [{ url: image, width: 1200, height: 630, alt: "Курс Inbox Zero по методу FAD" }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: "Inbox Zero: порядок в почте за 5 часов",
      description: "Практический курс по методу File, Act, Defer.",
      images: image ? [image] : [],
    },
  };
}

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
  ["Сколько времени займёт обучение?", "Около 5 часов вместе с практикой. Курс состоит из коротких уроков по 10–20 минут, поэтому его удобно проходить в своём темпе."],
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
    numberOfCredits: 18,
    url: COURSE_URL,
    offers: { "@type": "Offer", price: "299", priceCurrency: "RUB", url: COURSE_URL, availability: "https://schema.org/InStock" },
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
        <a className="header-cta" href={COURSE_URL} target="_blank" rel="noopener noreferrer">Открыть курс <span>↗</span></a>
      </header>

      <main id="top">
        <section className="hero section-shell">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse" /> Практический курс на Stepik</div>
            <h1>Почта, которая больше <em>не управляет</em> вашим днём</h1>
            <p className="hero-lead">Разберите входящие, вынесите задачи из почты и настройте спокойный режим проверки с методом <strong>File · Act · Defer</strong>.</p>
            <div className="hero-actions">
              <a className="button button-primary" href={COURSE_URL} target="_blank" rel="noopener noreferrer">Начать на Stepik <span>↗</span></a>
              <a className="button button-secondary" href="#method">Как работает FAD <span>↓</span></a>
            </div>
            <div className="trust-row" aria-label="Параметры курса">
              <span><b>5 часов</b><small>вместе с практикой</small></span>
              <span><b>18 уроков</b><small>по 10–20 минут</small></span>
              <span><b>12 тестов</b><small>на реальных ситуациях</small></span>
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
            <p>FAD превращает разбор почты из бесконечного чтения в короткую последовательность решений.</p>
          </div>
          <div className="method-grid">
            <article className="method-card file-card"><span className="letter">F</span><div className="method-word">FILE</div><h3>Сохранить</h3><p>Архивировать письмо, если оно не требует действия. Информация остаётся доступной, а входящие — чистыми.</p><span className="example">«Оставить на будущее»</span></article>
            <article className="method-card act-card"><span className="letter">A</span><div className="method-word">ACT</div><h3>Сделать</h3><p>Ответить, переслать, уточнить или закрыть вопрос сразу, если действие занимает всего несколько минут.</p><span className="example">«Сделать прямо сейчас»</span></article>
            <article className="method-card defer-card"><span className="letter">D</span><div className="method-word">DEFER</div><h3>Отложить</h3><p>Перенести объёмное дело в задачи, календарь или список ожидания — туда, где им можно управлять.</p><span className="example">«Запланировать, а не забыть»</span></article>
          </div>
        </section>

        <section className="outcomes-section">
          <div className="section-shell outcomes-grid">
            <div className="outcomes-copy"><p className="kicker light">Результат курса</p><h2>Не просто пустая папка. Понятная рабочая система.</h2><p>Inbox Zero — не соревнование за идеальный ноль. Это привычка принимать решение по каждому письму и возвращать себе внимание.</p><a className="text-link" href={COURSE_URL} target="_blank" rel="noopener noreferrer">Посмотреть курс на Stepik <span>↗</span></a></div>
            <div className="outcomes-list">{outcomes.map((item, index) => <div key={item}><span>{index + 1}</span><p>{item}</p></div>)}</div>
          </div>
        </section>

        <section className="program-section section-shell" id="program">
          <div className="section-heading left">
            <p className="kicker">Программа</p><h2>От безопасной очистки до устойчивой привычки</h2>
          </div>
          <div className="program-list">
            <article><span className="program-index">01</span><div><p className="program-label">Основа</p><h3>Безопасно наводим порядок</h3><p>Архив, синхронизация, первая очистка и настройки, которые сохранят важные письма.</p></div><span className="lessons">6 уроков</span></article>
            <article><span className="program-index">02</span><div><p className="program-label">Система</p><h3>Осваиваем File · Act · Defer</h3><p>Разбираем типовые письма и переносим задачи, встречи и ожидания в подходящие инструменты.</p></div><span className="lessons">6 уроков</span></article>
            <article><span className="program-index">03</span><div><p className="program-label">Привычка</p><h3>Не даём хаосу вернуться</h3><p>Окна проверки, уведомления, правила коммуникации и быстрый способ восстановить порядок.</p></div><span className="lessons">6 уроков</span></article>
          </div>
          <div className="program-note"><span>✦</span><p><b>Первые уроки доступны бесплатно.</b> Можно оценить формат, сделать первую очистку и понять, подходит ли вам метод FAD.</p></div>
        </section>

        <section className="author-section" id="author">
          <div className="section-shell author-grid">
            <div className="author-photo-wrap"><img src="/author.jpg" alt="Владимир Корниенко — автор курса" width="520" height="520" /><span className="experience">15+ лет<br /><small>в IT и digital</small></span></div>
            <div className="author-copy"><p className="kicker">Автор курса</p><h2>Владимир Корниенко</h2><p className="author-role">IT-менеджер и специалист по рабочим системам</p><p>С 2010 года работает в IT, с 2015-го — в управленческих ролях: ведёт проекты, команды, клиентские коммуникации и оптимизацию процессов.</p><p>В обучении делает упор на короткие объяснения и конкретные действия, которые можно применить сразу — без сложных методик и специальных приложений.</p><blockquote>«Почта должна помогать работе, а не съедать весь день»</blockquote></div>
          </div>
        </section>

        <section className="faq-section section-shell">
          <div className="section-heading left"><p className="kicker">Коротко о важном</p><h2>Вопросы о курсе</h2></div>
          <div className="faq-list">{faq.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div>
        </section>

        <section className="final-cta">
          <div className="cta-orbit orbit-one" /><div className="cta-orbit orbit-two" />
          <div className="section-shell cta-content"><span className="cta-icon">✉</span><p className="kicker light">18 коротких уроков · 12 тестов · практика</p><h2>Верните себе внимание.<br />Начните с почты.</h2><p>Первые уроки доступны бесплатно на Stepik.</p><a className="button button-light" href={COURSE_URL} target="_blank" rel="noopener noreferrer">Перейти к курсу <span>↗</span></a><small>Курс в удобном темпе · Доступ сразу после оплаты</small></div>
        </section>
      </main>

      <footer><div className="footer-inner"><a className="brand" href="#top"><span className="brand-mark">FAD</span><span>Inbox Zero</span></a><p>Практический курс по управлению электронной почтой</p><a href={COURSE_URL} target="_blank" rel="noopener noreferrer">Курс на Stepik ↗</a></div></footer>
    </>
  );
}
