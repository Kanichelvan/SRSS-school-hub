// The Student Life tab panels (user brief, 30 Nov 2026), loaded on demand so other pages stay light.
// Each tab has its own address in src/data/siteMap.js; facts and photos live in src/data/studentLife.js.
import { lazy, Suspense, useEffect } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { Books } from "@phosphor-icons/react/dist/csr/Books";
import { BookOpen } from "@phosphor-icons/react/dist/csr/BookOpen";
import { Broom } from "@phosphor-icons/react/dist/csr/Broom";
import { Campfire } from "@phosphor-icons/react/dist/csr/Campfire";
import { ChalkboardTeacher } from "@phosphor-icons/react/dist/csr/ChalkboardTeacher";
import { Footprints } from "@phosphor-icons/react/dist/csr/Footprints";
import { HandHeart } from "@phosphor-icons/react/dist/csr/HandHeart";
import { Handshake } from "@phosphor-icons/react/dist/csr/Handshake";
import { HourglassMedium } from "@phosphor-icons/react/dist/csr/HourglassMedium";
import { PersonSimpleRun } from "@phosphor-icons/react/dist/csr/PersonSimpleRun";
import { Recycle } from "@phosphor-icons/react/dist/csr/Recycle";
import { ShieldStar } from "@phosphor-icons/react/dist/csr/ShieldStar";
import { Sparkle } from "@phosphor-icons/react/dist/csr/Sparkle";
import { Tree } from "@phosphor-icons/react/dist/csr/Tree";
import { TShirt } from "@phosphor-icons/react/dist/csr/TShirt";
import { FaqList, FAQ_TOPICS } from "../components/Faq.jsx";
import { PageSection } from "./SitePages.jsx";
import { contact } from "../legal/registry.js";
import { FOOD } from "../data/familyPolicies.js";
import { UNIFORM_GALLERY, UNIFORM_WHEN } from "../data/uniform.js";
import { SCHOOL_SPACES } from "../data/schoolSpaces.js";
import { AWARDS_DAY_ITEMS, CANTEEN_PHOTO, FIRST_BELL, LEADERSHIP_ROLES, MERDEKA_ACTIVITIES, PHOTOS, SERVICE, SPORTS_DAY, STEP_INSIDE_PHOTOS, WEEKLY_MENU, YEAR_ROUND_SPORTS } from "../data/studentLife.js";
import "./student-life.css";

const SpacesCarousel = lazy(() => import("../components/SpacesCarousel.jsx"));
const FACILITIES = SCHOOL_SPACES.filter((item) => ["Our spaces", "Open spaces"].includes(item.kind));
const space = (id) => SCHOOL_SPACES.find((item) => item.id === id);
const figure = (id) => UNIFORM_GALLERY.flatMap((group) => group.figures).find((item) => item.src.endsWith(`/${id}.webp`));

function Photo({ photo, sizes = "(max-width: 700px) 92vw, 45vw", className }) {
  return <img className={className} src={photo.src} srcSet={photo.srcSet} sizes={sizes} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" style={{ objectPosition: photo.focal }} />;
}
const More = ({ href, children }) => <a className="text-link" href={href}>{children} <ArrowRight size={15} /></a>;

// ---------- 1 · Before the First Bell ----------
function FirstBell({ faqs }) {
  return <>
    <PageSection id="first-bell" eyebrow="Before the First Bell" title="Every day begins before the first bell." intro="Silent sitting, school prayers, Negaraku, Rukun Negara, the school anthem and pledge set the tone for learning each morning.">
      <div className="sl-first-bell">
        <ol className="sl-steps">{FIRST_BELL.map(([id, title, copy], index) => <li key={id}><a href={`/school-life/prayer-pledge-anthem#${id}`}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><strong>{title}</strong><small>{copy}</small></a></li>)}</ol>
        <a className="feature-link" href="/school-life/prayer-pledge-anthem"><img src="/assets/prayer-page/silent-sitting-practice.jpg" alt="SRSS pupils in silent sitting at morning assembly." loading="lazy" /><span><strong>Practise the morning assembly at home</strong><small>The words, recordings and meanings for every part</small></span><ArrowRight size={18} aria-hidden="true" /></a>
      </div>
    </PageSection>
    <PageSection id="school-day" eyebrow="The school day" title="Questions families ask about the day." tone="ivory">
      <FaqList items={faqs} questions={FAQ_TOPICS.schoolDay} idPrefix="school-day" />
    </PageSection>
  </>;
}

// ---------- 2 · What We Wear at SRSS ----------
const UNIFORM_FIGURES = [["standard-boy-trousers", "Standard uniform", "Boys"], ["standard-girl", "Standard uniform", "Girls"], ["sports-pe", "Sports uniform", "PE days"], ["sports-day", "Sports-house attire", "Sports Day"]];
const order = (choice) => `/forms/B19?order=${encodeURIComponent(choice)}`;

function WhatWeWear() {
  return <>
    <PageSection id="uniform" eyebrow="What we wear at SRSS" title="The SRSS uniform." intro="Pupils wear the light-purple and dark-purple standard uniform on most days, the sports uniform on PE days and their sports-house colours on Sports Day.">
      <ul className="sl-figures">{UNIFORM_FIGURES.map(([id, label, note]) => { const item = figure(id); return <li key={id}><img src={item.src} alt={item.alt} loading="lazy" /><strong>{label}</strong><span>{note}</span></li>; })}</ul>
      <dl className="sl-when">{UNIFORM_WHEN.map(([when, what]) => <div key={when}><dt>{when}</dt><dd>{what}</dd></div>)}</dl>
      <p className="page-note"><More href="/school-life/uniform">Read the full uniform policy</More></p>
    </PageSection>
    <PageSection id="order-uniform" eyebrow="Ordering" title="Order uniforms and sports attire." intro="Request the school uniform or SRSS sports attire through the school office. The office confirms sizes, the cost and when to collect." tone="ivory">
      <p className="sl-notice"><HourglassMedium size={26} weight="duotone" aria-hidden="true" /><span><strong>Please allow at least 4–6 weeks.</strong> Orders take at least four to six weeks to process, so order early, especially before a new school year or Sports Day.</span></p>
      <div className="sl-order">
        <article><TShirt size={28} weight="duotone" aria-hidden="true" /><h3>School uniform</h3><p>Shirts and blouses, ties, shorts, trousers and pinafores in the school's light and dark purple.</p><More href={order("School uniform")}>Request the school uniform</More></article>
        <article><PersonSimpleRun size={28} weight="duotone" aria-hidden="true" /><h3>SRSS sports attire</h3><p>The school sports top and track trousers, and your child's sports-house T-shirt and cap.</p><More href={order("SRSS sports attire")}>Request sports attire</More></article>
      </div>
      <p className="page-note">No payment is taken online. Uniforms are paid for separately from school fees; the office will tell you the cost and how to pay.</p>
    </PageSection>
  </>;
}

// ---------- 3 · How We Dine at SRSS ----------
function HowWeDine() {
  return <>
    <PageSection id="dining" eyebrow="How we dine at SRSS" title="Vegetarian food, shared with gratitude." intro="All food served, shared or eaten at school and at school activities is vegetarian, reflecting our commitment to compassion, non-violence and respect for life. Before the midday meal, we say the Food Prayer together.">
      <div className="sl-dine">
      <Photo photo={CANTEEN_PHOTO} sizes="(max-width: 860px) 92vw, 56vw" />
      <div className="sl-food sl-food-stack">
        <section><h3>What we eat</h3><p>Vegetables, fruits, grains, legumes, nuts and seeds, and milk and dairy products.</p></section>
        <section><h3>What we don't</h3><p>Meat, poultry, fish and seafood, and food made with any of them.</p></section>
        <section><h3>Eggs</h3><p>{FOOD.eggs}</p></section>
      </div>
      </div>
      <p className="page-note sl-links"><More href="/school-life/vegetarian-food">Read the Vegetarian Food and School Activities Policy</More><More href="/forms/B17">Check food for a celebration</More></p>
    </PageSection>
    <PageSection id="menu" eyebrow="The weekly menu" title="A different cuisine each day." intro="School meals come from the school's food vendor, and each weekday has its own cuisine." tone="ivory">
      <ol className="sl-menu">{WEEKLY_MENU.map((day) => <li key={day.day}><h3>{day.day}<span>{day.cuisine}</span></h3>{day.day === "Friday" ? <p>A special menu to end the week.</p> : <ul>{day.dishes.map((dish) => <li key={dish}>{dish}</li>)}</ul>}</li>)}</ol>
      <p className="page-note">Vendor meals are charged separately from tuition. <a href="/admissions/fees">See school fees</a>.</p>
    </PageSection>
    <PageSection id="allergies" eyebrow="Food allergies" title="Tell us about a food allergy." intro="If your child has a food allergy, a food intolerance or a medically necessary diet, tell the school privately so that an appropriate arrangement can be made. Only authorised staff see the details.">
      <div className="sl-allergy">
        <a className="primary-button" href="/hub/requests/new/B18">Tell us about a food allergy</a>
        <p>The form opens in the SRSS Digital Hub: sign in with the email address the school has for you. A doctor's letter can be handed to the school office. No hub account yet? Call the office on <a href={contact.phoneHref}>{contact.phone}</a> or email <a href={`mailto:${contact.email}?subject=${encodeURIComponent("Food allergy")}`}>{contact.email}</a>.</p>
      </div>
    </PageSection>
  </>;
}

// ---------- 4 · Sports ----------
function Sports({ blocks }) {
  return <>
    <PageSection id="sports-day" eyebrow="Sports" title="Sports Day: a house championship." intro="Pupils compete for four sports houses, red, blue, green and yellow. On the annual Sports Day, track and field events, team contests and the march-past decide the House Championship trophy.">
      <ul className="sl-houses">{[PHOTOS.houseRed, PHOTOS.houseBlue, PHOTOS.houseGreen, PHOTOS.houseYellow].map((photo) => <li key={photo.id}><Photo photo={photo} sizes="(max-width: 700px) 46vw, 24vw" /></li>)}</ul>
      <div className="sl-events">{SPORTS_DAY.map((group) => <section key={group.group}><h3>{group.group}</h3><dl>{group.events.map(([title, copy]) => <div key={title}><dt>{title}</dt><dd>{copy}</dd></div>)}</dl></section>)}</div>
      <ul className="sl-photo-row">{[PHOTOS.tugOfWarGreen, PHOTOS.stickRelay, PHOTOS.tugOfWarBlue].map((photo) => <li key={photo.id}><Photo photo={photo} sizes="(max-width: 700px) 92vw, 31vw" /></li>)}</ul>
    </PageSection>
    <PageSection id="all-year" eyebrow="All year round" title="Sport all year round." intro="Every year, every pupil runs in the school's Cross Country Marathon. Through the year, pupils also play:" tone="ivory">
      <dl className="sl-sport-list">{YEAR_ROUND_SPORTS.map(([kind, sports]) => <div key={kind}><dt>{kind}</dt><dd>{sports}</dd></div>)}</dl>
      <div className="sl-features">
        <article><Photo photo={PHOTOS.footballHandshake} sizes="(max-width: 900px) 92vw, 31vw" /><div><h3>Our football club</h3><p>SRSS footballers compete in the KL Indian Football Association (KLIFA) tournaments at state and national level. In 2025 and 2026 our boys' team were state champions and national runners-up, and our girls' team were state runners-up in both years.</p></div></article>
        <article><img src="/assets/photos/processed/chess-tournament-960.jpg" alt="SRSS pupils competing at a chess tournament." width="960" height="640" loading="lazy" /><div><h3>A strong chess club</h3><p>Chess builds concentration, strategy and patience. SRSS has a strong chess club, and the school organises many inter-school chess tournaments throughout the year.</p></div></article>
        <article><Photo photo={PHOTOS.badmintonTeam} sizes="(max-width: 900px) 92vw, 31vw" /><div><h3>Badminton</h3><p>Our badminton players represent SRSS in the MSSD district schools' tournaments.</p></div></article>
      </div>
    </PageSection>
    {blocks.news({ category: "Sports" })}
  </>;
}

// ---------- 5 · Arts & Culture ----------
function ArtsCulture({ blocks }) {
  const choral = space("choral-speaking"), newYear = space("chinese-new-year");
  return <>
    <PageSection id="arts" eyebrow="Arts & Culture" title="From our school hall to an international stage." intro="Pupils perform, create and celebrate throughout the year.">
      <div className="sl-feature">
        <img src={choral.src} srcSet={choral.srcSet} sizes="(max-width: 860px) 92vw, 46vw" alt={choral.alt} loading="lazy" />
        <div><p className="eyebrow">September 2026</p><h3>Choral speaking at the International Sathya Sai Convention</h3><p>Our choral speaking team performed at the International Sathya Sai Convention, where more than 800 international delegates praised the pupils' artistic talent.</p></div>
      </div>
    </PageSection>
    <PageSection id="awards-day" eyebrow="Annual Awards Day" title="Every pupil takes the stage." intro="Awards Day is held in the school hall, and pupils from Year 1 to Year 6 each take part in one item or another." tone="ivory">
      <ul className="sl-chips" aria-label="Items performed at Awards Day">{AWARDS_DAY_ITEMS.map((item) => <li key={item}>{item}</li>)}</ul>
      <p className="sl-prose">Pupils who excel in their studies receive prizes. So do pupils who have shown a remarkable transformation in their studies and in their character.</p>
    </PageSection>
    <PageSection id="merdeka" eyebrow="Merdeka Month" title="Celebrating Malaysia." intro="From August to mid-September, with the peak celebrations on 31 August (Hari Merdeka) and 16 September (Hari Malaysia), the school runs a patriotism drive:">
      <ul className="sl-chips" aria-label="Merdeka Month activities">{MERDEKA_ACTIVITIES.map((item) => <li key={item}>{item}</li>)}</ul>
    </PageSection>
    <PageSection id="celebrations" eyebrow="Through the year" title="Values and celebrations we share." tone="ivory">
      <div className="sl-feature sl-feature-flip">
        <img src={newYear.src} srcSet={newYear.srcSet} sizes="(max-width: 860px) 92vw, 46vw" alt={newYear.alt} loading="lazy" />
        <div><p className="sl-prose">The year also brings the Walk for Values, the annual Canteen Day and celebrations of Malaysia's many cultures, such as Chinese New Year in the assembly hall.</p></div>
      </div>
    </PageSection>
    {blocks.news({ category: "Arts & Culture" })}
  </>;
}

// ---------- 6 · Service ----------
const SERVICE_ICONS = [HandHeart, Footprints, Recycle, Tree, Broom, Sparkle];
function Service({ blocks }) {
  return <>
    <PageSection id="service" eyebrow="Service" title="Values, put to work in our community." intro="Through environmental programmes and service, pupils come to understand the wider community and the natural world we all depend on.">
      <ul className="sl-cards">{SERVICE.map(([title, copy], index) => { const Icon = SERVICE_ICONS[index]; return <li key={title}><Icon size={28} weight="duotone" aria-hidden="true" /><h3>{title}</h3><p>{copy}</p></li>; })}</ul>
    </PageSection>
    {blocks.news({ category: "Service" })}
  </>;
}

// ---------- 7 · Student Leadership ----------
const LEADERSHIP_ICONS = [ShieldStar, Books, ChalkboardTeacher, BookOpen, Handshake, Campfire];
function Leadership({ blocks }) {
  return <>
    <PageSection id="leadership" eyebrow="Student leadership" title="Every pupil can lead." intro="Pupils take on responsibility early, for their class, their library and one another.">
      <ul className="sl-cards">{LEADERSHIP_ROLES.map(([title, copy], index) => { const Icon = LEADERSHIP_ICONS[index]; return <li key={title}><Icon size={28} weight="duotone" aria-hidden="true" /><h3>{title}</h3><p>{copy}</p></li>; })}</ul>
    </PageSection>
    <PageSection id="leading-every-day" eyebrow="Every day" title="A chance to lead, every morning." tone="ivory">
      <div className="sl-feature sl-feature-figures">
        <ul className="sl-figures sl-figures-small">{[["prefect-girl", "Prefect"], ["prefect-boy", "Prefect"], ["librarian", "Librarian"]].map(([id, label]) => { const item = figure(id); return <li key={id}><img src={item.src} alt={item.alt} loading="lazy" /><strong>{label}</strong></li>; })}</ul>
        <div className="sl-prose">
          <p>Every day at assembly, pupils come forward to speak about positive values and quotations.</p>
          <p>Through environmental programmes, they learn to care for the community and the natural world that sustains it. They are taught to think critically, and to be grateful to everyone who helps and supports them.</p>
          <p>Through service learning and school programmes such as Cleanliness Day, when pupils clean their own school, they learn to contribute to society.</p>
        </div>
      </div>
    </PageSection>
    {blocks.news({ category: "Leadership" })}
  </>;
}

// ---------- 8 · Events ----------
const Events = ({ blocks }) => <div id="events" className="anchor-block">{blocks.calendar()}</div>;

// ---------- 9 · Facilities at SRSS ----------
function Facilities() {
  return <PageSection id="facilities" eyebrow="Facilities at SRSS" title="Where pupils learn, play and reflect." intro="The library and classrooms, the assembly court and prayer hall, the main hall, the Remedial & SSEHV Lab and the indoor games arena.">
    <Suspense fallback={<div style={{ minHeight: "min(92vw, 620px)" }} />}><SpacesCarousel items={FACILITIES} /></Suspense>
    <p className="page-note"><More href="/school-life/campus">More about our campus</More></p>
  </PageSection>;
}

// ---------- 10 · Step inside SRSS. (stories, gallery and achievements) ----------
function StepInside({ blocks, entry }) {
  return <>
    <div id="gallery" className="anchor-block">{blocks.gallery({ lead: STEP_INSIDE_PHOTOS, eyebrow: "Step inside SRSS.", title: <>Moments from <em>school life.</em></> })}</div>
    <div id="stories" className="anchor-block">{blocks.news({ category: entry?.category })}</div>
  </>;
}

const PANELS = { "first-bell": FirstBell, "what-we-wear": WhatWeWear, "how-we-dine": HowWeDine, sports: Sports, "arts-culture": ArtsCulture, service: Service, leadership: Leadership, events: Events, facilities: Facilities, "step-inside": StepInside };
export const PANEL_IDS = Object.keys(PANELS);

export default function StudentLifePanels({ tab, ...props }) {
  const Panel = PANELS[tab] || FirstBell;
  // The panel loads after the page scrolls, so jump to a section inside it once it is here
  // (/student-life/how-we-dine#allergies, or an earlier address such as /student-life/achievements).
  useEffect(() => {
    const anchor = props.entry?.anchor;
    const target = window.location.hash.slice(1) || (anchor && anchor !== "student-life-tabs" ? anchor : "");
    if (target) window.setTimeout(() => document.getElementById(target)?.scrollIntoView(), 0);
  }, [tab, props.entry]);
  return <div className="student-life-panel" data-tab={tab}><Panel {...props} /></div>;
}
