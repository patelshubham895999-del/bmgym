import { FormEvent, useEffect, useState } from 'react';

type Page = 'home' | 'about' | 'facilities' | 'trainers' | 'memberships' | 'gallery' | 'contact';

const images = {
  hero: 'https://images.unsplash.com/photo-1613845205719-8c87760ab728?auto=format&fit=crop&w=2000&q=88',
  interior: 'https://images.unsplash.com/photo-1728486145245-d4cb0c9c3470?auto=format&fit=crop&w=1600&q=85',
  equipment: 'https://images.unsplash.com/photo-1734630341082-0fec0e10126c?auto=format&fit=crop&w=1400&q=85',
  machine: 'https://images.unsplash.com/photo-1637430308606-86576d8fef3c?auto=format&fit=crop&w=1400&q=85',
  athlete: 'https://images.unsplash.com/photo-1628935291759-bbaf33a66dc6?auto=format&fit=crop&w=1400&q=85',
  trainer: 'https://images.unsplash.com/photo-1737392721245-94db2412951c?auto=format&fit=crop&w=1200&q=85',
  trainer2: 'https://images.unsplash.com/photo-1769416945759-4660fd121172?auto=format&fit=crop&w=1200&q=85',
  trainer3: 'https://images.unsplash.com/photo-1710527304331-4186db4ee708?auto=format&fit=crop&w=1200&q=85',
  dark: 'https://images.unsplash.com/photo-1672344048213-76b6e77304bd?auto=format&fit=crop&w=1400&q=85',
  studio: 'https://images.unsplash.com/photo-1674834727206-4bc272bfd8da?auto=format&fit=crop&w=1400&q=85',
};

const facilities = [
  ['Weight Training', 'Build strength with a focused free-weight and resistance training setup.', images.equipment],
  ['Cardio', 'Train endurance with dedicated cardio equipment for every fitness level.', images.machine],
  ['CrossFit', 'High-intensity functional training designed to challenge your whole body.', images.athlete],
  ['Cycling', 'Energizing indoor cycling sessions for stamina and cardiovascular fitness.', images.studio],
  ['Aerobics', 'Dynamic group movement that makes full-body conditioning feel engaging.', images.trainer2],
  ['Dance Fitness', 'Rhythm-led sessions that combine expressive movement and conditioning.', images.trainer3],
  ['Yoga', 'Improve mobility, control and recovery through intentional movement.', images.trainer2],
  ['Zumba', 'High-energy dance workouts that keep you moving from start to finish.', images.trainer3],
  ['Personal Training', 'One-to-one guidance shaped around your needs and training goals.', images.trainer],
  ['Nutrition Consulting', 'Practical nutrition guidance to support your overall fitness routine.', images.dark],
  ['Steam Room', 'A dedicated space to unwind after your training session.', images.interior],
] as const;

const navItems: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' }, { label: 'About', page: 'about' },
  { label: 'Facilities', page: 'facilities' }, { label: 'Trainers', page: 'trainers' },
  { label: 'Memberships', page: 'memberships' }, { label: 'Gallery', page: 'gallery' },
  { label: 'Contact', page: 'contact' },
];

const phone = '+918959971616';
const whatsapp = `https://wa.me/918959971616?text=${encodeURIComponent('Hello BM Gym, I would like to enquire about membership.')}`;
const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('BM Gym, Scheme Number 78, Vijay Nagar, Indore, Madhya Pradesh 452010')}`;

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    bolt: <path d="M13 2 4 14h7l-1 8 10-13h-7V2Z" />,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1-5 4-7 8-7s7 2 8 7" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></>,
    phone: <path d="M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4c0 1-1 2-2 2C10 20 4 14 3 5c0-1 1-2 2-2Z" />,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m5 5 14 14M19 5 5 19" /></>,
    chevron: <path d="m6 9 6 6 6-6" />,
    check: <path d="m5 12 4 4L19 6" />,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function Logo() {
  return <div className="logo" aria-label="Body Mechanic Gym"><span className="logo-mark"><b>B</b><b>M</b></span><span className="logo-name">BODY MECHANIC<small>GYM · INDORE</small></span></div>;
}

function Button({ children, onClick, secondary = false, href, type = 'button' }: { children: React.ReactNode; onClick?: () => void; secondary?: boolean; href?: string; type?: 'button' | 'submit' }) {
  const content = <>{children}<Icon name="arrow" size={18} /></>;
  if (href) return <a className={`btn ${secondary ? 'btn-secondary' : ''}`} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{content}</a>;
  return <button type={type} className={`btn ${secondary ? 'btn-secondary' : ''}`} onClick={onClick}>{content}</button>;
}

function Header({ page, go }: { page: Page; go: (page: Page) => void }) {
  const [open, setOpen] = useState(false);
  return <header className="header"><div className="nav shell">
    <button className="logo-button" onClick={() => go('home')}><Logo /></button>
    <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Primary navigation">
      {navItems.map(item => <button key={item.page} className={page === item.page ? 'active' : ''} onClick={() => { go(item.page); setOpen(false); }}>{item.label}</button>)}
      <Button onClick={() => { go('contact'); setOpen(false); }}>Join now</Button>
    </nav>
    <button className="menu-button" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} size={26} /></button>
  </div></header>;
}

function Eyebrow({ children }: { children: React.ReactNode }) { return <div className="eyebrow"><span />{children}</div>; }
function SectionTitle({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return <div className={`section-title ${center ? 'center' : ''}`}><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function PageHero({ eyebrow, title, text, image = images.hero }: { eyebrow: string; title: string; text: string; image?: string }) {
  return <section className="page-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(11,11,13,.98) 0%, rgba(11,11,13,.72) 52%, rgba(11,11,13,.4) 100%), url(${image})` }}>
    <div className="shell page-hero-content"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{text}</p></div>
  </section>;
}

function FacilityCard({ item, onClick }: { item: typeof facilities[number]; onClick?: () => void }) {
  return <article className="facility-card" onClick={onClick}><img src={item[2]} alt="" /><div className="card-shade" /><div className="facility-content"><span>0{facilities.indexOf(item) + 1}</span><h3>{item[0]}</h3><p>{item[1]}</p><div className="text-link">Explore <Icon name="arrow" size={17} /></div></div></article>;
}

function TrainerCard({ image, index }: { image: string; index: number }) {
  return <article className="trainer-card"><img src={image} alt="Trainer profile placeholder" /><div className="trainer-info"><span>TRAINER PROFILE {String(index).padStart(2, '0')}</span><h3>Name to be confirmed</h3><p>Specialization and verified qualifications will appear here.</p><a href={whatsapp} target="_blank" rel="noreferrer">Enquire about training <Icon name="arrow" size={16} /></a></div></article>;
}

function PriceCard({ title, months }: { title: string; months: string }) {
  return <article className="price-card"><div className="price-top"><span>{months}</span><h3>{title}</h3></div><div className="price">₹—<small>Price on enquiry</small></div><ul><li><Icon name="check" size={18} />Gym access</li><li><Icon name="check" size={18} />Available facility access</li><li><Icon name="check" size={18} />Benefits confirmed on enquiry</li></ul><Button href={whatsapp} secondary>Enquire now</Button><p className="terms">Current terms and pricing will be confirmed by BM Gym.</p></article>;
}

function CTA({ go }: { go: (page: Page) => void }) {
  return <section className="cta" style={{ backgroundImage: `linear-gradient(90deg, rgba(11,11,13,.96), rgba(11,11,13,.55)), url(${images.athlete})` }}><div className="shell cta-inner"><div><Eyebrow>Start today</Eyebrow><h2>YOUR NEXT CHAPTER<br />STARTS HERE.</h2><p>Ready to take the next step? Talk to BM Gym about the right membership option for you.</p></div><div className="button-row"><Button href={whatsapp}>Enquire on WhatsApp</Button><Button href={`tel:${phone}`} secondary>Call the gym</Button></div></div></section>;
}

function Footer({ go }: { go: (page: Page) => void }) {
  return <footer><div className="shell footer-grid"><div className="footer-brand"><Logo /><p>A focused training environment for strength, movement and consistent progress in Vijay Nagar, Indore.</p><a href="https://www.instagram.com/_bm_gym/" target="_blank" rel="noreferrer"><Icon name="instagram" /> @_bm_gym</a></div>
    <div><h4>Explore</h4>{navItems.slice(0, 6).map(i => <button key={i.page} onClick={() => go(i.page)}>{i.label}</button>)}</div>
    <div><h4>Train</h4>{facilities.slice(0, 6).map(i => <span key={i[0]}>{i[0]}</span>)}</div>
    <div className="footer-contact"><h4>Visit BM Gym</h4><a href={`tel:${phone}`}><Icon name="phone" />+91 89599 71616</a><a href={directions} target="_blank" rel="noreferrer"><Icon name="pin" /><span>2nd & 3rd Floor, near Firangi Cafe & Lifecare Hospital, Scheme 78, Vijay Nagar, Indore 452010</span></a><span><Icon name="clock" />Open 24 hours</span></div>
  </div><div className="shell copyright"><span>© 2025 BM (Body Mechanic) Gym. All rights reserved.</span><span>STRENGTH · DISCIPLINE · PROGRESS</span></div></footer>;
}

function Home({ go }: { go: (page: Page) => void }) {
  return <>
    <section className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(11,11,13,.98) 0%, rgba(11,11,13,.76) 48%, rgba(11,11,13,.2) 100%), linear-gradient(0deg, #0B0B0D 0%, transparent 28%), url(${images.hero})` }}>
      <div className="shell hero-inner"><div className="hero-copy"><Eyebrow>Body Mechanic · Indore</Eyebrow><h1>BUILT BY DISCIPLINE.<br /><em>DEFINED BY STRENGTH.</em></h1><p>Your fitness journey starts here. Train stronger, move better, and become your best self.</p><div className="button-row"><Button onClick={() => go('contact')}>Enquire about membership</Button><Button onClick={() => go('gallery')} secondary>Explore our gym</Button></div></div></div>
      <div className="shell hero-meta"><span><Icon name="clock" />Open 24 hours</span><span><Icon name="user" />Personal training</span><span><Icon name="bolt" />Modern equipment</span><span className="scroll">Scroll to explore <b>↓</b></span></div>
    </section>
    <section className="highlight-strip"><div className="shell highlights">{[['clock','24/7 Gym Availability'],['bolt','Strength & Weight Training'],['user','Personal Training'],['grid','Multiple Fitness Activities']].map((x,i) => <div key={x[1]}><b>0{i+1}</b><Icon name={x[0]} size={25} /><span>{x[1]}</span></div>)}</div></section>
    <section className="section shell split about-preview"><div className="image-frame"><img src={images.interior} alt="Premium gym interior placeholder" /><span>STOCK IMAGE · PLACEHOLDER</span></div><div><SectionTitle eyebrow="The BM approach" title="MORE THAN A GYM. A PLACE TO GET STRONGER." text="Discover a training environment built around fitness, consistency and personal progress." /><p className="body-copy">From focused strength work to energetic group activities, BM Gym gives you the space and options to keep showing up for your goals.</p><Button onClick={() => go('about')} secondary>Discover BM Gym</Button></div></section>
    <section className="section section-alt"><div className="shell"><SectionTitle eyebrow="Train your way" title="EVERYTHING YOU NEED TO TRAIN BETTER." text="A complete range of training options, all under one roof." /><div className="facility-grid">{facilities.slice(0,6).map(item => <FacilityCard key={item[0]} item={item} onClick={() => go('facilities')} />)}</div><div className="center-button"><Button onClick={() => go('facilities')} secondary>View all facilities</Button></div></div></section>
    <section className="section shell"><SectionTitle eyebrow="Why BM" title="YOUR GOALS. YOUR DISCIPLINE. YOUR PROGRESS." center /><div className="values">{[['24','Convenient 24-Hour Availability'],['11','Multiple Fitness Activities'],['01','Personal Training Options'],['BM','Modern Training Environment']].map((v,i) => <article key={v[1]}><span>{v[0]}</span><b>0{i+1}</b><h3>{v[1]}</h3><p>Built to give you more ways to train with consistency, focus and purpose.</p></article>)}</div></section>
    <section className="experience" style={{ backgroundImage: `linear-gradient(90deg, rgba(11,11,13,.96), rgba(11,11,13,.2)), url(${images.athlete})` }}><div className="shell"><div className="experience-copy"><Eyebrow>The training experience</Eyebrow><h2>SHOW UP.<br /><em>PUT IN THE WORK.</em></h2><p>Progress is built one session at a time. Find your rhythm in an environment made for movement.</p><Button onClick={() => go('contact')}>Start your enquiry</Button></div></div></section>
    <section className="section shell"><SectionTitle eyebrow="Personal guidance" title="GUIDANCE THAT MOVES YOU FORWARD." text="Connect with the team to find the right personal training support for your goals." /><div className="trainer-grid"><TrainerCard image={images.trainer} index={1} /><TrainerCard image={images.trainer2} index={2} /><TrainerCard image={images.trainer3} index={3} /></div></section>
    <section className="section section-alt"><div className="shell"><SectionTitle eyebrow="Memberships" title="FIND YOUR TRAINING PLAN." center /><div className="pricing-grid"><PriceCard title="Monthly Membership" months="01 MONTH" /><PriceCard title="Quarterly Membership" months="03 MONTHS" /><PriceCard title="Annual Membership" months="12 MONTHS" /></div></div></section>
    <GalleryPreview go={go} />
    <section className="section section-alt"><div className="shell reviews"><div><SectionTitle eyebrow="Google reviews" title="WHAT MEMBERS SAY." text="See verified feedback directly on the BM Gym Google Business Profile." /><Button href={directions} secondary>View Google reviews</Button></div><div className="rating"><strong>3.9</strong><div><span>★★★★<i>★</i></span><p>Based on 53 Google reviews</p></div></div><div className="review-placeholder"><span>REVIEW CONTENT PLACEHOLDER</span><p>Authentic review excerpts will be displayed here once supplied and verified.</p><b>Verified Google review</b></div></div></section>
    <CTA go={go} />
  </>;
}

function GalleryPreview({ go }: { go: (page: Page) => void }) {
  const gallery = [images.interior, images.equipment, images.machine, images.athlete, images.studio];
  return <section className="section shell"><SectionTitle eyebrow="Inside Body Mechanic" title="STEP INSIDE BM GYM." text="A glimpse of the atmosphere, equipment and energy. Stock imagery shown as visual placeholders." /><div className="gallery-preview">{gallery.map((img,i) => <div key={img} className={`gallery-${i+1}`}><img src={img} alt="Gym stock photography placeholder" /><span>STOCK IMAGE · PLACEHOLDER</span></div>)}</div><div className="center-button"><Button onClick={() => go('gallery')} secondary>View full gallery</Button></div></section>;
}

function About({ go }: { go: (page: Page) => void }) {
  return <><PageHero eyebrow="About Body Mechanic" title="GET TO KNOW BM GYM." text="A focused fitness destination in Vijay Nagar, Indore, created for people ready to move, train and progress." image={images.interior} />
    <section className="section shell split"><div><SectionTitle eyebrow="The environment" title="TRAIN WITH INTENTION. PROGRESS WITH CONSISTENCY." /><p className="body-copy">BM Gym brings strength training, cardio, group fitness and individual guidance together in one accessible training environment. Whether you are building a new routine or advancing an established one, the focus stays on purposeful movement.</p><p className="body-copy">No invented milestones. No empty claims. Just a broad range of fitness activities and the space to put in meaningful work.</p></div><div className="image-frame tall"><img src={images.machine} alt="Gym equipment placeholder" /><span>STOCK IMAGE · PLACEHOLDER</span></div></section>
    <section className="section section-alt"><div className="shell"><SectionTitle eyebrow="Training philosophy" title="A BETTER ROUTINE STARTS WITH SHOWING UP." center /><div className="principles"><article><span>01</span><h3>Move with purpose</h3><p>Choose training that supports your goals, mobility and everyday performance.</p></article><article><span>02</span><h3>Build consistency</h3><p>24-hour access makes it easier to create a routine around your schedule.</p></article><article><span>03</span><h3>Keep progressing</h3><p>Explore varied training options to stay engaged and keep moving forward.</p></article></div></div></section>
    <section className="section shell"><SectionTitle eyebrow="Under one roof" title="MORE WAYS TO MOVE." /><div className="pill-list">{facilities.map(f => <span key={f[0]}>{f[0]}</span>)}</div></section><CTA go={go} /></>;
}

function Facilities({ go }: { go: (page: Page) => void }) {
  return <><PageHero eyebrow="Facilities & activities" title="YOUR FITNESS. YOUR WAY." text="Explore the fitness activities and training options available at BM Gym." image={images.equipment} /><section className="section shell"><SectionTitle eyebrow="Explore the gym" title="ELEVEN WAYS TO MOVE FORWARD." text="Find the training style that works for you, then build a routine that lasts." /><div className="facility-grid all">{facilities.map(item => <FacilityCard key={item[0]} item={item} onClick={() => go('contact')} />)}</div></section><CTA go={go} /></>;
}

function Trainers({ go }: { go: (page: Page) => void }) {
  return <><PageHero eyebrow="Personal training" title="MEET YOUR TRAINING TEAM." text="Explore personal training support and connect with BM Gym to find guidance suited to your goals." image={images.trainer} /><section className="section shell"><SectionTitle eyebrow="Trainer profiles" title="GUIDANCE, BUILT AROUND YOU." text="Trainer details below are intentionally editable placeholders. Names, qualifications and experience will only be published once verified." /><div className="trainer-grid"><TrainerCard image={images.trainer} index={1} /><TrainerCard image={images.trainer2} index={2} /><TrainerCard image={images.trainer3} index={3} /></div></section><section className="section section-alt"><div className="shell split compact"><SectionTitle eyebrow="Find your fit" title="LOOKING FOR PERSONAL GUIDANCE?" text="Tell us what you want to work toward. The BM Gym team can help you understand the personal training options currently available." /><Button href={whatsapp}>Enquire on WhatsApp</Button></div></section><CTA go={go} /></>;
}

const faqs = [
  ['Is BM Gym open 24 hours?', 'Yes. BM Gym is listed as open 24 hours. Contact the gym directly to confirm access details for your chosen membership.'],
  ['What membership plans are available?', 'Monthly, quarterly and annual membership enquiries are available. Current prices and included benefits are confirmed directly by BM Gym.'],
  ['Can I enquire about personal training?', 'Yes. Use the enquiry form or WhatsApp button and select personal training as your area of interest.'],
  ['Which fitness activities are offered?', 'Available options include weight training, cardio, CrossFit, cycling, aerobics, dance fitness, yoga, Zumba, personal training, nutrition consulting and a steam room.'],
];

function FAQ() {
  const [open, setOpen] = useState(0);
  return <div className="faq">{faqs.map((f,i) => <article key={f[0]} className={open === i ? 'open' : ''}><button onClick={() => setOpen(open === i ? -1 : i)}><span><b>0{i+1}</b>{f[0]}</span><Icon name="chevron" /></button>{open === i && <p>{f[1]}</p>}</article>)}</div>;
}

function Memberships({ go }: { go: (page: Page) => void }) {
  return <><PageHero eyebrow="Memberships" title="INVEST IN YOUR FITNESS." text="Explore membership options and find a plan that fits your training goals." image={images.dark} /><section className="section shell"><SectionTitle eyebrow="Flexible options" title="CHOOSE YOUR COMMITMENT." text="Pricing and terms remain editable and are confirmed directly by BM Gym." /><div className="pricing-grid"><PriceCard title="Monthly Membership" months="01 MONTH" /><PriceCard title="Quarterly Membership" months="03 MONTHS" /><PriceCard title="Annual Membership" months="12 MONTHS" /></div></section><section className="section section-alt"><div className="shell split faq-layout"><SectionTitle eyebrow="Before you join" title="FREQUENTLY ASKED QUESTIONS." text="Clear answers to help you take the next step." /><FAQ /></div></section><section className="section shell"><div className="hours-banner"><div><Icon name="clock" size={32} /><span>Listed opening hours</span><strong>OPEN 24 HOURS</strong></div><Button onClick={() => go('contact')}>Send an enquiry</Button></div></section></>;
}

const galleryItems = [
  ['Gym Interior', images.interior], ['Weight Training', images.equipment], ['Cardio', images.machine],
  ['Equipment', images.dark], ['Training Sessions', images.athlete], ['Fitness Activities', images.trainer2],
  ['Gym Interior', images.studio], ['Personal Training', images.trainer], ['Fitness Activities', images.trainer3],
];

function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const move = (step: number) => setSelected(s => s === null ? null : (s + step + galleryItems.length) % galleryItems.length);
  return <><PageHero eyebrow="The gallery" title="INSIDE BODY MECHANIC." text="Explore the training atmosphere, equipment and activity spaces. Stock photography is shown as a placeholder until authentic BM Gym images are supplied." image={images.studio} /><section className="section shell"><div className="gallery-grid">{galleryItems.map((g,i) => <button key={`${g[0]}${i}`} onClick={() => setSelected(i)}><img src={g[1]} alt={`${g[0]} stock placeholder`} /><span><b>{g[0]}</b><small>Stock image · Placeholder</small></span></button>)}</div></section>{selected !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image"><button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close lightbox"><Icon name="close" size={28} /></button><button className="lightbox-prev" onClick={() => move(-1)} aria-label="Previous image">←</button><figure><img src={galleryItems[selected][1]} alt={`${galleryItems[selected][0]} placeholder`} /><figcaption><b>{galleryItems[selected][0]}</b><span>Stock image placeholder · {selected+1} / {galleryItems.length}</span></figcaption></figure><button className="lightbox-next" onClick={() => move(1)} aria-label="Next image">→</button></div>}</>;
}

function ContactForm() {
  const [status, setStatus] = useState<'idle'|'error'|'success'>('idle');
  const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); const data = new FormData(e.currentTarget); if (!data.get('name') || !data.get('phone') || !data.get('interest') || !data.get('message')) setStatus('error'); else { setStatus('success'); e.currentTarget.reset(); } };
  return <form onSubmit={submit} noValidate><div className="form-grid"><label>Full Name *<input name="name" placeholder="Your full name" /></label><label>Phone Number *<input name="phone" type="tel" placeholder="+91" /></label><label>Email Address <small>Optional</small><input name="email" type="email" placeholder="name@email.com" /></label><label>Interested In *<select name="interest" defaultValue=""><option value="" disabled>Select an option</option><option>Gym Membership</option><option>Personal Training</option><option>Fitness Classes</option><option>General Enquiry</option></select></label><label className="full">Message *<textarea name="message" rows={5} placeholder="Tell us how we can help" /></label></div>{status === 'error' && <div className="form-status error">Please complete all required fields before sending.</div>}{status === 'success' && <div className="form-status success">Your enquiry has been captured. This is a front-end demo; please call or WhatsApp BM Gym for an immediate response.</div>}<Button type="submit">Send enquiry</Button></form>;
}

function Contact() {
  return <><PageHero eyebrow="Contact BM Gym" title="LET'S GET YOU STARTED." text="Have questions about memberships, facilities or training? Contact BM Gym." image={images.machine} /><section className="section shell contact-grid"><div><SectionTitle eyebrow="Make an enquiry" title="TELL US WHAT YOU'RE WORKING TOWARD." text="Share a few details and choose what you are interested in." /><ContactForm /></div><aside><h3>BM (Body Mechanic) Gym</h3><a href={directions} target="_blank" rel="noreferrer"><Icon name="pin" /><span>2nd & 3rd Floor, near Firangi Cafe & Lifecare Hospital, Scheme Number 78, Part II, Scheme 78, Vijay Nagar, Indore, Madhya Pradesh 452010</span></a><a href={`tel:${phone}`}><Icon name="phone" /><span>+91 89599 71616</span></a><div><Icon name="clock" /><span><small>Listed opening hours</small>Open 24 hours</span></div><a href="https://www.instagram.com/_bm_gym/" target="_blank" rel="noreferrer"><Icon name="instagram" /><span>@_bm_gym</span></a><Button href={whatsapp}>WhatsApp the gym</Button></aside></section><section className="section section-alt"><div className="shell location-grid"><div className="map-placeholder"><Icon name="pin" size={40} /><h3>BM GYM · VIJAY NAGAR</h3><p>Interactive Google Map placeholder</p><Button href={directions} secondary>Get directions</Button></div><div><SectionTitle eyebrow="Visit us" title="FIND YOUR WAY TO BM." text="Conveniently located in Scheme 78, Vijay Nagar, close to Firangi Cafe and Lifecare Hospital." /><div className="button-row"><Button href={`tel:${phone}`} secondary>Click to call</Button><Button href={whatsapp}>WhatsApp enquiry</Button></div></div></div></section></>;
}

export default function App() {
  const initial = (location.hash.replace('#/', '') || 'home') as Page;
  const [page, setPage] = useState<Page>(navItems.some(i => i.page === initial) ? initial : 'home');
  const go = (next: Page) => { setPage(next); history.pushState({}, '', `#/${next}`); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  useEffect(() => { const handler = () => { const next = location.hash.replace('#/', '') as Page; if (navItems.some(i => i.page === next)) { setPage(next); window.scrollTo(0,0); } }; addEventListener('popstate', handler); return () => removeEventListener('popstate', handler); }, []);
  const pages: Record<Page, React.ReactNode> = { home: <Home go={go} />, about: <About go={go} />, facilities: <Facilities go={go} />, trainers: <Trainers go={go} />, memberships: <Memberships go={go} />, gallery: <Gallery />, contact: <Contact /> };
  return <div className="app"><Header page={page} go={go} /><main>{pages[page]}</main><Footer go={go} /></div>;
}
