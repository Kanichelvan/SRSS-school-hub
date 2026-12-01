import { useEffect, useRef, useState } from 'react';
import HeroPhoto, { HERO_PHOTOS } from '../components/HeroPhoto.jsx';
import ValuesGarden from '../components/ValuesGarden.jsx';
import { ContentBody, IntegralFramework } from './SitePages.jsx';
import { schoolMoments } from '../data/schoolMoments.js';
import { aboutValues } from '../data/about.js';
import { PURE_LIFE } from '../data/familyPolicies.js';
import { aboutJourney, dimensions, valuesInLife, dayMoments, exampleJourney } from '../data/aboutNetwork.js';
import { VisionMissionCards, OurInspirationSection, MethodologiesInfographic } from './VisionMissionSections.jsx';
import './about-network.css';
import './family.css';

const moment = id => schoolMoments.find(item => item.id === id);
const sports = moment('running-on-field');
const culture = moment('lion-dance');
const school = moment('assembly-school-facade');

function Photo({image,caption,priority=false}) { return <figure className="network-photo"><HeroPhoto image={image} priority={priority}/>{caption&&<figcaption>{caption}</figcaption>}</figure>; }
function Intro({eyebrow,title,accent,children,image}) { return <header className="network-hero"><div className="about-inner network-hero-grid"><div><p className="eyebrow">{eyebrow}</p><h1>{title}{accent&&<><br/><em>{accent}</em></>}</h1><div className="network-hero-copy">{children}</div></div>{image&&<Photo image={image} priority/>}</div></header>; }
function Section({id,eyebrow,title,children,dark=false}) { return <section id={id} className={`about-network-section${dark?' network-navy':''}`}><div className="about-inner"><div className="about-network-section-heading" data-reveal>{eyebrow&&<p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2></div>{children}</div></section>; }
function Reflection({children}) { return <aside className="network-reflection about-inner"><p className="eyebrow">A thought to reflect upon</p><p>{children}</p></aside>; }

export function AboutJourneyNav({page}) {
 const links=<><a href="/about">About SRSS</a>{aboutJourney.map((item,i)=><a key={item.key} href={item.path} aria-current={item.key===page?'page':undefined}><small>{String(i+1).padStart(2,'0')}</small>{item.short}</a>)}</>;
 return <nav className="about-journey-nav" aria-label="Explore About SRSS"><div className="about-inner"><div className="about-journey-links journey-desktop">{links}</div><details className="journey-mobile"><summary>Explore About SRSS <span>{aboutJourney.find(p=>p.key===page)?.short || 'Our school'} ▾</span></summary><div className="about-journey-links">{links}</div></details></div></nav>;
}

function Continue({page,onVisit}) {
 const i=aboutJourney.findIndex(p=>p.key===page);
 const next=aboutJourney[(i+1+aboutJourney.length)%aboutJourney.length];
 return <section className="network-continue"><div className="about-inner"><div><p className="eyebrow">Continue exploring</p><h2>{page==='story'?'Every great school is guided by a purpose.':page==='purpose'?'How do our values become everyday education?':'There is more to discover.'}</h2><a className="text-link" href={next.path}>Explore {next.title} →</a></div><div><p>Come and see our purpose in everyday school life.</p><button className="primary-button" type="button" onClick={onVisit}>Book a visit</button><a className="text-link" href="/about">All About SRSS pages</a></div></div></section>;
}

function Explore({items,label,id}) {
 const [active,setActive]=useState(0);const item=items[active];
 return <div className="network-explore" id={id}><div className="network-choices" role="group" aria-label={label}>{items.map((p,i)=><button type="button" key={p.title} aria-pressed={active===i} aria-controls={`${id}-detail`} onClick={()=>setActive(i)}><span>{String(i+1).padStart(2,'0')}</span>{p.title}</button>)}</div><div className="network-choice-detail" id={`${id}-detail`} aria-live="polite" aria-atomic="true"><div key={active}><h3>{item.subtitle||item.title}</h3><p>{item.body}</p>{item.example&&<p className="network-example">{item.example}</p>}</div>{item.image&&<Photo image={item.image}/>}</div></div>;
}

function Moments() {
 const track=useRef(null);const items=[
 {image:HERO_PHOTOS.pledge,title:'The confidence to speak',copy:'Leading a pledge offers a moment to practise speaking with confidence.'},
 {image:HERO_PHOTOS.reflection,title:'A quiet beginning',copy:'Silent sitting makes room for attention, calm and reflection.'},
 {image:culture,title:'Sharing a celebration',copy:'A lion-dance performance brings pupils together in the school grounds.'},
 {image:sports,title:'Room to move',copy:'Running, play and physical activity are part of growing together.'},
 {image:moment('medal-presentation'),title:'Recognising effort',copy:'A medal presentation celebrates a pupil’s achievement.'},
 ];const move=d=>track.current?.scrollBy({left:d*track.current.clientWidth*.8,behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 return <div className="network-moments"><div className="network-gallery-controls"><p>Moments from SRSS · swipe or explore</p><div><button type="button" aria-label="Previous school moment" onClick={()=>move(-1)}>←</button><button type="button" aria-label="Next school moment" onClick={()=>move(1)}>→</button></div></div><div ref={track} className="network-moments-track" tabIndex={0} aria-label="School moments" onKeyDown={e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}}}>{items.map(p=><figure key={p.title}><div className="network-moment-frame"><HeroPhoto image={p.image} sizes="(max-width: 900px) 80vw, 31vw"/></div><figcaption><h3>{p.title}</h3><p>{p.copy}</p></figcaption></figure>)}</div></div>;
}

// 01 · Our Story & Pure Life Society
function Story() {
 return <>
  <Intro eyebrow="01 · Our Story & Heritage" title="A Journey of" accent="Human Excellence." image={HERO_PHOTOS.assembly}>
   <p>Since 2002, Sekolah Rendah Sathya Sai has pursued an educational ideal that reaches beyond academic achievement: nurturing children who are knowledgeable, capable, compassionate and guided by strong human values.</p>
   <p>Rooted in the philosophy of Sathya Sai Educare, grounded in Malaysia’s educational framework, and sustained by an enduring partnership with the Pure Life Society, SRSS brings together excellence in learning and excellence in character.</p>
  </Intro>

  <Section id="beginnings" eyebrow="Since 2002" title="Where a vision became a school.">
   <div className="network-editorial">
    <Photo image={school} caption="The school community today — a vision carried forward."/>
    <div>
     <p className="network-year">2002</p>
     <p>Every school begins with an aspiration.</p>
     <p>Sekolah Rendah Sathya Sai was established in 2002 with a distinctive educational purpose: to provide children with a learning environment where academic development and the cultivation of character are equally valued.</p>
     <p>Inspired by the educational teachings of Bhagawan Sri Sathya Sai Baba, the school embraces the belief that education should not merely prepare children to earn a living, but equip them to live meaningful, responsible and compassionate lives.</p>
     <p>Over the years, this vision has guided the school’s approach to teaching, student development and community life.</p>
     <div className="network-milestones"><p><strong>2002</strong> Our journey begins</p><p><strong>2027</strong> Our Silver Jubilee</p></div>
    </div>
   </div>
  </Section>

  <Section id="identity" eyebrow="Our identity" title="Rooted in Malaysia. Inspired by universal human values.">
   <p className="network-lead">SRSS follows the national educational framework while integrating Sathya Sai Educare into teaching, learning and everyday school life. Academic proficiency, cultural understanding, responsible citizenship and character grow together.</p>
   <Explore id="identity-explorer" label="Explore our identity" items={[
    {title:'Malaysian at Heart',body:'Students are encouraged to appreciate Malaysia’s multicultural heritage, respect different beliefs and traditions, and recognise their responsibilities towards their families, communities and the wider world.',image:HERO_PHOTOS.pledge},
    {title:'Universal in Values',body:'Truth, Right Conduct, Peace, Love and Nonviolence are shared human values. They guide how we learn, care for one another and contribute to the world.',image:HERO_PHOTOS.reflection},
    {title:'Excellence in Education',body:'Academic learning, character development and meaningful contribution belong together. Children are encouraged to become capable learners and thoughtful members of their community.',image:HERO_PHOTOS.welcome},
   ]}/>
  </Section>

  <Section id="pure-life-society" eyebrow="Our enduring partnership · Pure Life Society" title="A home made possible through generosity.">
   <p className="network-lead">Since its early years, Sekolah Rendah Sathya Sai has benefited from the generosity of the Pure Life Society, whose support has played a vital role in making accessible, values-based education possible.</p>
   <ol className="family-timeline">
    {PURE_LIFE.timeline.map(({ when, title, text, future }) => (
     <li key={title} className={future ? 'is-future' : undefined}>
      <p className="family-timeline-when">{when}</p>
      <h3>{title}</h3>
      <p>{text}</p>
     </li>
    ))}
   </ol>
   <div className="family-split story-purelife-split">
    <div className="fees-prose">
     <p>Recognising the school’s charitable educational mission, the Pure Life Society initially made its premises available to SRSS for a nominal rental of just <strong>RM1 per year</strong>. This extraordinary gesture enabled SSIOM members and well-wishers to direct their contributions towards educating children.</p>
     <p>Beginning in 2025, the rental arrangement was revised to a modest annual lease fee, renewed through <strong>2035</strong> for continuity as SRSS continues working towards its long-term aspiration of a permanent campus of its own.</p>
     <p>Today, more than 20 residential children from the Pure Life Society attend SRSS and receive fully sponsored education.</p>
     <p className="fees-pledge">For SRSS, the Pure Life Society has provided more than a place to teach. It has helped provide a home in which generations of children could learn and grow.</p>
     <p><a className="text-link" href="/admissions/sponsorship">Explore our Sponsorship &amp; Not-for-Profit Commitment →</a></p>
    </div>
    <dl className="fees-figures family-figures">
     <div><dt>Original rental</dt><dd><strong>RM1</strong><small>per year</small></dd></div>
     <div><dt>Lease renewed through</dt><dd><strong>2035</strong><small>greater continuity for planning</small></dd></div>
     <div><dt>Pure Life Society children at SRSS</dt><dd><strong>{PURE_LIFE.children}</strong><small>residential children, fully sponsored</small></dd></div>
    </dl>
   </div>
  </Section>

  <Section id="community" eyebrow="A living school community" title="More than a place of learning.">
   <p className="network-lead">A school is shaped by relationships, experiences and values. From the classroom and assembly square to the library, playground and school garden, every shared responsibility, act of kindness, opportunity to lead and challenge overcome becomes part of a child’s educational journey.</p>
   <Moments/>
  </Section>

  <Section id="jubilee" eyebrow="Twenty-five years and beyond" title="Honouring our journey. Preparing for tomorrow." dark>
   <p className="network-lead">As SRSS approaches its Silver Jubilee in 2027, we celebrate more than twenty-five years. We honour the dedication of educators, the support of families, the contributions of volunteers and the experiences of generations of students.</p>
   <p>The SRSS Digital Hub represents another step forward: connecting our school community while preserving the stories, achievements and growth of every child.</p>
   <a className="primary-button" href="/srss25">Explore Our Silver Jubilee</a>
  </Section>
 </>;
}

// 02 · Vision, Mission & Inspiration (with Our Methodologies linked card)
function Purpose() {
 return <>
  <Intro eyebrow="02 · Vision, Mission & Inspiration" title="Our Purpose." accent="Human Excellence, Lived with Purpose.">
   <p>Our vision, mission and inspiration from Bhagawan Sri Sathya Sai Baba and the worldwide Sathya Sai Schools fraternity guide every aspect of learning and life at SRSS.</p>
  </Intro>
  <VisionMissionCards />
  <OurInspirationSection />
  <section className="about-network-section" id="methodologies-link" aria-labelledby="methodologies-card-title">
   <div className="about-inner">
    <div className="methodologies-link-card">
     <div>
      <p className="eyebrow">Bringing Human Excellence to Life</p>
      <h2 id="methodologies-card-title">Explore Our Nine <em>Methodologies.</em></h2>
      <p>Discover how our Vision and Mission translate into everyday school practice—from Human Values across every subject and daily Silent Sitting to interactive pedagogies, service, unity in diversity, and active sports.</p>
      <div className="methodologies-link-actions">
       <a className="primary-button" href="/about/sai-educare#methodologies">Explore Our Methodologies</a>
       <a className="text-link" href="/learning/methodologies">See Values &amp; Methodologies in Learning →</a>
      </div>
     </div>
     <ul className="methodologies-preview-pills" aria-label="The nine methodologies">
      <li>01 · Values Across Subjects</li>
      <li>02 · Mindfulness &amp; Awareness</li>
      <li>03 · Interactive Pedagogies</li>
      <li>04 · Service &amp; Environment</li>
      <li>05 · Every Child’s Voice</li>
      <li>06 · Teachers Lead by Example</li>
      <li>07 · School, Family &amp; Community</li>
      <li>08 · Unity in Diversity</li>
      <li>09 · Strong Bodies. Agile Minds.</li>
     </ul>
    </div>
   </div>
  </section>
 </>;
}

function WholeChild() {
 const [active,setActive]=useState(0);
 return <>
  <div className="whole-child-desktop"><Explore id="whole-child-explorer" label="Explore Head, Heart and Hands" items={dimensions.map(d=>({...d,image:HERO_PHOTOS[d.photo]}))}/></div>
  <div className="whole-child-mobile">{dimensions.map(d=><details className="network-disclosure" key={d.title}><summary>{d.title} · {d.subtitle}</summary><p>{d.body}</p><p>{d.example}</p><Photo image={HERO_PHOTOS[d.photo]}/></details>)}</div>
  <div className="network-connect" aria-label="Head, Heart and Hands work together">{dimensions.map((d,i)=><button type="button" aria-pressed={active===i} key={d.title} onClick={()=>setActive(i)}>{d.title}<span aria-hidden="true">{i<2?' →':' ↗'}</span></button>)}</div>
  <p className="network-lead" aria-live="polite">{['Understanding helps us recognise what matters.','Conscience guides how we use what we know.','Purposeful action turns good intentions into contribution.'][active]} Head, heart and hands develop together.</p>
 </>;
}

// 03 · Sai Educare & Human Excellence (unified philosophy page + 9 Methodologies)
function Educare() {
 const [day,setDay]=useState(0);
 const [year,setYear]=useState(0);
 const richValues=aboutValues.map((v,i)=>({...v,description:`${valuesInLife[i][0]} ${v.description}`,practice:`An everyday example: ${valuesInLife[i][1]} Reflect: ${valuesInLife[i][2]}`}));
 return <>
  <Intro eyebrow="03 · Sai Educare & Human Excellence" title="Education That Draws Out" accent="the Best Within." image={HERO_PHOTOS.reflection}>
   <p>Knowledge enriches a child’s understanding of the world. Educare draws out the values and human potential already within. Together, they nurture the whole child—Head, Heart and Hands—towards Human Excellence.</p>
   <p className="network-word-line">Knowledge · Character · Compassion · Responsibility · Purpose</p>
  </Intro>

  <Section id="education-educare" eyebrow="Education and Educare" title="Knowledge from outside. Values from within.">
   <div className="network-connection">
    <a href="#integral"><span>Education</span><strong>Understanding the world</strong><p>Knowledge, skills and experience</p></a>
    <span aria-hidden="true">↔</span>
    <a href="#integral"><span>Educare</span><strong>Discovering the best within</strong><p>Awareness, values and character</p></a>
   </div>
   <p className="network-lead">Children need both. Intellectual understanding and a thoughtful inner life help them use what they learn with care, integrity and purpose—grounded in universal human values that respect every faith and culture in Malaysia.</p>
  </Section>

  <Section id="values" eyebrow="The five human values" title="Truth, Right Conduct, Peace, Love and Non-Violence.">
   <ValuesGarden values={richValues} id="excellence-values" idPrefix="excellence-value"/>
   <p>Select each petal to explore how the five universal human values are lived through everyday choices, reflection and relationships at SRSS.</p>
  </Section>

  <Section id="whole-child" eyebrow="The whole child" title="Educating the Head, Heart and Hands.">
   <p className="network-lead">Human Excellence embraces knowledge, character, emotional maturity, responsibility and the capacity to contribute positively to others.</p>
   <WholeChild/>
  </Section>

  <section className="page-section page-section-navy" id="integral" aria-labelledby="integral-education-title">
   <div className="page-inner">
    <header className="page-section-head"><p className="eyebrow">Integral education</p><h2 id="integral-education-title">Body, mind, heart and spirit, growing together.</h2></header>
    <IntegralFramework />
   </div>
  </section>

  <Section id="human-excellence" eyebrow="Daily values in practice" title="Values are not merely taught. They are lived.">
   <p className="network-lead">The classroom, assembly, recess, co-curricular activities and service all offer opportunities to practise Human Excellence.</p>
   <div className="network-day">
    <div className="network-timeline" role="group" aria-label="Explore a school day">{dayMoments.map(([title],i)=><button type="button" aria-pressed={day===i} aria-controls="day-detail" key={title} onClick={()=>setDay(i)}>{title}</button>)}</div>
    <div id="day-detail" className="network-day-detail" aria-live="polite"><span className="network-year">{String(day+1).padStart(2,'0')}</span><h3>{dayMoments[day][0]}</h3><p>{dayMoments[day][1]}</p></div>
   </div>
   <div className="network-example-journey" id="growth">
    <p className="eyebrow">An illustrative journey · fictional pupil</p>
    <p>Explore examples of growth across six primary years. These are illustrations, not a real pupil’s records or a fixed progression for every child.</p>
    <div role="group" aria-label="Explore an example primary journey" className="network-year-buttons">{exampleJourney.map((_,i)=><button type="button" aria-pressed={year===i} aria-controls="journey-detail" onClick={()=>setYear(i)} key={i}>Standard {i+1}</button>)}</div>
    <div id="journey-detail" aria-live="polite"><h3>{exampleJourney[year][0]}</h3><p>{exampleJourney[year][1]}</p></div>
   </div>
  </Section>

  <Reflection>What does success look like when kindness, courage and integrity are considered alongside academic results?</Reflection>

  <MethodologiesInfographic />

  <Section id="community-educare" eyebrow="Universal values · Respect for every faith" title="It takes a community to educate a child.">
   <div className="network-editorial">
    <div>
     <p>Truth, Right Conduct, Peace, Love and Nonviolence are universal human values. They honour shared humanity while respecting the beliefs and traditions of every family.</p>
     <p>In Malaysia’s multicultural community, children learn to appreciate differences and care for one another. Teachers, families and volunteers bring this purpose to life together.</p>
     <p><a className="text-link" href="/school-life/before-the-first-bell">Explore Before the First Bell →</a> · <a className="text-link" href="/about/people">Meet our educators →</a></p>
    </div>
    <Photo image={culture} caption="Pupils sharing a lion-dance performance in the school grounds."/>
   </div>
  </Section>
 </>;
}

function PublishedAdditions({content}) {
 if(!content)return null;
 return <div className="network-published"><p className="eyebrow">From the school</p>{content.title&&<h2>{content.title}</h2>}{content.intro?.split(/\n\s*\n/).filter(Boolean).map((text,i)=><p key={i}>{text}</p>)}{content.heroImage&&<Photo image={{src:content.heroImage,alt:content.heroImageAlt||'',width:1200,height:800}}/>}<ContentBody content={content}/></div>;
}

export default function AboutNetwork({page,onVisit,onReady,anchor,extra}) {
 useEffect(()=>{onReady(true);return()=>onReady(false);},[onReady]);
 useEffect(()=>{if(!anchor)return;const frame=requestAnimationFrame(()=>document.getElementById(anchor)?.scrollIntoView());return()=>cancelAnimationFrame(frame);},[anchor,page]);
 const render={
  story:()=> <Story/>,
  purpose:()=> <Purpose/>,
  educare:()=> <Educare/>,
 };
 return <main id="main" className="about-network about-experience"><AboutJourneyNav page={page}/>{render[page]?.()}{extra&&<section className="about-inner about-network-section"><PublishedAdditions content={extra}/></section>}<Continue page={page} onVisit={onVisit}/></main>;
}
