import Link from "next/link";
import { events, galleryItems, DOMAIN_META } from "@/lib/data";

export default function HomePage() {
  const featured = events.filter((event) => event.photos?.length).slice(0, 3);
  const voice = events.find((event) => event.title.toLowerCase().includes("voice of hyderabad"));
  return (
    <div className="studio-home">
      <section className="studio-hero">
        <img className="studio-hero__image" src="/images/events/bathukamma-chirunavvulu-202627-3.png" alt="Chaitanya Spandana volunteers at Bathukamma Chirunavvulu" />
        <div className="studio-hero__shade" />
        <div className="studio-hero__content">
          <div className="studio-hero__top"><span>CBIT HYDERABAD / EST. 2022</span><span>THE SOCIAL SERVICE CLUB</span></div>
          <div className="studio-hero__main">
            <p className="studio-eyebrow">CHAITANYA SPANDANA — A COMMUNITY IN ACTION</p>
            <h1>Fall into the<br /><em>loop of service.</em></h1>
            <p className="studio-hero__intro">Students of Chaitanya Bharathi Institute of Technology coming together to create meaningful change.</p>
            <div className="studio-actions"><Link href="/projects" className="studio-button">Explore our work <span aria-hidden="true">↗</span></Link><Link href="/about" className="studio-text-link">Our story <span aria-hidden="true">↗</span></Link></div>
          </div>
          <div className="studio-hero__foot"><span>SCROLL TO EXPLORE ↓</span><span>HYDERABAD, INDIA</span></div>
        </div>
      </section>
      <div className="studio-ticker" aria-hidden="true"><div>PEOPLE. PURPOSE. ACTION. &nbsp; ✳ &nbsp; PEOPLE. PURPOSE. ACTION. &nbsp; ✳ &nbsp; PEOPLE. PURPOSE. ACTION. &nbsp; ✳ &nbsp; PEOPLE. PURPOSE. ACTION. &nbsp; ✳ &nbsp;</div></div>
      <section className="studio-intro studio-wrap">
        <div className="studio-section-label"><span>01 / WHO WE ARE</span><span>THE LOOP OF SERVICE</span></div>
        <div className="studio-intro__grid"><h2>Small acts.<br /><em>Shared impact.</em></h2><div><p>We are a student-led service club at CBIT, Hyderabad. Together, we bring compassion into action across communities and work towards the UN Sustainable Development Goals.</p><Link href="/about" className="studio-arrow-link">Get to know us <span>↗</span></Link></div></div>
        <div className="studio-stats"><div><strong>{events.length}</strong><span>Projects documented</span></div><div><strong>6</strong><span>Areas of action</span></div><div><strong>370+</strong><span>Voices united</span></div></div>
      </section>
      <section className="studio-work studio-wrap">
        <div className="studio-section-label"><span>02 / SELECTED WORK</span><span>STORIES FROM THE FIELD</span></div>
        <div className="studio-heading"><h2>Service,<br /><em>in motion.</em></h2><Link href="/projects" className="studio-arrow-link">See all projects <span>↗</span></Link></div>
        <div className="studio-work__grid">
          {featured.map((event, index) => <Link href={`/projects/${event.slug}`} className="studio-project" key={event.slug}><div className="studio-project__image"><img src={event.photos[0]} alt="" loading="lazy" /><span className="studio-project__number">0{index + 1}</span><span className="studio-project__arrow" aria-hidden="true">↗</span></div><div className="studio-project__meta"><span>{event.domain}</span><span>{event.academicYear}</span></div><h3>{event.title}</h3><p>{event.location}</p></Link>)}
        </div>
      </section>
      <section className="studio-areas"><div className="studio-wrap">
        <div className="studio-section-label"><span>03 / OUR INITIATIVES</span><span>SIX WAYS TO MAKE A DIFFERENCE</span></div>
        <div className="studio-heading"><h2>Where we<br /><em>show up.</em></h2><p>From classrooms to communities, our work takes many forms.</p></div>
        <div className="studio-areas__list">
          {Object.entries(DOMAIN_META).map(([name, meta], index) => <Link href="/initiatives" key={name} className="studio-area"><span className="studio-area__number">0{index + 1}</span><h3>{name}</h3><p>{meta.summary}</p><span className="studio-area__arrow" aria-hidden="true">↗</span></Link>)}
        </div></div></section>
      <section className="studio-voice studio-wrap">
        <div className="studio-section-label"><span>04 / A COLLECTIVE VOICE</span><span>VOICE OF HYDERABAD</span></div>
        <div className="studio-voice__grid"><div><p className="studio-eyebrow">ONE CITY. MANY VOICES.</p><h2>370+<br /><em>voices.</em></h2><p>Voice of Hyderabad brings singers together in a shared expression of service and community.</p><Link href={voice ? `/projects/${voice.slug}` : "/projects"} className="studio-button studio-button--dark">Explore the story <span>↗</span></Link></div>
          <div className="studio-voice__photo"><img src={voice?.photos?.[0] || "/images/events/voice-of-hyderabad-25-202425-4.png"} alt={voice?.photos?.[0] ? "Voice of Hyderabad" : "Participants at Voice of Hyderabad 2025"} loading="lazy" />{!voice?.photos?.[0] && <small className="studio-voice__caption">Voice of Hyderabad 2025</small>}</div></div>
      </section>
      <section className="studio-gallery studio-wrap">
        <div className="studio-section-label"><span>05 / THE PEOPLE BEHIND IT</span><span>MOMENTS TOGETHER</span></div>
        <div className="studio-heading"><h2>Made by<br /><em>many hands.</em></h2><Link href="/gallery" className="studio-arrow-link">Visit the gallery <span>↗</span></Link></div>
        <div className="studio-gallery__grid">{galleryItems.slice(0, 4).map((item) => <figure key={item.id}><img src={item.src} alt={item.title} loading="lazy" /><figcaption>{item.title}</figcaption></figure>)}</div>
      </section>
      <section className="studio-cta"><div className="studio-wrap"><p className="studio-eyebrow">THE LOOP CONTINUES WITH YOU</p><h2>Let’s make<br />something <em>matter.</em></h2><Link href="/contact" className="studio-button studio-button--dark">Get in touch <span>↗</span></Link></div></section>
    </div>
  );

}