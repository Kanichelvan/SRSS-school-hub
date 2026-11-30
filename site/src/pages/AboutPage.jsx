import { useEffect, useRef, useState } from 'react';
import HeroPhoto, { HERO_PHOTOS } from '../components/HeroPhoto.jsx';
import { aboutFaqGroups, communityQuotes } from '../data/about.js';
import { FaqAccordion } from '../components/Faq.jsx';
import { srssVoices } from '../data/voices.js';
import { aboutJourney } from '../data/aboutNetwork.js';
import './about-experience.css';
import './about-network.css';

const SCHOOL_FACTS = [
  ['Registration', 'MOE Code WDA0001', 'Registered private primary academic school (Sekolah Rendah Swasta Akademik)'],
  ['Year Levels', 'Standard 1–6', 'Lower & Upper Primary (ages 6–12; optional Year 1 entry at age 6 from 2027)'],
  ['School Community', '~160 Pupils', 'Deliberately capped at 170 pupils with ~1:20 teacher-to-pupil ratio'],
  ['School Hours', '7.40 am Start', 'Monday–Friday · cohort finishing 12.30 pm–1.30 pm'],
  ['Location', 'Kuala Lumpur', '6, Jalan Puchong, Taman Tan Yew Lai, 58200 Kuala Lumpur'],
  ['Stewardship', 'Not-for-Profit', 'Established 2002 · governed by Sekolah Rendah Sathya Berhad & SSIOM'],
];

export function PrincipalWelcome() {
  const voice = srssVoices[0];
  const [open,setOpen]=useState(false);
  return <article className="about-principal" id="principal-welcome"><p className="eyebrow">A welcome from our Principal</p><span className="principal-quote-mark" aria-hidden="true">“</span><blockquote>{voice.excerpt}</blockquote><div className="principal-person"><img src={voice.image} alt={voice.alt} width="72" height="72" loading="lazy"/><p><strong>{voice.name}</strong><span>SRSS Principal 2026</span></p></div><button className="about-expand" type="button" aria-expanded={open} aria-controls="principal-message" onClick={()=>setOpen(!open)}>{open?'Show less':'Read the Principal’s full message'}<span aria-hidden="true">{open?'−':'+'}</span></button><div className={`about-expansion${open?' is-open':''}`} id="principal-message" inert={!open}><div><div className="about-expansion-copy"><div className="principal-new-year"><p>{voice.salutation}</p><p>{voice.introduction[0]}</p></div>{voice.introduction.filter(p => p.startsWith('The year 2002')).map(p => <p key={p}>{p}</p>)}{voice.sections.map((section,i) => <section key={i}><h3>{section.title}</h3>{section.paragraphs?.map(p => <p key={p}>{p}</p>)}{section.bullets && <ul>{section.bullets.map(([lead,body]) => <li key={lead}><strong>{lead}</strong> {body}</li>)}</ul>}</section>)}<p>{voice.signoff}<br/><strong>{voice.name}</strong></p></div></div></div></article>;
}
export function AboutFaqs({onVisit}) {
 const [group,setGroup]=useState(0),[answer,setAnswer]=useState(null);
 const all=aboutFaqGroups.flatMap(g=>g.items);
 const schema={'@context':'https://schema.org','@type':'FAQPage',mainEntity:all.map(item=>({'@type':'Question',name:item.question,acceptedAnswer:{'@type':'Answer',text:item.paragraphs.join(' ')}}))};
 return <section className="about-parent-faq about-inner" id="parent-questions"><script type="application/ld+json">{JSON.stringify(schema).replace(/</g, '\\u003c')}</script><p className="eyebrow">Questions parents ask</p><h2>A little clarity, before your next step.</h2><div className="about-faq-tabs" role="tablist" aria-label="Question topics">{aboutFaqGroups.map((g,i)=><button key={g.label} id={`about-faq-tab-${i}`} role="tab" type="button" aria-selected={group===i} aria-controls={`about-faq-panel-${i}`} tabIndex={group===i?0:-1} onClick={()=>{setGroup(i);setAnswer(null);}} onKeyDown={e=>{let next;if(e.key==='ArrowRight')next=(i+1)%4;if(e.key==='ArrowLeft')next=(i+3)%4;if(e.key==='Home')next=0;if(e.key==='End')next=3;if(next!==undefined){e.preventDefault();setGroup(next);setAnswer(null);document.getElementById(`about-faq-tab-${next}`)?.focus();}}}>{g.label}</button>)}</div><div id={`about-faq-panel-${group}`} role="tabpanel" aria-labelledby={`about-faq-tab-${group}`}><FaqAccordion items={aboutFaqGroups[group].items} openIndex={answer} onToggle={setAnswer} idPrefix={`about-faq-${group}`}/>{group===3&&<div className="about-faq-actions"><button type="button" className="primary-button" onClick={onVisit}>Book a visit</button><a className="text-link" href="/contact">Contact admissions</a><a className="text-link" href="/admissions">Admissions</a></div>}</div></section>;
}
function QuoteCard({item}) {
 return <figure className="community-quote-card"><span className="quote-mark" aria-hidden="true">“</span><blockquote>{item.quote}</blockquote><figcaption><span className="quote-monogram" aria-hidden="true">{item.name.split(' ').filter(n=>!['Mr','Ms'].includes(n)).map(n=>n[0]).slice(0,2).join('')}</span><p><strong>{item.name}</strong><span>{item.role}</span></p></figcaption></figure>;
}
export function Testimonials() {
 const [group,setGroup]=useState('students');const groups=['students','parents','teachers','alumnus','volunteers','others'];
 const track=useRef(null);const quotes=communityQuotes.filter(q=>q.group===group);
 return <section className="about-testimonials about-inner" id="testimonials"><p className="eyebrow">Our community, in their own words</p><div className="testimonial-heading"><h2><em>What {group==='others'?'':'our '}</em>{group} are saying</h2><div className="testimonial-arrows"><button type="button" aria-label="Previous testimonial" onClick={()=>track.current?.scrollBy({left:-track.current.clientWidth,behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}>‹</button><button type="button" aria-label="Next testimonial" onClick={()=>track.current?.scrollBy({left:track.current.clientWidth,behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}>›</button></div></div><div className="testimonial-filters" role="group" aria-label="Choose community voices">{groups.map(name=><button key={name} type="button" aria-pressed={group===name} onClick={()=>{setGroup(name);track.current?.scrollTo({left:0});}}>{name[0].toUpperCase()+name.slice(1)}</button>)}</div><div className="testimonials-track" ref={track} tabIndex={0} aria-label={`${group} testimonials`} key={group}>{quotes.map(q=><QuoteCard item={q} key={q.name}/>)}</div></section>;
}
export default function AboutPage({ onVisit, content, anchor, onReady }) {
  useEffect(() => {onReady(true); return ()=>onReady(false);},[onReady]);
  useEffect(() => { if (!anchor) return; const frame=requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView()); return ()=>cancelAnimationFrame(frame); },[anchor]);
  const defaultHero = !content?.heroImage || content.heroImage === '/assets/photos/processed/assembly-achievements-1280.jpg';
  return <main id="main" className="about-page about-refresh about-experience">
    <section className="about-hero" id="top"><img className="about-school-sketch" src="/assets/heritage/hero-school-sketch-v2-1536.webp" srcSet="/assets/heritage/hero-school-sketch-v2-640.webp 640w, /assets/heritage/hero-school-sketch-v2-960.webp 960w, /assets/heritage/hero-school-sketch-v2-1536.webp 1536w" sizes="(max-width: 900px) 120vw, 76vw" width="1536" height="1024" alt="" aria-hidden="true" decoding="async"/><div className="about-inner about-hero-grid"><div><p className="eyebrow">ABOUT SRSS · EDUCATION FOR LIFE</p><h1>Education for Life,<br/><em>Not Mere Living.</em></h1><p>Sekolah Rendah Sathya Sai is a Malaysian primary school dedicated to helping every child grow into the fullest and finest expression of who they can become.</p><div className="about-hero-actions"><a className="primary-button" href="#explore-about">Explore About SRSS</a><button className="text-button" type="button" onClick={onVisit}>Book a visit</button></div></div><figure className="about-hero-photo">{defaultHero ? <HeroPhoto image={HERO_PHOTOS.assembly} priority /> : <img src={content.heroImage} alt={content.heroAlt}/>}</figure></div></section>

    <section className="about-facts-band" id="at-a-glance" aria-labelledby="at-a-glance-title">
      <div className="about-inner">
        <div className="about-network-section-heading">
          <p className="eyebrow">School profile · At a glance</p>
          <h2 id="at-a-glance-title">Key facts about <em>Sekolah Rendah Sathya Sai.</em></h2>
          <p>A Malaysian values-based primary school offering Malaysia’s national curriculum alongside Sathya Sai Educare in a caring, small-school community.</p>
        </div>
        <dl className="about-facts-grid">
          {SCHOOL_FACTS.map(([label, value, detail]) => (
            <div key={label} className="about-fact-card">
              <dt>{label}</dt>
              <dd><strong>{value}</strong><span>{detail}</span></dd>
            </div>
          ))}
        </dl>
        <div className="about-facts-links">
          <a className="text-link" href="/learning">Curriculum &amp; school hours</a>
          <a className="text-link" href="/school-life/campus">Explore our campus</a>
          <a className="text-link" href="/admissions">Admissions &amp; fees</a>
        </div>
      </div>
    </section>

    <section className="about-network-directory about-inner" id="explore-about" aria-labelledby="explore-about-title">
      <div className="about-network-section-heading">
        <p className="eyebrow">Explore About SRSS</p>
        <h2 id="explore-about-title">One school.<br/><em>Five doors to discover us.</em></h2>
        <p>Start with our story and Pure Life Society heritage, explore our vision and Sai Educare philosophy, or meet the people and voices who bring SRSS to life.</p>
      </div>
      <ol className="about-network-directory-links">
        {aboutJourney.map((page,i)=><li key={page.key}><a href={page.path}><span className="directory-number">{String(i+1).padStart(2,'0')}</span><div><h3>{page.title}</h3><p>{page.description}</p></div><span className="directory-arrow" aria-hidden="true">↗</span></a></li>)}
      </ol>
    </section>
  </main>;
}
