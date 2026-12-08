import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Icon } from "./Icons";
import {
  approach,
  firm,
  insights,
  navigation,
  people,
  practices,
  type Insight,
  type Person,
  type Practice,
} from "./site-content";
import { contactPath, insightPath, pageMeta, pagePath, personPath, practicePath } from "./routes";

const asset = (name: string) => `${import.meta.env.BASE_URL}images/${name}`;
const number = (index: number) => String(index + 1).padStart(2, "0");
const emailLink = `mailto:${firm.email}`;

function Brand() {
  return (
    <a className="brand" href="/" aria-label={`${firm.name} — home`}>
      <img src={asset("crest.webp")} alt="" width="55" height="44" />
      <span className="brand-wordmark">
        {firm.wordmark}
        <span>Advocates</span>
      </span>
    </a>
  );
}

function Label({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow">
      <span aria-hidden="true" />
      {children}
    </p>
  );
}

function Action({
  href,
  children,
  style = "dark",
  icon = "arrow",
}: {
  href: string;
  children: ReactNode;
  style?: "dark" | "gold" | "outline" | "light" | "text";
  icon?: string;
}) {
  return (
    <a className={`action action-${style}`} href={href}>
      {children}
      <Icon name={icon} size={19} />
    </a>
  );
}

function Header({ path }: { path: string }) {
  const [practicesOpen, setPracticesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdown = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!practicesOpen && !mobileOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (practicesOpen) {
        setPracticesOpen(false);
        toggle.current?.focus();
      } else if (mobileOpen) {
        setMobileOpen(false);
        mobileToggle.current?.focus();
      }
    }
    function closeOnOutside(event: PointerEvent) {
      if (event.target instanceof Node && !dropdown.current?.contains(event.target))
        setPracticesOpen(false);
    }
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutside);
    };
  }, [practicesOpen, mobileOpen]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="utility">
        <div className="wrap utility-inner">
          <span>
            <Icon name="pin" size={15} />
            {firm.city}
          </span>
          <div className="utility-contact">
            <a href={firm.phones[0].href}>
              <Icon name="phone" size={14} />
              {firm.phones[0].label}
            </a>
            <a className="utility-email" href={emailLink}>
              <Icon name="email" size={16} />
              {firm.email}
            </a>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap header-inner">
          <Brand />
          <nav
            id="main-nav"
            className={mobileOpen ? "main-nav is-open" : "main-nav"}
            aria-label="Main navigation"
          >
            {navigation.map((item) => {
              const active = path.startsWith(item.href);
              const link = (
                <a
                  href={item.href}
                  className={active ? "nav-link active" : "nav-link"}
                  aria-current={path === item.href ? "page" : undefined}
                >
                  {item.label}
                </a>
              );
              if (item.href !== "/practice-areas/")
                return (
                  <div className="nav-item" key={item.href}>
                    {link}
                  </div>
                );
              return (
                <div
                  className="nav-item nav-dropdown"
                  key={item.href}
                  ref={dropdown}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setPracticesOpen(false);
                  }}
                >
                  <div className="nav-split">
                    {link}
                    <button
                      ref={toggle}
                      type="button"
                      className="dropdown-toggle"
                      aria-expanded={practicesOpen}
                      aria-controls="practice-menu"
                      aria-label={practicesOpen ? "Hide practice areas" : "Show practice areas"}
                      onClick={() => setPracticesOpen((open) => !open)}
                    >
                      <Icon name="chevron" size={14} />
                    </button>
                  </div>
                  <div className="dropdown-panel" id="practice-menu" hidden={!practicesOpen}>
                    <p>Explore our expertise</p>
                    {practices.map((practice) => (
                      <a
                        key={practice.slug}
                        href={practicePath(practice.slug)}
                        aria-current={path === practicePath(practice.slug) ? "page" : undefined}
                      >
                        <Icon name={practice.icon} size={18} />
                        {practice.name}
                        <Icon name="arrow" size={16} />
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
          </nav>
          <div className="header-action">
            <Action href="/contact-us/#enquiry" style="outline" icon="diagonal">
              Make an Enquiry
            </Action>
          </div>
          <button
            ref={mobileToggle}
            className="mobile-toggle"
            type="button"
            aria-controls="main-nav"
            aria-expanded={mobileOpen}
            onClick={() => {
              setMobileOpen((open) => !open);
              setPracticesOpen(false);
            }}
          >
            {mobileOpen ? "Close" : "Menu"}
            <Icon name={mobileOpen ? "close" : "menu"} size={22} />
          </button>
        </div>
      </header>
    </>
  );
}

function Hero() {
  const { headline, emphasis, intro } = firm.homepage;
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-image">
        <img
          src={asset("hero-1536.webp")}
          srcSet={`${asset("hero-768.webp")} 768w, ${asset("hero-1536.webp")} 1536w`}
          sizes="(max-width: 700px) 100vw, 65vw"
          alt=""
          width="1536"
          height="1024"
          fetchPriority="high"
        />
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <Label>Advocates in Mombasa, Kenya</Label>
          <h1 id="hero-heading">
            {headline}
            <em>{emphasis}</em>
          </h1>
          <p className="hero-intro">{intro}</p>
          <div className="hero-actions">
            <Action href="/practice-areas/" style="gold">
              Explore Our Expertise
            </Action>
            <Action href="/contact-us/" style="light" icon="diagonal">
              Contact the Firm
            </Action>
          </div>
        </div>
        <span className="hero-caption" aria-hidden="true">
          <i /> THE KENYAN COAST <span> / </span> 01
        </span>
      </div>
    </section>
  );
}

function FirmImage() {
  return (
    <figure className="firm-image">
      <img
        src={asset("firm-720.webp")}
        width="720"
        height="960"
        alt=""
        loading="lazy"
        decoding="async"
      />
      <figcaption>
        01 <span /> An architectural study
      </figcaption>
    </figure>
  );
}

function PracticeGrid() {
  return (
    <ol className="practice-grid">
      {practices.map((practice, index) => (
        <li key={practice.slug}>
          <a className="practice-tile" href={practicePath(practice.slug)}>
            <span className="practice-top">
              <Icon name={practice.icon} size={29} />
              <span aria-hidden="true">{number(index)}</span>
            </span>
            <h3>{practice.name}</h3>
            <p>{practice.summary}</p>
            <span className="practice-arrow">
              <Icon name="diagonal" size={21} />
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}

function Approach() {
  return (
    <section className="section approach-section">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <Label>How we work</Label>
            <h2>From questions to next steps.</h2>
          </div>
          <p>
            A legal conversation should leave you with a clearer sense of where you stand and what
            to do next.
          </p>
        </div>
        <ol className="steps">
          {approach.map((step, index) => (
            <li key={step.title}>
              <p className="step-index">/{number(index)}</p>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function PeopleFeature() {
  return (
    <section className="people-feature">
      <div className="wrap people-feature-inner">
        <div className="people-art" aria-hidden="true">
          <span>
            GA<span>.</span>
          </span>
        </div>
        <div className="people-feature-copy">
          <Label>Our People</Label>
          <h2>
            Behind every matter,
            <br />
            <em>a conversation.</em>
          </h2>
          <p>
            The right starting point is a conversation with someone who understands the kind of
            issue you are facing. Our office can direct you to the appropriate advocate.
          </p>
          <Action href="/our-people/" style="light">
            Get to Know the Firm
          </Action>
        </div>
      </div>
    </section>
  );
}

function InsightList({
  items = insights,
  heading = "h3",
}: {
  items?: Insight[];
  heading?: "h2" | "h3";
}) {
  const Heading = heading;
  return (
    <ol className="insight-list">
      {items.map((item) => (
        <li key={item.slug}>
          <a href={insightPath(item.slug)}>
            <span className="insight-meta">
              {item.category}
              <span>{item.readTime}</span>
            </span>
            <Heading>{item.title}</Heading>
            <p>{item.excerpt}</p>
            <span className="insight-arrow">
              <Icon name="diagonal" size={22} />
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}

function ContactBand({ topic }: { topic?: string }) {
  return (
    <section className="contact-band">
      <div className="wrap contact-band-inner">
        <div>
          <Label>Begin a conversation</Label>
          <h2>What can we help you with?</h2>
        </div>
        <Action href={contactPath(topic)} style="gold" icon="diagonal">
          Discuss a Legal Matter
        </Action>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <div className="attributes">
        <div className="wrap attributes-inner">
          <span>
            <Icon name="pin" size={21} />
            Based in Mombasa
          </span>
          <span>
            <Icon name="family" size={21} />
            For individuals, families &amp; businesses
          </span>
          <span>
            <Icon name="compass" size={21} />
            Grounded in Kenyan law
          </span>
        </div>
      </div>
      <section className="section">
        <div className="wrap firm-story">
          <FirmImage />
          <div className="firm-copy">
            <Label>The Firm</Label>
            <h2>{firm.homepage.firmHeading}</h2>
            <p className="lead">{firm.homepage.firmIntro}</p>
            <Action href="/about-us/" style="text">
              Discover the Firm
            </Action>
          </div>
        </div>
      </section>
      <section className="section practice-section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <Label>Practice Areas</Label>
              <h2>Expertise for the matters that matter.</h2>
            </div>
            <p>
              From personal decisions to commercial transactions, explore the areas in which the
              firm can advise.
            </p>
          </div>
          <PracticeGrid />
          <div className="section-action">
            <Action href="/practice-areas/" style="outline">
              View All Practice Areas
            </Action>
          </div>
        </div>
      </section>
      <PeopleFeature />
      <Approach />
      <section className="section insight-section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <Label>Insights</Label>
              <h2>Before the first conversation.</h2>
            </div>
            <Action href="/insights/" style="text">
              Explore Insights
            </Action>
          </div>
          <InsightList />
        </div>
      </section>
      <ContactBand />
    </>
  );
}

function PageIntro({
  label,
  title,
  text,
  children,
}: {
  label: string;
  title: string;
  text?: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-intro">
      <div className="wrap page-intro-inner">
        <Label>{label}</Label>
        <h1>{title}</h1>
        {text && <p className="lead">{text}</p>}
        {children}
      </div>
    </section>
  );
}

function About() {
  return (
    <>
      <PageIntro
        label="The Firm"
        title="Counsel grounded in understanding."
        text={firm.homepage.firmIntro}
      />
      <section className="section">
        <div className="wrap firm-story">
          <FirmImage />
          <div className="firm-copy">
            <Label>Our perspective</Label>
            <h2>Based in Mombasa. Focused on your next step.</h2>
            <p className="lead">
              Our office is on Nkrumah Road in central Mombasa. The firm’s work spans private
              matters, property and commercial transactions, financing, immigration and civil
              disputes.
            </p>
            <p>
              We aim to explain the legal questions in plain language, discuss what is practical and
              agree the scope of any further work. Where information is sensitive, ask us how to
              share it before sending documents.
            </p>
            <Action href="/our-people/" style="text">
              Our People
            </Action>
          </div>
        </div>
      </section>
      <Approach />
      <ContactBand />
    </>
  );
}

function Portrait({ person }: { person: Person }) {
  if (!person.portrait) return null;
  const source = person.portrait.startsWith("/images/")
    ? asset(person.portrait.slice(8))
    : person.portrait;
  return (
    <img className="portrait" src={source} alt={`Portrait of ${person.name}`} loading="lazy" />
  );
}

function PeopleIndex() {
  return (
    <>
      <PageIntro
        label="Our People"
        title="The people behind the advice."
        text="Start with the nature of your matter. The Mombasa office can put you in touch with the appropriate advocate."
      />
      <section className="section">
        <div className="wrap">
          {people.length > 0 ? (
            <ul className="person-list">
              {people.map((person) => (
                <li key={person.slug}>
                  <a href={personPath(person.slug)}>
                    <Portrait person={person} />
                    <h2>{person.name}</h2>
                    <p>{person.designation}</p>
                    <Icon name="diagonal" />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <div className="editorial-grid">
              <div>
                <Label>Speak with the firm</Label>
                <h2>Find the right point of contact.</h2>
              </div>
              <div className="prose">
                <p>
                  Individual advocate profiles are not currently published here. If you would like
                  to enquire about an advocate’s experience or find out who can assist with a
                  particular issue, contact the office with a short, general description of the
                  matter.
                </p>
                <p>
                  For a practical starting point, you can browse the firm’s main areas of work
                  before getting in touch.
                </p>
                <Action href="/practice-areas/" style="text">
                  Explore Our Expertise
                </Action>
              </div>
            </div>
          )}
        </div>
      </section>
      <ContactBand />
    </>
  );
}

function PersonPage({ person }: { person: Person }) {
  const related = practices.filter((practice) => person.practices.includes(practice.slug));
  return (
    <>
      <PageIntro label="Our People" title={person.name} text={person.designation}>
        <Action href="/our-people/" style="text">
          Back to Our People
        </Action>
      </PageIntro>
      <section className="section">
        <div className="wrap editorial-grid">
          <div>
            <Portrait person={person} />
            {person.qualifications?.length ? (
              <>
                <h2>Qualifications</h2>
                <ul>
                  {person.qualifications.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            ) : null}
            {person.admission && <p>{person.admission}</p>}
          </div>
          <div className="prose">
            <h2>Professional biography</h2>
            {person.biography.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {related.length > 0 && (
              <>
                <h3>Practice areas</h3>
                <ul>
                  {related.map((p) => (
                    <li key={p.slug}>
                      <a href={practicePath(p.slug)}>{p.name}</a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}

function PracticesIndex() {
  return (
    <>
      <PageIntro
        label="Our Expertise"
        title="Practice areas."
        text="Explore the firm’s services and find the right starting point for a personal, property or business matter."
      />
      <section className="section">
        <div className="wrap">
          <h2 className="list-heading">Explore by area of law</h2>
          <PracticeGrid />
        </div>
      </section>
      <ContactBand />
    </>
  );
}

function PracticePage({ practice }: { practice: Practice }) {
  const related = insights.find((item) => item.slug === practice.related);
  const advocates = people.filter((person) => person.practices.includes(practice.slug));
  return (
    <>
      <PageIntro label="Practice Areas" title={practice.name} text={practice.summary}>
        <Action href={contactPath(practice.slug)}>Make an Enquiry</Action>
      </PageIntro>
      <section className="section">
        <div className="wrap editorial-grid">
          <aside className="sidebar">
            <Label>Our Expertise</Label>
            <nav aria-label="Practice areas">
              <ul>
                {practices.map((item) => (
                  <li key={item.slug}>
                    <a
                      aria-current={item.slug === practice.slug ? "page" : undefined}
                      href={practicePath(item.slug)}
                    >
                      {item.name}
                      <Icon name="arrow" size={16} />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
          <div className="prose">
            <h2>About this practice</h2>
            <p className="lead">{practice.overview}</p>
            <h2>What you may want to discuss</h2>
            <ol className="concern-list">
              {practice.concerns.map((item, index) => (
                <li key={item.title}>
                  <span aria-hidden="true">{number(index)}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h2>Taking the next step</h2>
            <p>
              Tell us briefly what has happened, what you would like to do and whether a deadline
              applies. The firm can then discuss whether it can assist and what information it needs
              for a fuller assessment.
            </p>
            {advocates.length > 0 && (
              <>
                <h3>Advocates in this practice</h3>
                <ul>
                  {advocates.map((person) => (
                    <li key={person.slug}>
                      <a href={personPath(person.slug)}>{person.name}</a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>
      {related && (
        <section className="section insight-section">
          <div className="wrap">
            <Label>Related reading</Label>
            <h2 className="list-heading">An insight to get you started.</h2>
            <InsightList items={[related]} />
          </div>
        </section>
      )}
      <ContactBand topic={practice.slug} />
    </>
  );
}

function InsightsIndex() {
  return (
    <>
      <PageIntro
        label="Insights"
        title="A clearer starting point."
        text="Practical reading to help you organise the facts, ask better questions and prepare for a conversation with an advocate."
      />
      <section className="section">
        <div className="wrap">
          <InsightList heading="h2" />
        </div>
      </section>
      <ContactBand />
    </>
  );
}

function ArticlePage({ item }: { item: Insight }) {
  const date = item.publishedAt
    ? new Date(`${item.publishedAt}T12:00:00Z`).toLocaleDateString("en-KE", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      })
    : null;
  return (
    <>
      <PageIntro label={item.category} title={item.title} text={item.excerpt}>
        <p className="article-meta">
          {item.author && (
            <>
              {item.author} <span aria-hidden="true">/</span>{" "}
            </>
          )}
          {date && (
            <>
              <time dateTime={item.publishedAt}>{date}</time> <span aria-hidden="true">/</span>{" "}
            </>
          )}
          {item.readTime} <span aria-hidden="true">/</span> General information
        </p>
      </PageIntro>
      <div className="section">
        <article className="article-wrap prose">
          <Action href="/insights/" style="text">
            Back to Insights
          </Action>
          {item.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </section>
          ))}
          <p className="notice">
            This article provides general information, not legal advice. Seek advice specific to
            your circumstances before acting.
          </p>
        </article>
      </div>
      <section className="section insight-section">
        <div className="wrap">
          <Label>Continue reading</Label>
          <h2 className="list-heading">Related insights.</h2>
          <InsightList items={insights.filter((related) => related !== item)} />
        </div>
      </section>
    </>
  );
}

function Enquiry() {
  const [topic, setTopic] = useState("");
  const [method, setMethod] = useState("email");
  const [draft, setDraft] = useState("");
  const [ready, setReady] = useState(false);
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("topic");
    if (practices.some((item) => item.slug === requested)) setTopic(requested ?? "");
    setReady(true);
  }, []);

  useEffect(() => {
    if (draft) result.current?.focus();
  }, [draft]);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("telephone") ?? "").trim();
    const preferred = method === "phone" ? "Telephone" : "Email";
    const practice = practices.find((item) => item.slug === topic)?.name ?? "General enquiry";
    const subject = `${practice} — website enquiry`;
    const details = [
      `Name: ${name}`,
      `Email: ${email}`,
      ...(phone ? [`Telephone: ${phone}`] : []),
      `Preferred contact method: ${preferred}`,
    ];
    const body = [...details, "", String(data.get("message") ?? "").trim()].join("\r\n");
    setDraft(
      `${emailLink}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    );
  }

  return (
    <div className="enquiry" id="enquiry">
      <Label>General enquiries</Label>
      <h2>Prepare an enquiry.</h2>
      <p>This form prepares a draft in your email app. Nothing is sent through the website.</p>
      <form
        method="dialog"
        onSubmit={prepare}
        onChange={() => {
          if (draft) setDraft("");
        }}
      >
        <div className="form-row">
          <label>
            Full name
            <input name="name" autoComplete="name" required maxLength={100} pattern={".*\\S.*"} />
          </label>
          <label>
            Email address
            <input name="email" type="email" autoComplete="email" required maxLength={120} />
          </label>
        </div>
        <div className="form-row">
          <label>
            Telephone {method !== "phone" && <span>(optional)</span>}
            <input
              name="telephone"
              type="tel"
              autoComplete="tel"
              maxLength={40}
              required={method === "phone"}
            />
          </label>
          <label>
            Preferred contact
            <select
              name="method"
              value={method}
              onChange={(event) => setMethod(event.target.value)}
            >
              <option value="email">Email</option>
              <option value="phone">Telephone</option>
            </select>
          </label>
        </div>
        <label>
          Nature of your enquiry
          <select name="topic" value={topic} onChange={(event) => setTopic(event.target.value)}>
            <option value="">General enquiry</option>
            {practices.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Brief message
          <textarea
            name="message"
            rows={4}
            required
            maxLength={600}
            aria-describedby="enquiry-privacy"
          />
        </label>
        <p className="form-note" id="enquiry-privacy">
          Do not include confidential information, identification numbers or documents. An enquiry
          does not establish an advocate–client relationship.
        </p>
        <label className="check-label">
          <input type="checkbox" name="consent" required />
          <span>
            I have read the <a href="/privacy/">privacy notice</a>.
          </span>
        </label>
        <button type="submit" className="action action-dark" disabled={!ready}>
          Prepare Email
          <Icon name="arrow" size={19} />
        </button>
        {draft && (
          <div className="notice draft" ref={result} tabIndex={-1}>
            <p>
              <strong>Your draft is ready.</strong> Open your email app to review it and send it
              yourself.
            </p>
            <Action href={draft} style="text" icon="email">
              Open Email Draft
            </Action>
            <p>
              If no email app opens, email <a href={emailLink}>{firm.email}</a> directly.
            </p>
          </div>
        )}
      </form>
      <noscript>
        To make an enquiry, email <a href={emailLink}>{firm.email}</a> directly.
      </noscript>
    </div>
  );
}

function Contact() {
  return (
    <>
      <PageIntro
        label="Contact"
        title="Let’s start with a conversation."
        text="If you would like to discuss a matter, contact our Mombasa office by telephone or email."
      />
      <section className="section">
        <div className="wrap contact-grid">
          <div className="contact-details">
            <Label>Mombasa office</Label>
            <h2>Find us.</h2>
            <address>
              <div>
                <Icon name="pin" />
                <div>
                  <h3>Office address</h3>
                  <p>
                    {firm.address.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </p>
                  <a className="inline-link" href={firm.directions}>
                    Get Directions <Icon name="diagonal" size={15} />
                  </a>
                </div>
              </div>
              <div>
                <Icon name="phone" />
                <div>
                  <h3>Telephone</h3>
                  {firm.phones.map((phone) => (
                    <a key={phone.href} href={phone.href}>
                      {phone.label}
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <Icon name="email" />
                <div>
                  <h3>Email</h3>
                  <a href={emailLink}>{firm.email}</a>
                </div>
              </div>
              <div>
                <Icon name="clock" />
                <div>
                  <h3>Office hours</h3>
                  <p>{firm.hours}</p>
                </div>
              </div>
            </address>
          </div>
          <Enquiry />
        </div>
      </section>
    </>
  );
}

function Legal({ privacy }: { privacy: boolean }) {
  return (
    <>
      <PageIntro
        label="Website Information"
        title={privacy ? "Privacy notice." : "Legal notice."}
      />
      <div className="section">
        <div className="article-wrap prose">
          {privacy ? (
            <>
              <h2>What this website collects</h2>
              <p>
                The enquiry tool prepares an email draft on your device. It does not submit your
                entries to a website database. The site does not enable advertising or analytics
                scripts.
              </p>
              <h2>When you email the firm</h2>
              <p>
                If you send an email, its content and your contact details are shared with the firm
                and handled by the relevant email services. Use an initial email only to identify
                the general nature of the matter and ask how to proceed. Do not include confidential
                documents or identification numbers.
              </p>
              <h2>Other services</h2>
              <p>
                The hosting provider may process technical connection information to deliver and
                operate the website. External services, including the mapping service, apply their
                own privacy terms when you follow a link.
              </p>
              <h2>Questions or requests</h2>
              <p>
                For questions about personal information or to make a privacy request, contact the
                firm at <a href={emailLink}>{firm.email}</a>.
              </p>
            </>
          ) : (
            <>
              <h2>General information only</h2>
              <p>
                The information on this site is general and is not legal advice. It should not be
                relied on as a substitute for advice from an advocate familiar with the facts of
                your matter.
              </p>
              <h2>Enquiries and engagement</h2>
              <p>
                Contacting the firm does not establish an advocate–client relationship. The firm
                will first need to consider whether it can act and agree any terms of engagement. Do
                not send confidential information until you receive instructions for sharing it.
              </p>
              <h2>Time-sensitive matters</h2>
              <p>
                If a hearing date, filing deadline or other urgent issue applies, do not rely on an
                email enquiry to protect your position. Telephone the firm or seek independent
                advice promptly.
              </p>
            </>
          )}
        </div>
      </div>
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-main">
        <div className="footer-brand">
          <Brand />
          <p>Legal advice and representation for individuals, families and businesses in Kenya.</p>
        </div>
        <div>
          <h2>Explore</h2>
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
        <div>
          <h2>Practice Areas</h2>
          {practices.map((item) => (
            <a key={item.slug} href={practicePath(item.slug)}>
              {item.name}
            </a>
          ))}
        </div>
        <div>
          <h2>Mombasa Office</h2>
          <address>
            {firm.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <a href={firm.phones[0].href}>{firm.phones[0].label}</a>
          <a href={emailLink}>{firm.email}</a>
          <a href={firm.directions}>
            Get Directions <Icon name="diagonal" size={14} />
          </a>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>
          © {new Date().getFullYear()} {firm.name}
        </span>
        <div>
          <a href="/privacy/">Privacy Notice</a>
          <a href="/legal-notice/">Legal Notice</a>
        </div>
      </div>
    </footer>
  );
}

function Page({ path }: { path: string }) {
  switch (path) {
    case "/":
      return <Home />;
    case "/about-us/":
      return <About />;
    case "/our-people/":
      return <PeopleIndex />;
    case "/practice-areas/":
      return <PracticesIndex />;
    case "/insights/":
      return <InsightsIndex />;
    case "/contact-us/":
      return <Contact />;
    case "/privacy/":
      return <Legal privacy />;
    case "/legal-notice/":
      return <Legal privacy={false} />;
  }
  const practice = practices.find((item) => practicePath(item.slug) === path);
  if (practice) return <PracticePage practice={practice} />;
  const item = insights.find((item) => insightPath(item.slug) === path);
  if (item) return <ArticlePage item={item} />;
  const person = people.find((item) => personPath(item.slug) === path);
  if (person) return <PersonPage person={person} />;
  return (
    <PageIntro
      label="404 / Page not found"
      title="This page couldn’t be found."
      text="The address may have changed. Use the navigation to find what you are looking for."
    >
      <Action href="/">Back to Home</Action>
    </PageIntro>
  );
}

export default function App({ path = pagePath(window.location.pathname) }: { path?: string }) {
  useEffect(() => {
    document.title = pageMeta(path).title;
  }, [path]);
  return (
    <>
      <Header path={path} />
      <main id="main" tabIndex={-1}>
        <Page path={path} />
      </main>
      <Footer />
    </>
  );
}
