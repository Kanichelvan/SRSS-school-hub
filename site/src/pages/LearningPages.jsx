// Dedicated Learning pages — Website Architecture v3.0:
// /learning (Curriculum & School Hours), /learning/methodologies (Values & Methodologies),
// /learning/srss-specials (SSEHV, Mother Tongue Languages & ICT), /learning/co-curricular (Sports, Enrichment & Support).
import { useState } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { BookOpen } from "@phosphor-icons/react/dist/csr/BookOpen";
import { Desktop } from "@phosphor-icons/react/dist/csr/Desktop";
import { GlobeHemisphereEast } from "@phosphor-icons/react/dist/csr/GlobeHemisphereEast";
import { Heart } from "@phosphor-icons/react/dist/csr/Heart";
import { HERO_PHOTOS } from "../components/HeroPhoto.jsx";
import { FaqList, FAQ_TOPICS } from "../components/Faq.jsx";
import { Closing, ContentBody, Directory, LearningApproach, PageHero, PageSection } from "./SitePages.jsx";
import { MethodologiesInfographic } from "./VisionMissionSections.jsx";
import "./about-network.css";

const LEARNING_NAV = [
  ["Curriculum & Hours", "/learning", "learning"],
  ["Values & Methodologies", "/learning/methodologies", "learningMethodologies"],
  ["SRSS Specials", "/learning/srss-specials", "learningSpecials"],
  ["Sports, Enrichment & Support", "/learning/co-curricular", "learningCoCurricular"],
];

function LearningSubnav({ current }) {
  return (
    <nav className="about-journey-nav" aria-label="Explore Learning at SRSS">
      <div className="about-inner">
        <div className="about-journey-links journey-desktop">
          {LEARNING_NAV.map(([label, href, key], i) => (
            <a key={href} href={href} aria-current={current === key ? "page" : undefined}>
              <small>{String(i + 1).padStart(2, "0")}</small>{label}
            </a>
          ))}
        </div>
        <details className="journey-mobile">
          <summary>Explore Learning <span>{LEARNING_NAV.find(([, , k]) => k === current)?.[0] || "Learning"} ▾</span></summary>
          <div className="about-journey-links">
            {LEARNING_NAV.map(([label, href, key], i) => (
              <a key={href} href={href} aria-current={current === key ? "page" : undefined}>
                <small>{String(i + 1).padStart(2, "0")}</small>{label}
              </a>
            ))}
          </div>
        </details>
      </div>
    </nav>
  );
}

// 02.1 — /learning (Curriculum & School Hours)
export function LearningOverviewPage({ blocks, faqs, extra }) {
  return (
    <main id="main" className="site-page">
      <LearningSubnav current="learning" />
      <PageHero
        eyebrow="Learning at SRSS · Curriculum & School Hours"
        title={<>Every Child.<br /><em>Every Possibility.</em></>}
        photo={HERO_PHOTOS.reflection}
        actions={<>
          <a className="primary-button" href="#curriculum">Curriculum &amp; Hours</a>
          <a className="text-button" href="/learning/srss-specials">Explore SRSS Specials</a>
        </>}
      >
        <p>Malaysia’s national primary curriculum (KP2027 &amp; KSSR) taught with Dual Language Programme fluency, small classes and Sathya Sai Educare at its heart.</p>
      </PageHero>

      <Directory path="/learning" title="Explore Learning at SRSS" />

      <div id="curriculum" className="anchor-block">{blocks.learning()}</div>

      <PageSection id="curriculum-questions" eyebrow="Curriculum & assessment" title="Learning, explained.">
        <FaqList items={faqs} questions={FAQ_TOPICS.curriculum} idPrefix="curriculum" firstOpen />
      </PageSection>

      <PageSection id="learning-journey" eyebrow="The learning journey" title="Standard 1 to Standard 6." tone="ivory">
        <FaqList items={faqs} questions={FAQ_TOPICS.journey} idPrefix="journey" firstOpen />
        <p className="page-note">
          Joining Standard 1 in 2027? <a className="text-link" href="/admissions/year-1-orientation-2027">Read the Year 1 Orientation 2027 guide <ArrowRight size={15} aria-hidden="true" /></a>
        </p>
      </PageSection>

      {extra && <section className="page-inner"><ContentBody content={extra} /></section>}

      <Closing title="See how values and special programmes enrich every week.">
        <a className="primary-button" href="/learning/srss-specials">Explore SRSS Specials</a>
        <a className="text-button" href="/learning/methodologies">Values &amp; Methodologies</a>
      </Closing>
    </main>
  );
}

// 02.2 — /learning/methodologies (Values & Methodologies)
export function LearningMethodologiesPage({ blocks, extra }) {
  return (
    <main id="main" className="site-page about-network">
      <LearningSubnav current="learningMethodologies" />
      <PageHero
        eyebrow="Learning · Values & Methodologies"
        title={<>Values Lived.<br /><em>Learning Transformed.</em></>}
        photo={HERO_PHOTOS.welcome}
        actions={<>
          <a className="primary-button" href="#methodologies">Explore the 9 Methodologies</a>
          <a className="text-button" href="/about/sai-educare">Sai Educare Philosophy</a>
        </>}
      >
        <p>At SRSS, human values are not an add-on. They shape how lessons are taught, how mornings begin, and how children learn to think, feel and act with conscience.</p>
      </PageHero>

      <LearningApproach />

      <div id="human-values" className="anchor-block">{blocks.values()}</div>

      <MethodologiesInfographic />

      {extra && <section className="page-inner"><ContentBody content={extra} /></section>}

      <Closing title="Discover the special programmes that set SRSS apart.">
        <a className="primary-button" href="/learning/srss-specials">Explore SRSS Specials</a>
        <a className="text-button" href="/school-life/before-the-first-bell">Before the First Bell</a>
      </Closing>
    </main>
  );
}

// 02.3 — /learning/srss-specials (SSEHV, Mother Tongue Languages, ICT Classes)
const SSEHV_TECHNIQUES = [
  ["01", "Silent Sitting", "Ten minutes of calm, guided mindfulness each morning before lessons begin—settling attention, awareness and composure."],
  ["02", "Storytelling", "Cultural narratives, fables and real-life stories that invite children to explore honesty, courage, kindness and consequences."],
  ["03", "Group Singing", "Shared melodies and meaningful lyrics that nurture joy, harmony, gratitude and a sense of belonging."],
  ["04", "Prayers & Inspirational Quotations", "Universal reflections and positive thoughts that connect classroom ideals with everyday speech and choices."],
  ["05", "Group Activities", "Games, role-play, creative tasks and cooperative projects that practise teamwork, fairness and selfless service."],
];

const LANGUAGES = [
  {
    key: "tamil",
    script: "தமிழ்",
    name: "Tamil",
    summary: "Connecting pupils with Tamil language, literary heritage, clear expression and cultural appreciation.",
    highlights: ["Reading, writing and spoken fluency", "Cultural stories, poetry and moral values", "Builds confidence and pride in heritage"],
  },
  {
    key: "chinese",
    script: "中文",
    name: "Chinese (Mandarin)",
    summary: "Developing practical communication in Mandarin alongside appreciation of Chinese cultural traditions.",
    highlights: ["Character recognition, listening and speaking", "Everyday conversation and cultural appreciation", "Broadens multilingual capability in Malaysia"],
  },
  {
    key: "telugu",
    script: "తెలుగు",
    name: "Telugu",
    summary: "Offering pupils an opportunity to explore Telugu language, heritage and cultural traditions.",
    highlights: ["Foundational literacy and spoken familiarity", "Cultural songs, stories and family connection", "Celebrates diversity within our Malaysian community"],
  },
];

const ICT_PILLARS = [
  ["Foundational Digital Literacy", "Age-appropriate computer skills—typing, document creation, presentations and structured problem-solving across primary years."],
  ["Inquiry & Creative Tools", "Using technology thoughtfully to support classroom research, visual projects and collaborative learning."],
  ["Safe & Responsible Citizenship", "Guided by our Online Safeguarding and Acceptable Use principles, pupils learn digital kindness, privacy awareness and healthy screen habits."],
];

export function LearningSpecialsPage({ extra }) {
  const [activeLang, setActiveLang] = useState(0);
  const currentLang = LANGUAGES[activeLang];

  return (
    <main id="main" className="site-page">
      <LearningSubnav current="learningSpecials" />
      <PageHero
        eyebrow="Learning · SRSS Specials"
        title={<>SSEHV, Mother Tongue<br /><em>&amp; ICT Classes.</em></>}
        photo={HERO_PHOTOS.pledge}
        actions={<>
          <a className="primary-button" href="#ssehv">Explore SSEHV</a>
          <a className="text-button" href="#mother-tongue">Mother Tongue Languages</a>
          <a className="text-button" href="#ict">ICT Classes</a>
        </>}
      >
        <p>Beyond Malaysia’s core national subjects, every SRSS pupil experiences three signature programmes: Sathya Sai Education in Human Values (SSEHV), supplementary Mother Tongue language classes, and practical ICT education.</p>
      </PageHero>

      <section className="specials-trio page-inner" aria-label="Three SRSS Specials">
        <a href="#ssehv" className="specials-trio-card">
          <Heart size={26} weight="duotone" aria-hidden="true" />
          <strong>SSEHV</strong>
          <span>Sathya Sai Education in Human Values — experiential character formation</span>
        </a>
        <a href="#mother-tongue" className="specials-trio-card">
          <GlobeHemisphereEast size={26} weight="duotone" aria-hidden="true" />
          <strong>Mother Tongue Languages</strong>
          <span>Supplementary classes in Tamil, Chinese and Telugu alongside BM &amp; English</span>
        </a>
        <a href="#ict" className="specials-trio-card">
          <Desktop size={26} weight="duotone" aria-hidden="true" />
          <strong>ICT Classes</strong>
          <span>Age-appropriate digital literacy, creativity and responsible online habits</span>
        </a>
      </section>

      <PageSection
        id="ssehv"
        eyebrow="01 · Character & Conscience"
        title="Sathya Sai Education in Human Values (SSEHV)."
        intro="A distinctive pillar of the SRSS week, SSEHV complements academic lessons by drawing out the five universal human values—Truth, Right Conduct, Peace, Love and Non-violence—through five experiential teaching techniques."
      >
        <div className="specials-ssehv-grid">
          {SSEHV_TECHNIQUES.map(([num, title, body]) => (
            <article key={title} className="specials-ssehv-card">
              <span>{num}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <p className="page-note">
          SSEHV is non-denominational and welcomes families of every faith. <a className="text-link" href="/school-life/before-the-first-bell">Explore our morning Silent Sitting &amp; assembly guide <ArrowRight size={15} aria-hidden="true" /></a>
        </p>
      </PageSection>

      <PageSection
        id="mother-tongue"
        eyebrow="02 · Multilingual Heritage"
        title="Mother Tongue Languages."
        intro="Alongside Bahasa Malaysia and English (including Dual Language Programme Science and Mathematics), SRSS offers supplementary mother-tongue classes so children stay rooted in heritage while appreciating Malaysia’s diverse cultures."
        tone="ivory"
      >
        <div className="specials-lang-panel">
          <div className="specials-lang-tabs" role="tablist" aria-label="Mother tongue languages at SRSS">
            {LANGUAGES.map((lang, index) => (
              <button
                key={lang.key}
                type="button"
                role="tab"
                aria-selected={activeLang === index}
                aria-controls="specials-lang-detail"
                onClick={() => setActiveLang(index)}
              >
                <span className="specials-lang-script">{lang.script}</span>
                <strong>{lang.name}</strong>
              </button>
            ))}
          </div>
          <div id="specials-lang-detail" className="specials-lang-detail" role="tabpanel" aria-live="polite">
            <p className="eyebrow">Supplementary Language Class</p>
            <h3>{currentLang.name} <em>({currentLang.script})</em></h3>
            <p>{currentLang.summary}</p>
            <ul>
              {currentLang.highlights.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p className="page-note">Please check with the school office for language options available for your child’s standard and timetable.</p>
          </div>
        </div>
      </PageSection>

      <PageSection
        id="ict"
        eyebrow="03 · Future-Ready Skills"
        title="Information & Communication Technology (ICT)."
        intro="Preparing young learners for a changing world means pairing practical digital skills with strong ethics, safety and critical thinking."
      >
        <div className="governance-grid">
          {ICT_PILLARS.map(([title, body]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <p className="page-note">
          Read how we protect children online in our <a className="text-link" href="/legal/online-safeguarding">Child Protection &amp; Online Safeguarding Policy <ArrowRight size={15} aria-hidden="true" /></a>
        </p>
      </PageSection>

      {extra && <section className="page-inner"><ContentBody content={extra} /></section>}

      <Closing title="See how children grow beyond the classroom.">
        <a className="primary-button" href="/learning/co-curricular">Sports, Enrichment &amp; Support</a>
        <a className="text-button" href="/learning">Back to Curriculum &amp; Hours</a>
      </Closing>
    </main>
  );
}

// 02.4 — /learning/co-curricular (Sports, Enrichment & Support)
export function LearningCoCurricularPage({ blocks, extra }) {
  return (
    <main id="main" className="site-page">
      <LearningSubnav current="learningCoCurricular" />
      <PageHero
        eyebrow="Learning · Sports, Enrichment & Support"
        title={<>Active Bodies.<br /><em>Every Learner Supported.</em></>}
        photo={HERO_PHOTOS.assembly}
        actions={<>
          <a className="primary-button" href="#active-bodies">Sports &amp; Enrichment</a>
          <a className="text-button" href="#support">Learning Support</a>
        </>}
      >
        <p>Sports, chess, Scouts, visual arts, music, reading culture and attentive learning support help every child discover strengths and grow with confidence.</p>
      </PageHero>

      {blocks.activeBodies()}

      <PageSection
        id="library"
        eyebrow="Reading & Library"
        title="Growing a lifelong love of reading."
        intro="Our library, classroom reading corners and Malaysia’s Buku NILAM reading programme encourage curiosity, imagination and independent discovery in English and Bahasa Malaysia."
        tone="ivory"
      >
        <div className="governance-grid">
          <article>
            <h3>School Library</h3>
            <p>A welcoming space for quiet reading, storytelling, inquiry and developing independent study habits from Standard 1 onwards.</p>
          </article>
          <article>
            <h3>Buku NILAM</h3>
            <p>Pupils record and reflect on the books they read throughout the year, building fluency, vocabulary and a habit of reading for joy.</p>
          </article>
          <article>
            <h3>Service &amp; Stewardship</h3>
            <p>Through Walk for Values, recycling, tree planting and student leadership, pupils turn care for people and nature into practical action.</p>
          </article>
        </div>
      </PageSection>

      <PageSection
        id="support"
        eyebrow="Supporting every child"
        title="Recognise, support and grow—together."
        intro="With small classes (~1:20 teacher-to-pupil ratio) and attentive teaching, children who need extra encouragement or targeted guidance are noticed early."
      >
        <div className="network-three-features">
          <article>
            <span>01</span>
            <h3>Recognise</h3>
            <p>Notice individual strengths and identify learning difficulties early through continuous classroom observation and conversation.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Support</h3>
            <p>Partner closely with parents to provide thoughtful strategies, encouragement and targeted small-group support.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Grow</h3>
            <p>Build confidence, celebrate steady progress and adjust guidance as each child matures from Standard 1 to Standard 6.</p>
          </article>
        </div>
        <p className="page-note">
          <BookOpen size={16} aria-hidden="true" style={{ verticalAlign: "-3px", marginRight: "6px" }} />
          Explore the spaces where children learn and play: <a className="text-link" href="/school-life/campus">Campus &amp; Learning Spaces <ArrowRight size={15} aria-hidden="true" /></a>
        </p>
      </PageSection>

      {extra && <section className="page-inner"><ContentBody content={extra} /></section>}

      <Closing title="Step inside everyday life at SRSS.">
        <a className="primary-button" href="/school-life">Explore School Life</a>
        <a className="text-button" href="/admissions">Admissions &amp; Visits</a>
      </Closing>
    </main>
  );
}
