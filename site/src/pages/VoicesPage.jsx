import { ArrowRight } from '@phosphor-icons/react/dist/csr/ArrowRight';
import { srssVoices } from '../data/voices.js';
import { Testimonials } from './AboutPage.jsx';
import { AboutJourneyNav } from './AboutNetwork.jsx';
import { ContentBody } from './SitePages.jsx';
import './about-experience.css';
import './about-network.css';

function VoiceStory({ voice }) {
  const anchorId = voice.id === 'principal' ? 'principal-welcome' : voice.id;
  return (
    <article className="voice-story" id={anchorId}>
      <div className="voices-shell voice-story-grid">
        <aside className="voice-profile">
          <div className="voice-sequence" aria-hidden="true"><span>{voice.sequence}</span><i /></div>
          <figure><img src={voice.image} alt={voice.alt} loading="lazy" /></figure>
          <p className="voice-category">{voice.category}</p>
          <h2>{voice.name}</h2>
          <p className="voice-role">{voice.role}<br /><span>{voice.organisation}</span></p>
        </aside>
        <div className="voice-copy">
          <header>
            <p className="eyebrow">{voice.title}</p>
            <blockquote>“{voice.excerpt}”</blockquote>
          </header>
          <p className="voice-salutation">{voice.salutation}</p>
          {voice.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {voice.sections.map((section, sectionIndex) => (
            <section key={`${voice.id}-${section.title || sectionIndex}`}>
              {section.title ? <h3>{section.title}</h3> : null}
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets ? <ul>{section.bullets.map(([lead, detail]) => <li key={lead}><strong>{lead}</strong> {detail}</li>)}</ul> : null}
            </section>
          ))}
          <div className="voice-signature">
            <p>{voice.signoff}</p>
            <strong>{voice.name}</strong>
            <span>{voice.role}</span>
          </div>
          {voice.closingQuote ? <blockquote className="voice-closing-quote">“{voice.closingQuote}”</blockquote> : null}
        </div>
      </div>
    </article>
  );
}

export default function VoicesPage({ extra }) {
  return (
    <main id="main" className="voices-page">
      <AboutJourneyNav page="voices" />

      <section className="voices-hero" id="top" aria-labelledby="voices-title">
        <div className="voices-shell voices-hero-grid">
          <div>
            <p className="eyebrow">05 · Community Voices · In their own words</p>
            <h1 id="voices-title">Many voices.<br /><em>One enduring purpose.</em></h1>
          </div>
          <p>From our Principal’s welcome and reflections by educators and pioneer alumni to voices from students, parents and volunteers—education at SRSS is measured not only by what children know, but by who they become.</p>
        </div>
      </section>

      <nav className="voices-directory voices-directory-three voices-shell" aria-label="Featured messages on this page">
        {srssVoices.map((voice) => (
          <a key={voice.id} href={`#${voice.id === 'principal' ? 'principal-welcome' : voice.id}`}>
            <span>{voice.sequence}</span>
            <img src={voice.image} alt="" />
            <strong>{voice.name}</strong>
            <small>{voice.role}</small>
            <ArrowRight size={17} />
          </a>
        ))}
      </nav>

      <section className="voices-introduction voices-shell" aria-labelledby="voices-intro-title">
        <p className="eyebrow">A living school story</p>
        <h2 id="voices-intro-title">From the people who lead it, shape it and carry it forward.</h2>
        <p>Read the Principal’s welcome, an educator’s reflection, memories from SRSS’s pioneer batch, and reflections from students, parents, teachers, alumni and volunteers below.</p>
        <p><a className="text-link" href="#testimonials">Jump to 6-category Community Testimonials <ArrowRight size={15} aria-hidden="true" /></a></p>
      </section>

      <div className="voices-list">
        {srssVoices.map((voice) => <VoiceStory voice={voice} key={voice.id} />)}
      </div>

      <section className="voices-testimonials-band" aria-label="Community testimonials">
        <Testimonials />
      </section>

      <section className="community-voices-invitation voices-shell">
        <p className="eyebrow">Former parents · Volunteers · Alumni</p>
        <h2>Your experience belongs in this story.</h2>
        <p>Help us remember the people, moments and values that shaped your time with SRSS as we celebrate our 25th year.</p>
        <a className="text-link" href="/srss25#memories">Share a school memory for SRSS25 <ArrowRight size={17} /></a>
      </section>

      {extra && (
        <div id="more-voices" className="voices-directory-extra">
          {extra.title && <div className="page-inner content-intro"><p className="eyebrow">From our community</p><h2 className="content-heading">{extra.title}</h2>{extra.intro && <p>{extra.intro}</p>}</div>}
          <ContentBody content={extra} />
        </div>
      )}

      <section className="voices-closing">
        <div className="voices-shell">
          <p className="eyebrow">25 years of human excellence</p>
          <h2>The story continues with every child.</h2>
          <p>Explore admissions or come and experience a school morning at SRSS in person.</p>
          <a className="primary-button" href="/admissions">Explore Admissions</a>
        </div>
      </section>
    </main>
  );
}
