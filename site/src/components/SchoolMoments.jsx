import { useEffect, useRef, useState } from 'react';
import { CaretLeft } from '@phosphor-icons/react/dist/csr/CaretLeft';
import { CaretRight } from '@phosphor-icons/react/dist/csr/CaretRight';
import { Pause } from '@phosphor-icons/react/dist/csr/Pause';
import { Play } from '@phosphor-icons/react/dist/csr/Play';
import { schoolMoments } from '../data/schoolMoments.js';

// `lead` photos come first (the newest documentary photographs); `title` replaces the default heading.
export default function SchoolMoments({ extra = [], lead = [], embedded = false, eyebrow = 'Life at SRSS', title = <>Small moments. <em>Lasting roots.</em></> }) {
  const items = [...lead, ...schoolMoments, ...extra];
  const track = useRef(null), section = useRef(null);
  const [index, setIndex] = useState(0), [paused, setPaused] = useState(false), [engaged, setEngaged] = useState(false), [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [tabVisible, setTabVisible] = useState(!document.hidden);
  const move = (direction) => {
    const node = track.current;
    if (!node || !node.children.length) return;
    const step = node.children[0].getBoundingClientRect().width + parseFloat(getComputedStyle(node).gap);
    const max = node.scrollWidth - node.clientWidth;
    const target = direction > 0 ? (node.scrollLeft >= max - 2 ? 0 : Math.min(max, node.scrollLeft + step)) : (node.scrollLeft <= 2 ? max : Math.max(0, node.scrollLeft - step));
    node.scrollTo({ left: target, behavior: reduced ? 'auto' : 'smooth' });
  };
  const jumpTo = (targetIndex) => {
    const node = track.current;
    if (!node || !node.children.length) return;
    const step = node.children[0].getBoundingClientRect().width + parseFloat(getComputedStyle(node).gap);
    node.scrollTo({ left: targetIndex * step, behavior: reduced ? 'auto' : 'smooth' });
    setIndex(targetIndex);
  };
  useEffect(() => {
    if (!section.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .05 });
    observer.observe(section.current);
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motion = () => setReduced(media.matches), visibility = () => setTabVisible(!document.hidden);
    media.addEventListener('change', motion); document.addEventListener('visibilitychange', visibility);
    return () => { observer.disconnect(); media.removeEventListener('change', motion); document.removeEventListener('visibilitychange', visibility); };
  }, []);
  useEffect(() => {
    if (paused || engaged || reduced || !visible || !tabVisible) return undefined;
    const timer = setInterval(() => move(1), 3500);
    return () => clearInterval(timer);
  }, [paused, engaged, reduced, visible, tabVisible]);
  return <section ref={section} className={`school-moments${embedded ? ' is-embedded' : ''}`} id="school-life" aria-roledescription="carousel" aria-labelledby="life-title" onFocusCapture={() => setEngaged(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setEngaged(false); }}>
    <div className="section-head-row"><div><p className="eyebrow">{eyebrow}</p><h2 id="life-title">{title}</h2></div><div className="carousel-controls" aria-label="Gallery controls">
      <button type="button" aria-label="Previous photo" onClick={() => move(-1)}><CaretLeft size={21} /></button><span>{String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span><button type="button" aria-label="Next photo" onClick={() => move(1)}><CaretRight size={21} /></button><button type="button" aria-label={paused ? 'Play slideshow' : 'Pause slideshow'} aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? <Play size={16} weight="fill" /> : <Pause size={16} weight="fill" />}</button>
    </div></div>
    <div className="moments-track" ref={track} tabIndex="0" aria-label="School photograph gallery; swipe or use the arrow buttons" onScroll={() => { const node = track.current; if (!node?.children.length) return; const step = node.children[0].getBoundingClientRect().width + parseFloat(getComputedStyle(node).gap); if (step > 0) setIndex(Math.min(items.length - 1, Math.round(node.scrollLeft / step))); }} onKeyDown={(event) => { if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1); } }}>
      {items.map((item, i) => <figure key={item.id} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${items.length}`}><img src={item.src} srcSet={item.srcSet} sizes="(max-width: 600px) 88vw, (max-width: 1000px) 44vw, 30vw" width={item.width} height={item.height} alt={item.alt} loading="lazy" style={{ objectPosition: item.focal || '50% 50%' }} /></figure>)}
    </div>
    {items.length <= 12 && <div className="moments-dots" role="tablist" aria-label="Choose slide">{items.map((item, i) => <button key={item.id} type="button" role="tab" aria-selected={i === index} aria-label={`Slide ${i + 1}`} onClick={() => jumpTo(i)} />)}</div>}
    <div className="moments-links">{!extra.length && !lead.length && <><a className="text-link" href="/school-life/campus">Explore our campus</a><a className="text-link" href="/school-life/step-inside">View the photo gallery</a></>}<a className="text-link" href="https://www.facebook.com/SSPSM/" target="_blank" rel="noreferrer">More school moments on Facebook</a></div>
  </section>;
}

export function EducationQuote({ embedded = false, linkHref = '/about/vision-mission#inspiration', linkLabel = 'Read our “Founding Principles”', id = 'education-for-life', children = null }) {
  return <section className={`education-quote${embedded ? ' is-embedded' : ''}`} id={id} aria-label="Words from Sathya Sai Baba"><div className="education-quote-inner">
    <div className="education-quote-body">
      <span className="education-quote-mark" aria-hidden="true">“</span>
      <blockquote>Education for life,<br />not mere living.</blockquote>
      <p className="education-quote-source">Sathya Sai Baba</p>
      {children}
      {linkHref && linkLabel && <a className="text-link" href={linkHref}>{linkLabel}</a>}
    </div>
  </div></section>;
}
