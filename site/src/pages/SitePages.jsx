// Public landing and section pages — Website Architecture v3.0.
// Every menu item opens a real, purposeful page. Shared homepage blocks (`blocks`), FAQ records,
// and the canonical route map (`src/data/siteMap.js`) keep content single-sourced.
import { lazy, Suspense, useMemo, useState } from "react";
import HeroVideo, { HERO_CLIPS } from "../components/HeroVideo.jsx";
import HeroPhoto, { HERO_PHOTOS } from "../components/HeroPhoto.jsx";
const AdmissionPathways = lazy(() => import("../components/AdmissionPathways.jsx"));
const SpacesCarousel = lazy(() => import("../components/SpacesCarousel.jsx"));
import { ArrowRight } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { CaretDown } from "@phosphor-icons/react/dist/csr/CaretDown";
import { CheckCircle } from "@phosphor-icons/react/dist/csr/CheckCircle";
import { MagnifyingGlass } from "@phosphor-icons/react/dist/csr/MagnifyingGlass";
import { FaqList, FAQ_TOPICS } from "../components/Faq.jsx";
import { breadcrumbs, childrenOf, searchSite } from "../data/siteMap.js";
import { submitPublicForm } from "../lib/publicContent.js";
import { STORY_CATEGORIES } from "../data/stories.js";
import { srssVoices } from "../data/voices.js";
import { FEES, ringgit } from "../data/fees.js";

const OFFICE = "saischoolpuchong@gmail.com";
const mailto = (subject) => `mailto:${OFFICE}?subject=${encodeURIComponent(subject)}`;

export function Breadcrumbs({ entry }) {
  if (!entry || entry.path === "/" || entry.page === "notFound") return null;
  const trail = breadcrumbs(entry);
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol className="page-inner">
        {trail.map((item, index) => (
          <li key={item.path}>
            {index === trail.length - 1 ? <span aria-current="page">{item.label}</span> : <a href={item.path}>{item.label}</a>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({ eyebrow, title, children, actions, image, alt, video, photo }) {
  return (
    <section className={`landing-hero${video && !photo ? " landing-hero-video" : image || photo ? "" : " landing-hero-plain"}`} id="top">
      {video && !photo && <HeroVideo clip={video} className="landing-hero-backdrop" priority autoPlay compact playbackRate={0.65} />}
      <div className="page-inner landing-hero-grid">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <div className="landing-hero-copy">{children}</div>
          {actions && <div className="landing-hero-actions">{actions}</div>}
        </div>
        {photo ? <figure><HeroPhoto image={photo} priority /></figure> : video ? null : image && <figure><img src={image} alt={alt} /></figure>}
      </div>
    </section>
  );
}

// Cards for every child page of a landing page, from the route map.
export function Directory({ path, title = "Explore this section" }) {
  const items = childrenOf(path);
  if (!items.length) return null;
  return (
    <nav className={`page-directory page-inner${path === "/school-life" ? " student-life-directory" : ""}`} aria-label={title}>
      {items.map((item) => (
        <a key={item.path} href={item.path}>
          <strong>{item.label}</strong>
          <span>{item.summary}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}

export function PageSection({ id, eyebrow, title, intro, children, tone }) {
  return (
    <section className={`page-section${tone ? ` page-section-${tone}` : ""}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="page-inner">
        <header className="page-section-head">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${id}-title`}>{title}</h2>
          {intro && <p>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

export function Closing({ title, children }) {
  return (
    <section className="page-closing">
      <div className="page-inner">
        <h2>{title}</h2>
        <div className="landing-hero-actions">{children}</div>
      </div>
    </section>
  );
}

export function LearningApproach() {
  return (
    <section className="learning-refresh about-inner" id="approach">
      <div>
        <p className="eyebrow">Our approach to learning</p>
        <h2>More Than Schooling, <em>Educating the Whole Child.</em></h2>
        <p>Children do not all learn in the same way, develop at the same pace or reveal their strengths through examinations alone. Our educational model creates space to know, become, think, live, do and serve.</p>
      </div>
      <div className="excellence-framework">
        <strong>HUMAN EXCELLENCE</strong>
        <div>
          <span><b>KNOWING</b>Academics</span>
          <span><b>BECOMING</b>Character</span>
          <span><b>THINKING</b>Critical thinking</span>
          <span><b>LIVING</b>Human Values</span>
          <span><b>DOING</b>Practical skills</span>
          <span><b>SERVING</b>Social responsibility</span>
        </div>
      </div>
    </section>
  );
}

// Canonical learning spaces showcase on /school-life/campus.
export const LEARNING_SPACES = [
  ["Science & Discovery", "Hands-on experimentation, scientific inquiry, observation and problem-solving.", "/assets/photos/processed/science-microscope-1600.jpg", "An SRSS pupil examining a specimen through a microscope during a science lesson."],
  ["Digital Learning", "Digital literacy, research, creativity and responsible use of technology.", "/assets/photos/processed/computer-lab-digital-learning.jpg", "SRSS pupils in purple uniform learning at desktop computers in the school computer lab."],
  ["Library & Reading", "Reading culture, literacy development and independent discovery.", "/assets/photos/spaces/library-720.webp", "The SRSS school library with bookshelves, reading tables, world map mural and armchairs."],
  ["Learning Support", "Targeted intervention and personalised support for every learner.", "/assets/photos/spaces/ssehv-lab-720.webp", "The SRSS remedial and SSEHV support room with a small-group table, whiteboard and encouraging posters."],
];

export function LearningSpaces({ id, eyebrow = "Spaces designed for learning", title = "Opportunity to enquire, create and grow." }) {
  return (
    <section className="spaces-refresh" id={id}>
      <div className="about-inner">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <div>
          {LEARNING_SPACES.map(([heading, copy, image, alt]) => (
            <article key={heading}>
              <img src={image.startsWith("/") ? image : `/assets/photos/processed/${image}`} alt={alt || ""} loading="lazy" />
              <h3>{heading}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// Body · Mind · Heart · Spirit around Human Excellence.
const DIMENSIONS = [
  ["Body", "Health, discipline and practical skill — caring for the body as the instrument for learning and service."],
  ["Mind", "Knowledge, concentration and clear thinking, developed through the national curriculum and inquiry."],
  ["Heart", "Compassion, empathy and love for others, nurtured through friendships, reflection and service."],
  ["Spirit", "Inner peace, conscience and a sense of unity with all life, cultivated through silent sitting and reflection."],
];

export function IntegralFramework({ tone = "dark" }) {
  const [active, setActive] = useState(0);
  return (
    <div className={`integral-framework integral-${tone}`}>
      <div className="integral-ring" role="tablist" aria-label="The four dimensions of integral education">
        {DIMENSIONS.map(([name], index) => (
          <button
            key={name}
            type="button"
            role="tab"
            id={`dimension-${name}`}
            aria-selected={active === index}
            aria-controls="dimension-panel"
            className={`integral-node integral-node-${index + 1}`}
            onClick={() => setActive(index)}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
          >
            {name}
          </button>
        ))}
        <div className="integral-core"><span>Human</span><strong>Excellence</strong></div>
      </div>
      <div className="integral-panel" id="dimension-panel" role="tabpanel" aria-labelledby={`dimension-${DIMENSIONS[active][0]}`} aria-live="polite">
        <p className="eyebrow">Integral education</p>
        <h3>{DIMENSIONS[active][0]}</h3>
        <p>{DIMENSIONS[active][1]}</p>
        <p className="integral-hint">Choose a dimension to explore how it grows at SRSS.</p>
      </div>
    </div>
  );
}

// ---------- 03 School Life ----------
export function SchoolLifePage({ blocks, faqs }) {
  return (
    <main id="main" className="site-page">
      <PageHero
        eyebrow="School Life at SRSS"
        title={<>Growing Together.<br /><em>Learning for Life.</em></>}
        video={HERO_CLIPS.assembly}
        actions={<>
          <a className="primary-button" href="/school-life/campus">Explore Our Campus</a>
          <a className="text-button" href="/school-life/gallery">Photo Gallery</a>
        </>}
      >
        <p>Beyond lessons and examinations, SRSS offers children opportunities to discover their talents, build friendships, practise human values and grow in a warm, caring community.</p>
      </PageHero>

      <Directory path="/school-life" title="Explore School Life" />

      <PageSection
        id="a-day"
        eyebrow="A day at SRSS"
        title="Every day begins before the first bell."
        intro="Ten minutes of Silent Sitting, school prayers, Negaraku, Rukun Negara, the school anthem and the SRSS pledge set a calm, purposeful tone each morning."
      >
        <div className="page-split">
          <a className="feature-link" href="/school-life/before-the-first-bell">
            <img src="/assets/prayer-page/silent-sitting-practice.jpg" alt="SRSS pupils in silent sitting at morning assembly." />
            <span><strong>Before the First Bell</strong><small>Practise the morning assembly, prayers, anthem and pledge</small></span>
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <FaqList items={faqs} questions={FAQ_TOPICS.schoolDay} idPrefix="school-day" firstOpen />
        </div>
      </PageSection>

      <PageSection
        id="everyday-essentials"
        eyebrow="Practical school life"
        title="Thoughtful routines that care for every child."
        tone="ivory"
      >
        <div className="governance-grid">
          <article>
            <h3>School Uniform &amp; Grooming</h3>
            <p>Our distinctive lavender-and-aubergine-purple uniform, PE attire, prefect and librarian vests, and respectful religious options.</p>
            <p><a className="text-link" href="/school-life/uniform">Read the Uniform Policy <ArrowRight size={15} aria-hidden="true" /></a></p>
          </article>
          <article>
            <h3>Vegetarian Food Policy</h3>
            <p>Compassion served daily: all food at school and school-organised activities is vegetarian, with optional RM{FEES.mealMonthly}/month vendor meals.</p>
            <p><a className="text-link" href="/school-life/vegetarian-food">Read the Vegetarian Food Policy <ArrowRight size={15} aria-hidden="true" /></a></p>
          </article>
          <article>
            <h3>Sports, Arts &amp; Service</h3>
            <p>State-champion football teams, chess lessons, Scouts, choral speaking, cultural celebrations and Walk for Values.</p>
            <p><a className="text-link" href="/learning/co-curricular">Explore Sports &amp; Enrichment <ArrowRight size={15} aria-hidden="true" /></a></p>
          </article>
        </div>
      </PageSection>

      <Closing title="Come and see a school day for yourself.">
        <button type="button" className="primary-button" onClick={blocks.openVisit}>Book a visit</button>
        <a className="text-button" href="/admissions">Admissions &amp; Fees</a>
      </Closing>
    </main>
  );
}

export function SchoolCampusPage({ blocks, extra }) {
  return (
    <main id="main" className="site-page">
      <PageHero
        eyebrow="School Life · Campus & Learning Spaces"
        title={<>Space to learn.<br /><em>Room to grow.</em></>}
        photo={HERO_PHOTOS.assembly}
        actions={<>
          <a className="primary-button" href="#inside-srss">Step Inside SRSS</a>
          <button type="button" className="text-button" onClick={blocks.openVisit}>Book a visit</button>
        </>}
      >
        <p>From our library, classrooms and SSEHV Lab to the assembly court, prayer hall, indoor games arena and school field—explore the spaces where pupils learn, reflect and play.</p>
      </PageHero>

      <PageSection
        id="inside-srss"
        eyebrow="The student experience"
        title="Step inside SRSS."
        intro="Tour our campus facilities and everyday learning spaces across Sekolah Rendah Sathya Sai."
      >
        <Suspense fallback={<div style={{ minHeight: "min(92vw, 620px)" }} />}>
          <SpacesCarousel />
        </Suspense>
      </PageSection>

      <LearningSpaces id="campus" eyebrow="Spaces designed for learning" />

      {extra && <section className="page-inner"><ContentBody content={extra} /></section>}

      <Closing title="Experience our campus in person.">
        <button type="button" className="primary-button" onClick={blocks.openVisit}>Book a visit</button>
        <a className="text-button" href="/school-life/gallery">View the Photo Gallery</a>
      </Closing>
    </main>
  );
}

export function SchoolGalleryPage({ blocks }) {
  return (
    <main id="main" className="site-page">
      <PageHero
        eyebrow="School Life · Photo Gallery"
        title={<>Small moments.<br /><em>Lasting roots.</em></>}
        actions={<>
          <a className="primary-button" href="/school-life/campus">Campus &amp; Spaces</a>
          <a className="text-button" href="/news">News &amp; Stories</a>
        </>}
      >
        <p>Documentary photographs capturing curiosity in the lab, joyful friendships on the field, cultural celebrations and values lived across our school year.</p>
      </PageHero>
      <div id="gallery" className="anchor-block">{blocks.gallery({ all: true })}</div>
      <Closing title="See what is happening across SRSS.">
        <a className="primary-button" href="/news">News, Notices &amp; Calendar</a>
        <button type="button" className="text-button" onClick={blocks.openVisit}>Book a visit</button>
      </Closing>
    </main>
  );
}

// ---------- 04 Admissions ----------
export function AdmissionsPage({ blocks, faqs, pillars, extra }) {
  return (
    <main id="main" className="site-page">
      <PageHero
        eyebrow="Admissions · Joining SRSS"
        title={<>Begin <em>the journey.</em></>}
        photo={HERO_PHOTOS.welcome}
        actions={<>
          <a className="primary-button" href="#enquiry">Make an enquiry</a>
          <button type="button" className="text-button" onClick={blocks.openVisit}>Book a visit</button>
        </>}
      >
        <p>SRSS welcomes primary-age children, Standard 1 to Standard 6, from families of every background who share a values-based approach to education.</p>
      </PageHero>

      <Directory path="/admissions" title="Admissions at SRSS" />

      <PageSection
        id="why-srss"
        eyebrow="Why SRSS?"
        title="A stronger foundation for learning and life."
        intro="Strong academic foundations in Malaysia’s national curriculum, universal human values lived daily, small classes (~160 pupils total) and genuine care for every child."
      >
        <ul className="page-pillars">
          {pillars.map(([Icon, title, copy]) => (
            <li key={title}>
              <Icon size={26} weight="duotone" aria-hidden="true" />
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ul>
        <FaqList items={faqs} questions={FAQ_TOPICS.whySrss} idPrefix="why" />
      </PageSection>

      <PageSection
        id="admission-pathways"
        eyebrow="How admission works"
        title="How children join SRSS."
        intro="Most children join in Standard 1 at age six through the school’s yearly intake. Families can also apply during the year when a place opens. Enrolment is kept at about 160 pupils (max 170)."
        tone="ivory"
      >
        <Suspense fallback={null}><AdmissionPathways /></Suspense>
      </PageSection>

      <div id="how-to-apply" className="anchor-block">{blocks.admissions()}</div>

      <PageSection id="fees" eyebrow="Affordable & Not-for-Profit" title="Transparent fees. Sponsorship when needed." tone="ivory">
        <div className="governance-grid">
          <article>
            <h3>School Fees &amp; Calculator</h3>
            <p>Standard tuition is <strong>{ringgit(FEES.tuitionMonthly)}/month</strong> (11 months Jan–Nov), with optional external vendor vegetarian meals at <strong>{ringgit(FEES.mealMonthly)}/month</strong>.</p>
            <p><a className="text-link" href="/admissions/fees">Calculate your family’s fees <ArrowRight size={15} aria-hidden="true" /></a></p>
          </article>
          <article>
            <h3>Sponsorship &amp; Financial Assistance</h3>
            <p>Full sponsorship for Pure Life Society residential children and eligible B40 households, plus confidential hardship assistance.</p>
            <p><a className="text-link" href="/admissions/sponsorship">Sponsorship &amp; Not-for-Profit Commitment <ArrowRight size={15} aria-hidden="true" /></a></p>
          </article>
          <article>
            <h3>Parent Partnership &amp; Orientation</h3>
            <p>Read our Shared Values Agreement and the Year 1 Orientation 2027 guide before joining our school community.</p>
            <p><a className="text-link" href="/admissions/parent-partnership">Parent Partnership &amp; Orientation <ArrowRight size={15} aria-hidden="true" /></a></p>
          </article>
        </div>
      </PageSection>

      <PageSection id="admissions-faq" eyebrow="Admissions FAQs" title="Questions families ask.">
        <FaqList items={faqs} questions={FAQ_TOPICS.admissions} idPrefix="admissions-faq" />
        <p className="page-note"><a className="text-link" href="/admissions/faq">Search all frequently asked questions <ArrowRight size={15} aria-hidden="true" /></a></p>
      </PageSection>

      {extra && <section className="page-inner"><ContentBody content={extra} /></section>}

      {blocks.contact()}
    </main>
  );
}

// ---------- 05 Community, News & Resources ----------
export function CommunityForm({ subject, intro, extra = [], messageLabel, submitLabel, note, done }) {
  const [state, setState] = useState({ busy: false, sent: false, error: "" });
  async function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const details = extra.map(([name, label]) => (data[name] ? `${label}: ${data[name]}` : "")).filter(Boolean).join("\n");
    setState({ busy: true, sent: false, error: "" });
    try {
      await submitPublicForm("contactMessages", { name: data.name, email: data.email, subject, message: [details, data.message].filter(Boolean).join("\n\n") });
      setState({ busy: false, sent: true, error: "" });
    } catch (reason) { setState({ busy: false, sent: false, error: reason.message }); }
  }
  if (state.sent) return <div className="form-success community-sent" role="status"><CheckCircle size={30} weight="duotone" /><p>{done}</p></div>;
  return (
    <form className="school-form community-form" onSubmit={submit}>
      {intro && <p className="wide-label community-form-intro">{intro}</p>}
      <label>Your name<input required name="name" autoComplete="name" maxLength={120} /></label>
      <label>Email address<input required type="email" name="email" autoComplete="email" maxLength={200} /></label>
      {extra.map(([name, label, placeholder]) => <label key={name}>{label}<input name={name} placeholder={placeholder} maxLength={120} /></label>)}
      <label className="wide-label">{messageLabel}<textarea required name="message" rows="4" maxLength={3500} /></label>
      <p className="form-privacy wide-label">{note} The School uses these details to reply to you, as described in our <a href="/legal/privacy">Privacy Policy</a>.</p>
      {state.error && <p className="form-error wide-label" role="alert">{state.error}</p>}
      <button className="primary-button" type="submit" disabled={state.busy}>{state.busy ? "Sending…" : submitLabel}</button>
    </form>
  );
}

const MEMORY_FORM = {
  subject: "SRSS25 memory",
  extra: [["years", "Years at SRSS", "For example 2002–2007"], ["role", "You were a…", "Pupil, parent, teacher, volunteer"]],
  messageLabel: "Your memory of SRSS",
  submitLabel: "Share my memory",
  note: "We will ask your permission before publishing anything you share.",
  done: "Thank you for sharing your memory. The SRSS25 team will be in touch before using it.",
};

const COMMUNITY = [
  { id: "alumni", title: "Alumni", copy: "Reconnect with the school that shaped you. Tell us where life has taken you, and stay in touch for SRSS25.", form: { subject: "Alumni", extra: [["years", "Years at SRSS", "For example 2002–2007"]], messageLabel: "Where life has taken you, and how you’d like to stay in touch", submitLabel: "Register as an alumnus", note: "", done: "Thank you — you’re on the SRSS alumni list. We’ll be in touch about SRSS25." }, links: [["Read alumni voices", "/about/voices#alumni"], ["Share an SRSS memory", "/srss25#memories"]] },
  { id: "volunteer", title: "Volunteer", copy: "Offer your time, expertise or practical support to school activities.", form: { subject: "Volunteer", extra: [["availability", "When you’re available", "Weekdays, weekends, events"]], messageLabel: "How you’d like to help", submitLabel: "Offer to volunteer", note: "Volunteers who work with pupils follow the Child Protection & Safeguarding Policy, including suitability checks.", done: "Thank you for offering to help. The school office will contact you." }, links: [["Safeguarding policy", "/legal/child-safeguarding"]] },
  { id: "support-srss", title: "Support SRSS", copy: "Contribute to approved school initiatives, student sponsorship, and SRSS25 anniversary projects.", form: { subject: "Support SRSS", extra: [], messageLabel: "How you’d like to support the school", submitLabel: "Ask how to help", note: "", done: "Thank you. The school office will reply with the current approved initiatives." }, links: [["Sponsorship & Not-for-Profit", "/admissions/sponsorship"]] },
  { id: "parents-community", title: "Parents & Community", copy: "Take part in school-community life alongside our teachers, including through the Parent–Teacher Association.", links: [["Parent–School Partnership", "/admissions/parent-partnership"], ["Contact the school office", "/contact"], ["Current families: sign in", "/login"]] },
];

function CommunityCard({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <article id={item.id}>
      <h3>{item.title}</h3>
      <p>{item.copy}</p>
      <div>
        {item.form && (
          <button type="button" className="reveal-toggle community-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? "Close the form" : item.form.submitLabel} <CaretDown size={15} className={open ? "turned-up" : "turned-down"} />
          </button>
        )}
        {item.links.map(([label, href]) => <a key={label} className="text-link" href={href}>{label} <ArrowRight size={15} /></a>)}
      </div>
      {open && <CommunityForm {...item.form} />}
    </article>
  );
}

export function CommunityLandingPage() {
  return (
    <main id="main" className="site-page">
      <PageHero
        eyebrow="SRSS Community"
        title={<>Connected by <em>Shared Purpose.</em></>}
        photo={HERO_PHOTOS.pledge}
        actions={<>
          <a className="primary-button" href="/news">News, Notices &amp; Calendar</a>
          <a className="text-button" href="/srss25">SRSS25 Silver Jubilee</a>
        </>}
      >
        <p>Stay up to date with school announcements, stories and dates, celebrate 25 years of SRSS, or connect as an alumnus, volunteer or supporter.</p>
      </PageHero>
      <Directory path="/community" title="Explore SRSS Community" />
    </main>
  );
}

export function GetInvolvedPage() {
  return (
    <main id="main" className="site-page">
      <PageHero
        eyebrow="Community · Get Involved"
        title={<>A School Built<br /><em>by a Community.</em></>}
        photo={HERO_PHOTOS.pledge}
        actions={<>
          <a className="primary-button" href="#community">Ways to Participate</a>
          <a className="text-button" href="/srss25">SRSS25 Silver Jubilee</a>
        </>}
      >
        <p>Teachers, parents, alumni, volunteers and well-wishers have sustained Sekolah Rendah Sathya Sai since 2002. There is a meaningful place for you here.</p>
      </PageHero>
      <PageSection id="community" eyebrow="Get involved" title="Alumni, volunteers, supporters and parents." intro="Choose how you would like to stay connected or contribute to SRSS." tone="ivory">
        <div className="community-grid">{COMMUNITY.map((item) => <CommunityCard key={item.id} item={item} />)}</div>
      </PageSection>
    </main>
  );
}

export function NewsHubPage({ blocks, notices = [], loaded = true }) {
  const initialCategory = useMemo(() => {
    if (typeof window === "undefined") return "";
    return new URLSearchParams(window.location.search).get("category") || "";
  }, []);
  const [category, setCategory] = useState(initialCategory);

  return (
    <main id="main" className="site-page">
      <PageHero
        eyebrow="Community · News, Notices & Calendar"
        title={<>Stories, Notices<br /><em>&amp; School Dates.</em></>}
        actions={<>
          <a className="primary-button" href="#stories">School Stories</a>
          <a className="text-button" href="#calendar">School Calendar</a>
          <a className="text-button" href="/announcements">Official Announcements</a>
        </>}
      >
        <p>One timely home for official public announcements, school stories and upcoming dates across Sekolah Rendah Sathya Sai.</p>
      </PageHero>

      <nav className="page-subnav" aria-label="On this page">
        <div className="page-inner">
          <a href="#announcements">Official Announcements</a>
          <a href="#stories">School Stories</a>
          <a href="#calendar">School Calendar</a>
          <a href="/srss25">SRSS25 Jubilee</a>
        </div>
      </nav>

      <PageSection
        id="announcements"
        eyebrow="SRSS Connect · Official Notices"
        title="Current public announcements."
        intro="Approved whole-school notices published for families and the wider community. Class-specific updates remain inside the Digital Hub."
      >
        {!loaded ? (
          <p className="calendar-empty" role="status">Loading announcements…</p>
        ) : notices.length ? (
          <ul className="resource-list">
            {notices.slice(0, 5).map((item) => (
              <li key={item.id}>
                <a href={`/announcements/${item.id}`}>
                  <strong>{item.title}</strong>
                  <span>{item.summary || item.body}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="calendar-empty">There are no active public announcements right now. Check back here or sign in to the Digital Hub for family updates.</p>
        )}
        <p className="page-note"><a className="text-link" href="/announcements">View full announcements archive <ArrowRight size={15} aria-hidden="true" /></a></p>
      </PageSection>

      <div id="stories" className="anchor-block">
        <div className="page-inner news-hub-filters">
          <div className="story-filters" role="group" aria-label="Filter school stories by category">
            <button type="button" className={!category ? "is-active" : ""} aria-pressed={!category} onClick={() => setCategory("")}>All stories</button>
            {STORY_CATEGORIES.map((cat) => (
              <button key={cat} type="button" className={category === cat ? "is-active" : ""} aria-pressed={category === cat} onClick={() => setCategory(cat)}>{cat}</button>
            ))}
          </div>
        </div>
        {blocks.news({ category: category || undefined })}
      </div>

      <div id="calendar" className="anchor-block">{blocks.calendar()}</div>
    </main>
  );
}

// ---------- Resources (Family Guides & Policies) ----------
const DOWNLOADS = [
  ["School prospectus", "Request a copy by email from the school office.", mailto("Prospectus request")],
  ["Year 1 Orientation 2027", "Printable parent orientation deck for our first KP2027 Standard 1 cohort.", "/admissions/year-1-orientation-2027"],
  ["Before the First Bell", "Printable morning assembly guide: Silent Sitting, prayers, Negaraku, Rukun Negara, anthem & pledge.", "/school-life/before-the-first-bell"],
  ["School Fees & Calculator", "Tuition, vendor meals, payment options and family calculator.", "/admissions/fees"],
  ["Fees and Payment Policy", "The School Fees and Payment Policy in full.", "/admissions/fees/policy"],
  ["Sponsorship & Not-for-Profit Commitment", "Pure Life Society & B40 sponsorship, confidential aid and 2025 finances.", "/admissions/sponsorship"],
  ["Parent–School Partnership Agreement", "What we ask of families, and what SRSS undertakes.", "/admissions/parent-partnership"],
  ["School Uniform & Grooming Policy", "Daily uniform, PE, roles and religious options.", "/school-life/uniform"],
  ["Vegetarian Food Policy", "What may be served at school and school activities.", "/school-life/vegetarian-food"],
];

const POLICY_LINKS = [
  ["Parent–School Partnership Agreement", "/admissions/parent-partnership"],
  ["Vegetarian Food and School Activities Policy", "/school-life/vegetarian-food"],
  ["School Uniform Policy", "/school-life/uniform"],
  ["Fees and Payment Policy", "/admissions/fees/policy"],
  ["Privacy Policy", "/legal/privacy"],
  ["Terms of Use", "/legal/terms"],
  ["Child Protection & Safeguarding", "/legal/child-safeguarding"],
  ["Photography & Media Consent", "/legal/media-consent"],
  ["Accessibility & Complaints", "/legal/accessibility-complaints"],
];

export function SiteSearch({ autoFocus = false, id = "resources-search" }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchSite(query), [query]);
  return (
    <div className="site-search">
      <form role="search" onSubmit={(event) => { event.preventDefault(); if (results[0]) window.location.assign(results[0].path); }}>
        <MagnifyingGlass size={20} aria-hidden="true" />
        <label htmlFor={id} className="visually-hidden">Search the SRSS website</label>
        <input id={id} type="search" autoFocus={autoFocus} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try “admissions”, “fees”, “uniform” or “hours”" autoComplete="off" />
      </form>
      {query.trim() && (
        <ul className="site-search-results" aria-live="polite">
          {results.length ? results.map((entry) => (
            <li key={entry.path}><a href={entry.path}><strong>{entry.label}</strong><span>{entry.summary}</span></a></li>
          )) : (
            <li className="site-search-empty">No page matches “{query}”. Try the <a href="/admissions/faq">FAQs</a> or <a href="/contact">contact the school</a>.</li>
          )}
        </ul>
      )}
    </div>
  );
}

export function ResourcesPage({ extra }) {
  return (
    <main id="main" className="site-page">
      <PageHero eyebrow="Community · Family Guides & Policies" title={<>Guides, Documents<br /><em>&amp; School Policies.</em></>}>
        <p>Find printable family handbooks, orientation guides and official school policies in one place. Forms for current families are in the <a href="/login">Digital Hub</a>.</p>
        <SiteSearch />
      </PageHero>
      <PageSection id="downloads" eyebrow="Guides & Documents" title="Essential family guides." intro="Approved public guides and policies are listed here. Current families access forms and consents in the Parent Hub." tone="ivory">
        <ul className="resource-list">
          {DOWNLOADS.map(([title, copy, href]) => (
            <li key={title}><a href={href}><strong>{title}</strong><span>{copy}</span><ArrowRight size={16} aria-hidden="true" /></a></li>
          ))}
        </ul>
      </PageSection>
      <PageSection id="policies" eyebrow="Policies & Governance" title="Privacy, safeguarding and school policies.">
        <ul className="resource-list">
          {POLICY_LINKS.map(([title, href]) => (
            <li key={href}><a href={href}><strong>{title}</strong><ArrowRight size={16} aria-hidden="true" /></a></li>
          ))}
          <li><a href="/legal"><strong>All Legal &amp; Safeguarding Policies</strong><span>The complete eleven-policy directory</span><ArrowRight size={16} aria-hidden="true" /></a></li>
        </ul>
      </PageSection>
      {extra && <section className="page-inner"><ContentBody content={extra} /></section>}
    </main>
  );
}

// ---------- 06 Contact & Visit Us ----------
export function ContactPage({ blocks }) {
  return (
    <main id="main" className="site-page">
      <PageHero
        eyebrow="Contact & Visit Us"
        title={<>We would love<br /><em>to hear from you.</em></>}
        actions={<>
          <button type="button" className="primary-button" onClick={blocks.openVisit}>Book a Visit</button>
          <a className="text-button" href="#write-to-us">Send a Message</a>
        </>}
      >
        <p>Reach the Sekolah Rendah Sathya Sai school office in Kuala Lumpur for admissions enquiries, school visits, or general questions.</p>
      </PageHero>

      {blocks.contact()}

      <PageSection id="write-to-us" eyebrow="Write to the school" title="Send a message to the school office." intro="Choose whether you are enquiring about admissions for your child or sending a general question." tone="ivory">
        <CommunityForm
          subject="General"
          extra={[["phone", "Phone / WhatsApp (optional)", "+60 12-…"]]}
          messageLabel="How can we help?"
          submitLabel="Send message to the school office"
          note="The school office responds during office hours (Monday–Friday, 8.00 am–4.00 pm)."
          done="Thank you for writing. The school office has received your message and will reply soon."
        />
        <p className="page-note">Enquiring about enrolling your child? <a className="text-link" href="/admissions#enquiry">Use our Admissions Enquiry form <ArrowRight size={15} aria-hidden="true" /></a></p>
      </PageSection>
    </main>
  );
}

export function NotFoundPage() {
  return (
    <main id="main" className="site-page">
      <PageHero eyebrow="Page not found" title="We couldn’t find that page.">
        <p>It may have moved in our updated website structure. Search for it, or start from one of the main sections.</p>
        <SiteSearch id="notfound-search" autoFocus />
      </PageHero>
      <nav className="page-directory page-inner" aria-label="Main sections">
        {[["About", "/about"], ["Learning", "/learning"], ["School Life", "/school-life"], ["Admissions", "/admissions"], ["Community", "/community"], ["Contact", "/contact"]].map(([label, href]) => (
          <a key={href} href={href}><strong>{label}</strong><ArrowRight size={16} aria-hidden="true" /></a>
        ))}
      </nav>
    </main>
  );
}

// ---------- Silver Jubilee (SRSS25 mini-site at /srss25) ----------
const JUBILEE_NAV = [["Our journey", "journey"], ["Voices", "voices"], ["Updates", "updates"], ["Events", "events"], ["Get involved", "get-involved"], ["Share a memory", "memories"]];

export function JubileePage({ blocks, motto }) {
  const alumni = srssVoices.find((voice) => voice.id === "alumni");
  return (
    <main id="main" className="site-page jubilee-page">
      <section className="landing-hero jubilee-hero" id="top">
        <div className="page-inner jubilee-hero-grid">
          <div>
            <p className="eyebrow">SRSS25 · 2002–2027 · Silver Jubilee</p>
            <img className="jubilee-video-brand" src="/assets/brand/originals/srss-25-anniversary-mark.png" alt="SRSS 25th anniversary mark" />
            <h1>25 Years of Education for Life.</h1>
            <div className="landing-hero-copy"><p>A quarter-century of learning, growing and nurturing human values — and an invitation to everyone who has been part of the journey.</p></div>
            <div className="landing-hero-actions"><a className="primary-button" href="#memories">Share your SRSS memory</a><a className="text-button" href="#events">Anniversary events</a></div>
          </div>
          <figure className="jubilee-hero-video"><HeroVideo clip={HERO_CLIPS.school} priority /><figcaption className="jubilee-video-motto">{motto}</figcaption></figure>
        </div>
      </section>
      <nav className="page-subnav jubilee-subnav" aria-label="SRSS25"><div className="page-inner">{JUBILEE_NAV.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div></nav>
      <PageSection id="journey" eyebrow="Our 25-year journey" title="2002 — 2027.">
        <ul className="jubilee-themes">{["Our beginning", "Our journey", "Our people", "Our impact", "Our future"].map((theme) => <li key={theme}><span className="value-card-petal" aria-hidden="true" /><strong>{theme}</strong></li>)}</ul>
        <p className="page-note">Our Silver Jubilee will honour founders and pioneers, former teachers, alumni stories, anniversary projects and the next chapter of SRSS. The anniversary archive is being gathered now — <a href="#memories">share your memory</a> or photographs to help tell the story.</p>
      </PageSection>
      {alumni && (
        <PageSection id="voices" eyebrow="Alumni memories" title="We were the beginning of something." tone="ivory">
          <article className="jubilee-voice">
            <img src={alumni.image} alt={alumni.alt} />
            <div><blockquote>“{alumni.excerpt}”</blockquote><p className="quote-source">{alumni.name} · {alumni.role}</p><a className="text-link" href="/about/voices#alumni">Read the full message <ArrowRight size={16} /></a></div>
          </article>
        </PageSection>
      )}
      <div id="updates" className="anchor-block">{blocks.news({ category: "SRSS25" })}</div>
      <div id="events" className="anchor-block">{blocks.calendar({ category: "SRSS25" })}</div>
      <PageSection id="get-involved" eyebrow="Get involved" title="Help write the next chapter.">
        <ul className="resource-list">
          <li><a href="/community/get-involved#alumni"><strong>Alumni</strong><span>Register and stay in touch for SRSS25</span><ArrowRight size={16} aria-hidden="true" /></a></li>
          <li><a href="/community/get-involved#volunteer"><strong>Volunteer</strong><span>Help with anniversary events and projects</span><ArrowRight size={16} aria-hidden="true" /></a></li>
          <li><a href="/community/get-involved#support-srss"><strong>Support SRSS</strong><span>Contribute to approved anniversary projects</span><ArrowRight size={16} aria-hidden="true" /></a></li>
        </ul>
      </PageSection>
      <PageSection id="memories" eyebrow="Share your SRSS memory" title="25 stories for 25 years." intro="Pupils, parents, teachers and volunteers — tell us a moment from your time at SRSS." tone="ivory">
        <CommunityForm {...MEMORY_FORM} />
      </PageSection>
    </main>
  );
}

// ---------- Editable pages (written by the school in the hub) ----------
const paragraphs = (text) => String(text || "").split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean);

export function ContentBody({ content }) {
  return (
    <>
      {content.sections.map((section, index) => (
        <section key={index} className={`page-section${index % 2 ? " page-section-ivory" : ""}`}>
          <div className={`page-inner${section.image ? " page-split" : ""}`}>
            <div>
              {section.heading && <h2 className="content-heading">{section.heading}</h2>}
              <div className="page-prose">{paragraphs(section.body).map((text) => <p key={text}>{text}</p>)}</div>
            </div>
            {section.image && <img className="content-image" src={section.image} alt={section.imageAlt || ""} loading="lazy" />}
          </div>
        </section>
      ))}
      {content.timeline.length > 0 && (
        <section className="page-section page-section-ivory"><div className="page-inner">
          <h2 className="content-heading">Timeline</h2>
          <ol className="content-timeline">{content.timeline.map((item, index) => <li key={index}><span>{item.year}</span><div><strong>{item.title}</strong>{item.text && <p>{item.text}</p>}</div></li>)}</ol>
        </div></section>
      )}
      {content.people.length > 0 && (
        <section className="page-section"><div className="page-inner">
          <ul className="content-people">{content.people.map((person, index) => <li key={index}>{person.image ? <img src={person.image} alt={person.imageAlt || ""} loading="lazy" /> : <span className="content-people-initial" aria-hidden="true">{person.name.trim()[0]}</span>}<strong>{person.name}</strong>{person.role && <span>{person.role}</span>}</li>)}</ul>
        </div></section>
      )}
      {content.documents.length > 0 && (
        <section className="page-section page-section-ivory"><div className="page-inner">
          <h2 className="content-heading">Documents</h2>
          <ul className="resource-list">{content.documents.map((doc, index) => <li key={index}><a href={doc.link} target="_blank" rel="noreferrer"><strong>{doc.title}</strong>{doc.description && <span>{doc.description}</span>}<ArrowRight size={16} aria-hidden="true" /></a></li>)}</ul>
        </div></section>
      )}
    </>
  );
}

export function ContentPage({ entry, content, parent }) {
  return (
    <main id="main" className="site-page">
      <PageHero eyebrow={parent?.label || "SRSS"} title={content.title || entry.label} image={content.heroImage} alt={content.heroImageAlt || ""}>
        {content.intro && <p>{content.intro}</p>}
      </PageHero>
      <ContentBody content={content} />
    </main>
  );
}
