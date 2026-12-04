import { ArrowRight } from '@phosphor-icons/react/dist/csr/ArrowRight';
import { srssVoices } from '../data/voices.js';
import { BOARD, OFFICE, SENIOR_ASSISTANT_PROFILES, SENIOR_TEAM, TEACHERS, VOLUNTEERS } from '../data/people.js';
import { contact, safeguardingLead } from '../legal/registry.js';
import { AboutJourneyNav } from './AboutNetwork.jsx';
import { ContentBody } from './SitePages.jsx';

function DirectoryGrid({ people }) {
  return (
    <div className="people-directory-grid">
      {people.map((person) => (
        <article className="people-directory-card" key={person.name}>
          <span className="people-monogram" aria-hidden="true">
            {person.name.split(/\s+/).filter((w) => !['Dr', 'Mr', 'Ms', 'Mrs', 'B', 'V'].includes(w.replace('.', ''))).map((w) => w[0]).slice(0, 2).join('')}
          </span>
          <div>
            <h3>{person.name}</h3>
            <p>{person.role}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

// Visual Organisation Chart matching the School's governance and operational hierarchy:
// SSIOM / Sekolah Rendah Sathya Berhad -> Board of Governors & Governance -> Sekolah Rendah Sathya Sai Administration
// (Principal -> (1) Senior Assistant of Academic, (2) Senior Assistant of Student Affairs, (3) Senior Assistant of Co-Curriculum
//  -> parallel 04 · Our Educators & 05 · Our Support Team [Support Staff, Volunteers, PTA]).
function SchoolOrgChart() {
  return (
    <div className="srss-org-tree" aria-label="Sekolah Rendah Sathya Sai organisation chart">
      <div className="org-tier org-tier-root">
        <a href="#governance" className="org-box org-box-navy">
          <span className="org-step">01 · Parent &amp; Governing Entity</span>
          <strong>SSIOM / Sekolah Rendah Sathya Berhad</strong>
          <small>Sathya Sai International Organisation of Malaysia (PPM-001-14-10081983) &amp; Registered Governing Entity (263453-U)</small>
        </a>
      </div>

      <div className="org-stem" aria-hidden="true" />

      <div className="org-tier">
        <a href="#governance" className="org-box org-box-gold">
          <span className="org-step">02 · Governance</span>
          <strong>Board of Governors &amp; Governance</strong>
          <small>Institutional stewardship, financial oversight &amp; long-term direction ({BOARD.length} Governors)</small>
        </a>
      </div>

      <div className="org-stem" aria-hidden="true" />

      <div className="org-admin-core">
        <div className="org-admin-banner">
          <span className="org-step">03 · Sekolah Rendah Sathya Sai Administration</span>
          <strong>SMIPS Code WDA0001</strong>
        </div>

        <a href="#leadership" className="org-box org-box-principal">
          <span className="org-step">School Leader</span>
          <strong>Principal</strong>
          <small>Uma Devi Jenes Nayagam</small>
        </a>

        <div className="org-branch-lines org-branch-lines-3" aria-hidden="true" />

        <div className="org-assistants-row">
          <a href="#leadership" className="org-box">
            <span className="org-step">1 · Academic Leadership</span>
            <strong>Senior Assistant of Academic</strong>
            <small>Ravi Balan · Curriculum, teaching &amp; learning</small>
          </a>
          <a href="#leadership" className="org-box">
            <span className="org-step">2 · Student Affairs</span>
            <strong>Senior Assistant of Student Affairs</strong>
            <small>Vasanthi Devi Subramaniam · Welfare, discipline &amp; student affairs</small>
          </a>
          <a href="#leadership" className="org-box">
            <span className="org-step">3 · Co-Curriculum</span>
            <strong>Senior Assistant of Co-Curriculum</strong>
            <small>Pei Phing Elaine Ong · Sports, clubs, societies &amp; uniformed units</small>
          </a>
        </div>

        <div className="org-branch-lines org-branch-lines-2" aria-hidden="true" />

        <div className="org-teams-row">
          <a href="#educators" className="org-box org-box-educators">
            <span className="org-step">04 · Our Educators</span>
            <strong>Teachers</strong>
            <small>{TEACHERS.length} classroom &amp; specialist educators — mentors and living examples of human values</small>
          </a>

          <div className="org-support-box" aria-label="Our Support Team">
            <p className="org-step">05 · Our Support Team</p>
            <ul>
              <li>
                <a href="#community-team">
                  <strong>1 · Support Staff</strong>
                  <span>School office, daily operations, care &amp; security</span>
                </a>
              </li>
              <li>
                <a href="#community-team">
                  <strong>2 · Volunteers</strong>
                  <span>SSIOM &amp; specialist community volunteers</span>
                </a>
              </li>
              <li>
                <a href="#pta">
                  <strong>3 · PTA</strong>
                  <span>Parent–Teacher Association &amp; family partnership</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OurPeople({ extra, onVisit }) {
  const principal = srssVoices.find((person) => person.id === 'principal');
  const academics = srssVoices.find((person) => person.id === 'academics');
  const seniorAssistants = [
    ...(academics
      ? [{
          id: academics.id,
          name: academics.name,
          role: academics.role,
          image: academics.image,
          alt: academics.alt,
          summary: academics.excerpt,
          href: '/about/voices#academics',
          linkLabel: 'Read his reflection',
        }]
      : []),
    ...SENIOR_TEAM.map((person) => ({
      id: person.name,
      name: person.name,
      role: person.role,
      ...(SENIOR_ASSISTANT_PROFILES[person.name] || {}),
    })),
  ];
  return (
    <main id="main" className="site-page people-page">
      <AboutJourneyNav page="people" />

      <section className="landing-hero people-hero" id="top">
        <div className="page-inner landing-hero-grid people-hero-grid">
          <div className="people-hero-copy">
            <p className="eyebrow">04 · Leadership, Educators &amp; Governance</p>
            <h1>A community<br /><em>in service of every child.</em></h1>
            <div className="landing-hero-copy">
              <p>How Sekolah Rendah Sathya Sai is governed and led, and the educators, support staff, volunteers and parents who bring Human Excellence to life every day.</p>
            </div>
          </div>
        </div>
        <div className="people-hero-backdrop" aria-hidden="true">
          <img
            src="/assets/heritage/srss-dharma-institute-sunset.jpg"
            alt=""
            width="1024"
            height="576"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </section>

      <nav className="people-section-nav page-inner" aria-label="On this page">
        <a href="#org-chart">Organisation Chart</a>
        <a href="#governance">Board &amp; Governance</a>
        <a href="#leadership">School Leadership</a>
        <a href="#educators">Our Educators</a>
        <a href="#community-team">Support Staff, Volunteers &amp; PTA</a>
      </nav>

      <section className="people-section page-inner" id="org-chart" aria-labelledby="org-chart-title">
        <header>
          <p className="eyebrow">Structure &amp; accountability</p>
          <h2 id="org-chart-title">School Organisation Chart</h2>
          <p>Clear stewardship from SSIOM and Sekolah Rendah Sathya Berhad through our Board of Governors, school leadership, teachers and supporting school community.</p>
        </header>
        <SchoolOrgChart />
      </section>

      <section className="people-team-band" id="governance" aria-labelledby="governance-title">
        <div className="people-section page-inner">
          <header>
            <p className="eyebrow">01 · Governance &amp; Stewardship</p>
            <h2 id="governance-title">Board of Governors &amp; Institutional Structure</h2>
            <p className="people-entity">Sekolah Rendah Sathya Berhad (263453-U)</p>
            <p>Stewardship of the school’s not-for-profit purpose, governance, safeguarding and long-term development.</p>
          </header>

          <div className="governance-grid people-governance-grid">
            <article>
              <h3>Sathya Sai International Organisation of Malaysia (SSIOM)</h3>
              <p>The parent organisation of SRSS — a Malaysian non-profit organisation registered with the Registrar of Societies (PPM-001-14-10081983). SSIOM supports the School’s mission and owns the SRSS Digital Hub platform.</p>
            </article>
            <article>
              <h3>Sekolah Rendah Sathya Berhad</h3>
              <p>The registered governing entity of the School (263453-U), a company limited by guarantee. Its Board of Governors oversees institutional administration, financial stewardship and governance.</p>
            </article>
            <article>
              <h3>Sekolah Rendah Sathya Sai</h3>
              <p>A private primary school registered with the Ministry of Education Malaysia (SMIPS Code WDA0001), led day to day by the Principal and the school leadership team.</p>
            </article>
          </div>

          <h3 className="people-group-title">Board of Governors</h3>
          <DirectoryGrid people={BOARD} />

          <div className="people-accountability" id="accountability">
            <h3>Policies &amp; how to raise a concern</h3>
            <ul className="resource-list">
              <li><a href="/legal"><strong>School legal &amp; governance policies</strong><span>Privacy, child safeguarding, terms and institutional policies</span><ArrowRight size={16} aria-hidden="true" /></a></li>
              <li><a href="/legal/accessibility-complaints"><strong>Complaints and escalation</strong><span>How concerns are reviewed and escalated where needed</span><ArrowRight size={16} aria-hidden="true" /></a></li>
              <li><a href="/legal/child-safeguarding#s-4"><strong>Safeguarding contacts</strong><span>{safeguardingLead.title}: {safeguardingLead.name}</span><ArrowRight size={16} aria-hidden="true" /></a></li>
            </ul>
            <p className="page-note">The Principal is the first point of contact through the school office on <a href={contact.phoneHref}>{contact.phone}</a>. Concerns about the Principal go to the Chair of the Board of Governors, Dr Maniam.</p>
          </div>
        </div>
      </section>

      <section className="people-section page-inner" id="leadership" aria-labelledby="leadership-title">
        <header>
          <p className="eyebrow">02 · Sekolah Rendah Sathya Sai Administration</p>
          <h2 id="leadership-title">Principal &amp; School Leadership</h2>
          <p>Leadership through service and example: caring for every child’s wellbeing, supporting educators and safeguarding the school’s educational mission.</p>
        </header>
        {principal && (
          <article className="people-principal-card">
            <img src={principal.image} alt={principal.alt} width="819" height="1024" loading="lazy" />
            <div className="people-leader-body">
              <p className="eyebrow">{principal.role}</p>
              <h3>{principal.name}</h3>
              <p>{principal.excerpt}</p>
              <a className="text-link" href="/about/voices#principal-welcome">
                Read the Principal’s welcome →
              </a>
            </div>
          </article>
        )}
        <h3 className="people-group-title">Senior Assistants</h3>
        <div className="people-senior-assistants">
          {seniorAssistants.map((person) => (
            <article className="people-senior-card" key={person.id}>
              {person.image && (
                <div className="people-senior-portrait">
                  <img src={person.image} alt={person.alt || `Portrait of ${person.name}, ${person.role}`} width="819" height="1024" loading="lazy" />
                </div>
              )}
              <div className="people-leader-body">
                <p className="eyebrow">{person.role}</p>
                <h3>{person.name}</h3>
                {person.summary && <p>{person.summary}</p>}
                {person.href && (
                  <a className="text-link" href={person.href}>
                    {person.linkLabel} →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="people-team-band" id="educators" aria-labelledby="educators-title">
        <div className="people-section page-inner">
          <header>
            <p className="eyebrow">03 · Our Educators</p>
            <h2 id="educators-title">Teachers Who Lead by Example</h2>
            <p>A teacher’s influence reaches far beyond classroom lessons. In Sathya Sai Education, educators combine professional skill with patience, integrity, compassion and ongoing professional growth so children learn from who we are.</p>
          </header>
          <DirectoryGrid people={TEACHERS} />
          {extra?.people?.length > 0 && (
            <div className="people-published">
              <h3 className="people-group-title">Additional team profiles</h3>
              <div className="people-profile-grid">
                {extra.people.map((person, index) => (
                  <article className="people-profile" key={index}>
                    {person.image && <img src={person.image} alt={person.imageAlt || person.name} loading="lazy" />}
                    <div><h3>{person.name}</h3><p>{person.role}</p></div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="people-section page-inner" id="community-team" aria-labelledby="community-team-title">
        <header>
          <p className="eyebrow">04 · Our Support Team</p>
          <h2 id="community-team-title">Support Staff, Volunteers &amp; PTA</h2>
          <p>Administration, daily care, specialist volunteers and our Parent–Teacher Association work alongside our teachers to sustain a safe, caring school community.</p>
        </header>

        <div className="people-support-columns">
          <div>
            <h3 className="people-group-title">Support Staff</h3>
            <DirectoryGrid people={OFFICE} />
          </div>
          <div>
            <h3 className="people-group-title">Volunteers</h3>
            <DirectoryGrid people={VOLUNTEERS} />
            <p className="page-note"><a className="text-link" href="/community/get-involved#volunteer">Offer to volunteer with SRSS →</a></p>
          </div>
        </div>

        <div className="people-pta-pending" id="pta">
          <h3>Parent–Teacher Association (PTA)</h3>
          <p>Parents and teachers collaborate closely in support of children’s learning, school celebrations and community initiatives. Committee details are published here as confirmed each academic year.</p>
          <p className="page-note"><a className="text-link" href="/admissions/parent-partnership">Read the Parent–School Partnership Agreement →</a></p>
        </div>
      </section>

      {extra && (extra.sections?.length > 0 || extra.documents?.length > 0) && (
        <section className="page-inner"><ContentBody content={extra} /></section>
      )}

      <section className="people-voices-link">
        <div className="page-inner">
          <p className="eyebrow">Next in About SRSS</p>
          <h2>Hear from our Principal, educators, parents &amp; alumni.</h2>
          <p>Read the Principal’s welcome, long-form educator and pioneer-alumna reflections, and voices from across our school community.</p>
          <div className="landing-hero-actions">
            <a className="primary-button" href="/about/voices">Read Community Voices</a>
            {onVisit && <button type="button" className="text-button" onClick={onVisit}>Book a visit</button>}
          </div>
        </div>
      </section>
    </main>
  );
}
