import { useEffect, useState } from 'react';
import { CaretDown } from '@phosphor-icons/react/dist/csr/CaretDown';
import { academicSubjects, schoolHours, standards } from '../data/academics.js';

const REVEAL_TOPICS = [
  { id: 'syllabus', num: '01', title: 'Subjects & Syllabus', subtitle: 'KP2027 (Year 1), KSSR (Years 2–6) & DLP' },
  { id: 'journey', num: '02', title: 'Six-Year Journey', subtitle: 'Standard 1 Prema to Standard 6 Ananda' },
  { id: 'hours', num: '03', title: 'School Week & Hours', subtitle: '7.40 am start · Mon–Fri finishing times' },
  { id: 'specials', num: '04', title: 'SRSS Specials', subtitle: 'Mother-tongue languages, SSEHV & ICT' },
];

export default function AcademicOverview({ embedded = false }) {
  const [openTopic, setOpenTopic] = useState(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#school-hours') return 'hours';
    return 'syllabus';
  });

  useEffect(() => {
    if (!embedded) return undefined;
    const syncHash = () => {
      if (window.location.hash === '#school-hours') setOpenTopic('hours');
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [embedded]);

  if (embedded) {
    return (
      <section className="academic-learning is-embedded academic-progressive" id="learning" aria-labelledby="learning-title">
        <div className="academic-main academic-main-compact">
          <div className="academic-copy">
            <p className="eyebrow">Learning experience</p>
            <h2 id="learning-title">Strong foundations.<br />Open hearts.</h2>
            <p className="academic-intro">Rooted in Malaysia’s national curriculum, SRSS nurtures confident bilingual learners—teaching Science and Mathematics in English through the Dual Language Programme alongside Bahasa Malaysia fluency.</p>
            <a className="text-link" href="/learning">Explore the full curriculum</a>
          </div>
          <figure className="academic-photo">
            <img src="/assets/photos/processed/science-microscope-1600.jpg" alt="An SRSS pupil examining a specimen through a microscope during a science activity." width="1600" height="1200" loading="lazy" decoding="async" />
          </figure>
        </div>

        <div className="academic-reveal-shell" id="school-hours">
          <div className="academic-reveal-triggers" role="tablist" aria-label="Explore SRSS academics">
            {REVEAL_TOPICS.map((topic) => {
              const isOpen = openTopic === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  role="tab"
                  aria-selected={isOpen}
                  aria-expanded={isOpen}
                  aria-controls={`academic-panel-${topic.id}`}
                  className={`academic-reveal-trigger${isOpen ? ' is-open' : ''}`}
                  onClick={() => setOpenTopic((current) => (current === topic.id ? null : topic.id))}
                >
                  <span className="academic-reveal-num">{topic.num}</span>
                  <span className="academic-reveal-meta">
                    <strong>{topic.title}</strong>
                    <small>{topic.subtitle}</small>
                  </span>
                  <CaretDown size={15} weight="bold" className="academic-reveal-caret" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          {openTopic === 'syllabus' && (
            <div id="academic-panel-syllabus" className="academic-reveal-panel" role="tabpanel">
              <div className="academic-subjects academic-subjects-split">
                <div>
                  <h3>Standard 1 <span>KP2027</span></h3>
                  <p className="academic-syllabus">New Ministry of Education syllabus from 2027</p>
                  <p>{academicSubjects.standard1.join(' · ')}</p>
                </div>
                <div>
                  <h3>Standards 2–6 <span>KSSR</span></h3>
                  <p><strong>Core subjects:</strong> {academicSubjects.core.join(', ')}. History is a core subject in Standards 4–6.</p>
                  <p><strong>Non-core subjects:</strong> {academicSubjects.nonCore.join(', ')}.</p>
                </div>
              </div>
              <p className="academic-maths">Science and Mathematics are taught in English through the Dual Language Programme, while building familiarity with key Bahasa Malaysia terminology.</p>
            </div>
          )}

          {openTopic === 'journey' && (
            <div id="academic-panel-journey" className="academic-reveal-panel" role="tabpanel">
              <h3>Our six-year journey</h3>
              <p className="academic-panel-note">Each year level carries the name of a timeless value as pupils progress from Lower to Upper Primary.</p>
              <dl className="academic-standards academic-standards-inline">
                {standards.map((name, index) => (
                  <div key={name}><dt>Standard {index + 1}</dt><dd>{name}</dd></div>
                ))}
              </dl>
            </div>
          )}

          {openTopic === 'hours' && (
            <div id="academic-panel-hours" className="academic-reveal-panel academic-hours" role="tabpanel">
              <h3>The school week</h3>
              <p>7.40 am start · Monday–Friday</p>
              <table>
                <caption>School finishing times</caption>
                <thead><tr><th scope="col">Day</th><th scope="col">Standard 1</th><th scope="col">Standards 2–6</th></tr></thead>
                <tbody>{schoolHours.map(({ days, standard1, standards2to6 }) => <tr key={days}><th scope="row">{days}</th><td>{standard1}</td><td>{standards2to6}</td></tr>)}</tbody>
              </table>
              <p className="academic-weekend">Occasional weekend events offer further enrichment.</p>
            </div>
          )}

          {openTopic === 'specials' && (
            <div id="academic-panel-specials" className="academic-reveal-panel" role="tabpanel">
              <div className="academic-specials-cards">
                <article><strong>Mother-tongue classes</strong><p>Supplementary Tamil, Chinese and Telugu classes honouring Malaysia’s multicultural heritage.</p></article>
                <article><strong>SSEHV</strong><p>Sathya Sai Education in Human Values woven into weekly lessons and reflection.</p></article>
                <article><strong>ICT</strong><p>Age-appropriate Information and Communication Technology for safe, confident digital fluency.</p></article>
              </div>
              <p className="academic-panel-link"><a className="text-link" href="/learning/srss-specials">Explore SRSS Specials →</a></p>
            </div>
          )}
        </div>
      </section>
    );
  }

  return <section className="academic-learning" id="learning" aria-labelledby="learning-title">
    <div className="academic-main">
      <div className="academic-copy" data-reveal="">
        <p className="eyebrow">Learning experience</p>
        <h2 id="learning-title">Strong foundations.<br />Open hearts.</h2>
        <p className="academic-intro">Rooted in Malaysia’s national curriculum, SRSS nurtures confident learners with a global outlook. Bahasa Malaysia is the main language of instruction, with English woven through the curriculum and school life.</p>
        <p>Science and Mathematics are taught in English through the Dual Language Programme, while pupils also build familiarity with key terminology in Bahasa Malaysia.</p>
        <div className="academic-subjects">
          <div><h3>Standard 1 <span>KP2027</span></h3><p className="academic-syllabus">New Ministry of Education syllabus from 2027</p><p>{academicSubjects.standard1.join(' · ')}</p></div>
          <div><h3>Standards 2–6 <span>KSSR</span></h3><p><strong>Core subjects:</strong> {academicSubjects.core.join(', ')}. History is a core subject in Standards 4–6.</p><p><strong>Non-core subjects:</strong> {academicSubjects.nonCore.join(', ')}.</p></div>
        </div>
        <p className="academic-maths">Mathematics develops arithmetic, logical reasoning and problem-solving, supported by understanding in English and Bahasa Malaysia.</p>
        <a className="text-link" href="/learning">Explore the curriculum</a>
      </div>
      <figure className="academic-photo" data-reveal="image"><img src="/assets/photos/processed/science-microscope-1600.jpg" alt="An SRSS pupil examining a specimen through a microscope during a science activity." width="1600" height="1200" loading="lazy" decoding="async" /></figure>
    </div>
    <div className="academic-essentials">
      <div><h3>Our six-year journey</h3><dl className="academic-standards">{standards.map((name, index) => <div key={name}><dt>Standard {index + 1}</dt><dd>{name}</dd></div>)}</dl></div>
      <div className="academic-hours" id="school-hours"><h3>The school week</h3><p>7.40 am start · Monday–Friday</p><table><caption>School finishing times</caption><thead><tr><th scope="col">Day</th><th scope="col">Standard 1</th><th scope="col">Standards 2–6</th></tr></thead><tbody>{schoolHours.map(({ days, standard1, standards2to6 }) => <tr key={days}><th scope="row">{days}</th><td>{standard1}</td><td>{standards2to6}</td></tr>)}</tbody></table><p className="academic-weekend">Occasional weekend events offer further enrichment.</p></div>
      <div className="academic-extra"><h3>Beyond the core</h3><p><strong>Mother-tongue classes</strong><br />Tamil, Chinese and Telugu</p><p><strong>SSEHV</strong><br />Sathya Sai Education in Human Values</p><p><strong>ICT</strong><br />Information and Communication Technology</p></div>
    </div>
  </section>;
}

export function ActiveBodies({ embedded = false }) {
  const reveal = embedded ? {} : { 'data-reveal': '' };
  const revealImage = embedded ? {} : { 'data-reveal': 'image' };
  return <section className={`active-bodies${embedded ? ' is-embedded' : ''}`} id="active-bodies" aria-labelledby="active-bodies-title">
    <figure className="active-bodies-photo" {...revealImage}><img src="/assets/photos/processed/football-match-1600.jpg" alt="SRSS pupils competing in a football match." width="1600" height="900" loading="lazy" decoding="async" /></figure>
    <div className="active-bodies-copy" {...reveal}>
      <p className="eyebrow">Co-curricular life</p>
      <h2 id="active-bodies-title">Active bodies.<br />Confident spirits.</h2>
      <p>Sports clubs, chess lessons, co-curricular activities and community programmes give children space to build strength, confidence, discipline and friendships. They learn to practise with commitment, compete fairly and support one another.</p>
      <div className="active-bodies-achievement"><h3>2025 and 2026 · KLIFA state football champions</h3><p>In the KL Indian Football Association (KLIFA) tournaments, our boys’ team were state champions and national runners-up in both years, and our girls’ team were state runners-up.</p></div>
      <p>Chess lessons and tournament participation develop concentration, strategic thinking and patience. Alongside sports, Scouts, visual arts, music, and signature initiatives such as <strong>Walk for Values</strong>, recycling and tree planting unite Head, Heart and Hands so children discover their strengths and grow through service and challenge.</p>
      <a className="text-link" href="/learning/co-curricular">Explore sports and co-curricular life</a>
    </div>
  </section>;
}
