import { useEffect, useMemo, useState, type FormEvent } from "react";
import AiChat from "./AiChat";
import ScrollTop from "./ScrollTop";
import { copy, type Lang } from "./content";

const LANG_KEY = "smeta-lang";

function readLang(): Lang {
  const saved = localStorage.getItem(LANG_KEY);
  return saved === "ru" ? "ru" : "uz";
}

export default function App() {
  const [lang, setLang] = useState<Lang>(readLang);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [sent, setSent] = useState(false);
  const [scrollTopVisible, setScrollTopVisible] = useState(false);
  const t = copy[lang];

  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false);
    window.addEventListener("hashchange", closeMenu);
    return () => window.removeEventListener("hashchange", closeMenu);
  }, []);

  const nav = useMemo(
    () => [
      [`/tez.html?lang=${lang}#/tez`, t.nav.quick],
      ["#dastur", t.nav.product],
      ["#hujjatlar", t.nav.docs],
      ["#kimlar", t.nav.audience],
      ["#tariflar", t.nav.pricing],
      ["#aloqa", t.nav.contact],
    ],
    [t],
  );

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <div className="page">
      <header className="header">
        <div className="wrap header-inner">
          <a className="brand" href="#top" aria-label="Smeta">
            <span className="brand-mark" aria-hidden="true">
              S
            </span>
            Smeta
          </a>
          <nav className={`nav ${menuOpen ? "is-open" : ""}`}>
            {nav.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <div className="lang" role="group" aria-label="Language">
              <button
                type="button"
                className={lang === "uz" ? "is-active" : ""}
                onClick={() => setLang("uz")}
              >
                UZ
              </button>
              <button
                type="button"
                className={lang === "ru" ? "is-active" : ""}
                onClick={() => setLang("ru")}
              >
                RU
              </button>
            </div>
            <a className="btn btn-small" href="#aloqa">
              {t.nav.demo}
            </a>
            <button
              className="menu-btn"
              type="button"
              aria-expanded={menuOpen}
              aria-label="Menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="kicker">{t.hero.kicker}</p>
              <h1>{t.hero.title}</h1>
              <p className="lead">{t.hero.lead}</p>
              <div className="hero-cta">
                <a className="btn" href={`/tez.html?lang=${lang}#/tez`}>
                  {t.hero.primary}
                </a>
                <a className="btn btn-ghost" href="#dastur">
                  {t.hero.secondary}
                </a>
              </div>
              <dl className="stats">
                {t.hero.stats.map((item) => (
                  <div key={item.value}>
                    <dt>{item.value}</dt>
                    <dd>{item.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <article className="sheet" aria-label={t.preview.caption}>
              <div className="sheet-top">
                <div>
                  <p className="sheet-brand">SMETA</p>
                  <h2>{t.preview.caption}</h2>
                </div>
                <span className="pill">{t.preview.status}</span>
              </div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      {t.preview.heads.map((head) => (
                        <th key={head}>{head}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {t.preview.rows.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell) => (
                          <td key={cell}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="sheet-total">
                <span>{t.preview.totalLabel}</span>
                <strong>{t.preview.total}</strong>
              </div>
            </article>
          </div>
        </section>

        <section className="trust">
          <div className="wrap trust-row">
            {t.trust.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </section>

        <section className="section" id="dastur">
          <div className="wrap">
            <div className="section-head">
              <p className="kicker">{t.features.kicker}</p>
              <h2>{t.features.title}</h2>
              <p>{t.features.lead}</p>
            </div>
            <div className="feature-grid">
              {t.features.items.map((item, index) => (
                <article className="feature" key={item.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-dark">
          <div className="wrap">
            <div className="section-head light">
              <p className="kicker">{t.workflow.kicker}</p>
              <h2>{t.workflow.title}</h2>
            </div>
            <ol className="steps">
              {t.workflow.steps.map((step) => (
                <li key={step.n}>
                  <span>{step.n}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="hujjatlar">
          <div className="wrap docs-grid">
            <div className="section-head">
              <p className="kicker">{t.docs.kicker}</p>
              <h2>{t.docs.title}</h2>
            </div>
            <ul className="doc-list">
              {t.docs.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section section-tint" id="kimlar">
          <div className="wrap">
            <div className="section-head">
              <p className="kicker">{t.audience.kicker}</p>
              <h2>{t.audience.title}</h2>
            </div>
            <div className="audience-grid">
              {t.audience.items.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="tariflar">
          <div className="wrap">
            <div className="section-head">
              <p className="kicker">{t.pricing.kicker}</p>
              <h2>{t.pricing.title}</h2>
              <p>{t.pricing.note}</p>
            </div>
            <div className="price-grid">
              {t.pricing.plans.map((plan) => (
                <article
                  className={`price ${plan.featured ? "is-featured" : ""}`}
                  key={plan.name}
                >
                  <h3>{plan.name}</h3>
                  <p className="price-value">
                    {plan.price}
                    {plan.period ? <small>{plan.period}</small> : null}
                  </p>
                  <p>{plan.text}</p>
                  <ul>
                    {plan.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <a className={`btn ${plan.featured ? "" : "btn-ghost"}`} href="#aloqa">
                    {plan.cta}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-tint">
          <div className="wrap faq-grid">
            <div className="section-head">
              <p className="kicker">{t.faq.kicker}</p>
              <h2>{t.faq.title}</h2>
            </div>
            <div className="faq-list">
              {t.faq.items.map((item, index) => {
                const open = openFaq === index;
                return (
                  <article className={`faq ${open ? "is-open" : ""}`} key={item.q}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? -1 : index)}
                    >
                      {item.q}
                      <span>{open ? "–" : "+"}</span>
                    </button>
                    {open ? <p>{item.a}</p> : null}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section" id="aloqa">
          <div className="wrap contact-grid">
            <div>
              <div className="section-head">
                <p className="kicker">{t.contact.kicker}</p>
                <h2>{t.contact.title}</h2>
                <p>{t.contact.lead}</p>
              </div>
              <dl className="contact-meta">
                <div>
                  <dt>{t.contact.phoneLabel}</dt>
                  <dd>
                    <a href="tel:+998712004050">{t.contact.phoneValue}</a>
                  </dd>
                </div>
                <div>
                  <dt>{t.contact.emailLabel}</dt>
                  <dd>
                    <a href="mailto:hello@smeta.uz">{t.contact.emailValue}</a>
                  </dd>
                </div>
                <div>
                  <dt>{t.contact.cityLabel}</dt>
                  <dd>{t.contact.cityValue}</dd>
                </div>
              </dl>
            </div>
            <form className="form" onSubmit={onSubmit}>
              <label>
                {t.contact.name}
                <input name="name" required autoComplete="name" />
              </label>
              <label>
                {t.contact.org}
                <input name="org" required autoComplete="organization" />
              </label>
              <label>
                {t.contact.phone}
                <input name="phone" required autoComplete="tel" />
              </label>
              <label>
                {t.contact.message}
                <textarea name="message" rows={4} />
              </label>
              <button className="btn" type="submit">
                {t.contact.submit}
              </button>
              {sent ? <p className="form-success">{t.contact.success}</p> : null}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <div>
            <a className="brand" href="#top">
              <span className="brand-mark" aria-hidden="true">
                S
              </span>
              Smeta
            </a>
            <p>{t.footer.blurb}</p>
          </div>
          <p>{t.footer.rights}</p>
        </div>
      </footer>
      <AiChat lang={lang} t={t.chat} raised={scrollTopVisible} />
      <ScrollTop label={t.scrollTop} onVisibleChange={setScrollTopVisible} />
    </div>
  );
}
