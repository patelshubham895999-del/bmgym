import { FormEvent, useEffect, useState } from 'react';

type Page = 'home' | 'about' | 'facilities' | 'trainers' | 'memberships' | 'gallery' | 'contact';

export const gymImages = {
  heroBeast: '/images/gym/img_9828.webp',
  fullFloor: '/images/gym/img_9825.webp',
  entranceDoor: '/images/gym/img_9826.webp',
  interiorLight: '/images/gym/img_9827.webp',
  cardioNeon: '/images/gym/img_9804.webp',
  cardioSuite: '/images/gym/img_9805.webp',
  spinStudio: '/images/gym/img_9806.webp',
  spinBikes: '/images/gym/img_9808.webp',
  legExtension: '/images/gym/img_9807.webp',
  legPress: '/images/gym/img_9809.webp',
  smithMachine: '/images/gym/img_9810.webp',
  chestPressAvon: '/images/gym/img_9813.webp',
  tricepDips: '/images/gym/img_9814.webp',
  strengthPush: '/images/gym/img_9815.webp',
  dumbbellZone: '/images/gym/img_9816.webp',
  preacherCurl: '/images/gym/img_9817.webp',
  olympicBench: '/images/gym/img_9818.webp',
  benchChevrons: '/images/gym/img_9819.webp',
  inclineBench: '/images/gym/img_9820.webp',
  powerRack: '/images/gym/img_9821.webp',
  cableCross: '/images/gym/img_9822.webp',
};

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: 'weights' | 'cardio' | 'machines' | 'floor';
  desc: string;
}

export const allGalleryItems: GalleryItem[] = [
  { id: '9828', src: gymImages.heroBeast, title: 'Beast Mode On · Main Lifting Floor', category: 'floor', desc: 'Olympic benches, Bullrock rigs and high-energy training atmosphere.' },
  { id: '9825', src: gymImages.fullFloor, title: 'Panoramic Gym Arena', category: 'floor', desc: 'Spacious air-conditioned workout floor with "Push Your Limit" motivational zone.' },
  { id: '9826', src: gymImages.entranceDoor, title: 'Body Mechanic Gym Entrance', category: 'floor', desc: 'Official BM Gym of Fitness entrance at Scheme 78, Vijay Nagar, Indore.' },
  { id: '9821', src: gymImages.powerRack, title: 'Bullrock Power Rack & Lifting Platform', category: 'weights', desc: 'Dedicated deadlift & squat platform with Olympic barbells and bumper plates.' },
  { id: '9818', src: gymImages.olympicBench, title: 'Olympic Flat Bench Press Station', category: 'weights', desc: 'Heavy-duty Olympic flat bench with precision barbell and weighted cast plates.' },
  { id: '9816', src: gymImages.dumbbellZone, title: 'Dumbbell Zone & Incline Benches', category: 'weights', desc: 'Full rack of precision dumbbells with multiple heavy-duty adjustable benches.' },
  { id: '9820', src: gymImages.inclineBench, title: 'Olympic Incline Bench Station', category: 'weights', desc: 'Targeted upper chest strength press with cable crossover studio backdrop.' },
  { id: '9804', src: gymImages.cardioNeon, title: 'Cardio Suite · "Get Fit Don\'t Quit"', category: 'cardio', desc: 'Commercial Avon treadmills under vibrant LED motivational lights.' },
  { id: '9805', src: gymImages.cardioSuite, title: 'Cardio & Cross-Trainer Bay', category: 'cardio', desc: 'High-end treadmills, elliptical cross trainers, and core workout benches.' },
  { id: '9806', src: gymImages.spinStudio, title: 'Spinning Studio & Ab Stations', category: 'cardio', desc: 'Commercial spin bikes lined against full-length mirrors with yellow chevron accents.' },
  { id: '9808', src: gymImages.spinBikes, title: 'High-Intensity Indoor Spin Bikes', category: 'cardio', desc: 'Commercial friction-resistance spin cycles for endurance and HIIT sessions.' },
  { id: '9822', src: gymImages.cableCross, title: 'Dual Cable Functional Trainer', category: 'machines', desc: 'Multi-angle dual pulley cable machine with multi-grip pull-up handles.' },
  { id: '9809', src: gymImages.legPress, title: '45° Heavy Leg Press & Hack Squat', category: 'machines', desc: 'Massive quad and glute driver equipped with safety stops, Swiss ball, and plyo box.' },
  { id: '9807', src: gymImages.legExtension, title: 'Turbuster Seated Leg Extension', category: 'machines', desc: 'Pin-loaded quadriceps and hamstring isolation machines with ergonomic padding.' },
  { id: '9810', src: gymImages.smithMachine, title: 'Smith Machine & Kettlebell Station', category: 'machines', desc: 'Ultra-smooth guided bar tracking for safe squats, presses, and calisthenics.' },
  { id: '9814', src: gymImages.tricepDips, title: 'Turbuster Tricep Dips & Chest Press', category: 'machines', desc: 'Plate & pin-loaded tricep press machine with signature red athletic arms.' },
  { id: '9817', src: gymImages.preacherCurl, title: 'Preacher Curl Arm Isolation Station', category: 'machines', desc: 'Focused bicep blast station under the "Stronger Than Yesterday" wall banner.' },
  { id: '9813', src: gymImages.chestPressAvon, title: 'Avon Ergonomic Seated Chest Press', category: 'machines', desc: 'Targeted pectoral contraction with dual-handle neutral and wide grip options.' },
  { id: '9815', src: gymImages.strengthPush, title: 'Strength Training Corridor', category: 'floor', desc: 'Multi-station resistance training setups and free-weight plates.' },
  { id: '9819', src: gymImages.benchChevrons, title: 'Heavy Iron Chest Bay', category: 'weights', desc: 'Competition spec bench press surrounded by high-impact rubber flooring.' },
  { id: '9827', src: gymImages.interiorLight, title: 'Strength & Machine Floor Ambience', category: 'floor', desc: 'Modern black industrial aesthetic with overhead linear lights and mirrors.' },
];

const facilitiesList = [
  {
    title: 'Bullrock Power & Squat Racks',
    desc: 'Dedicated heavy lifting platforms with Olympic barbells, safety catches and bumper plates for powerlifting and strength development.',
    image: gymImages.powerRack,
    tag: 'STRENGTH RIGS',
  },
  {
    title: 'Olympic Bench Press Zone',
    desc: 'Competition-standard flat and incline Olympic benches with precision barbells and heavy cast plates.',
    image: gymImages.olympicBench,
    tag: 'FREE WEIGHTS',
  },
  {
    title: 'Full Dumbbell & Free Weight Bay',
    desc: 'Complete pairs of dumbbells ranging from beginner to heavy iron, backed by multiple adjustable incline/decline benches.',
    image: gymImages.dumbbellZone,
    tag: 'HYPERTROPHY',
  },
  {
    title: 'Avon Commercial Cardio Suite',
    desc: 'Heavy-duty motorized treadmills and elliptical trainers under our signature "GET FIT DON\'T QUIT" ambient neon lights.',
    image: gymImages.cardioNeon,
    tag: 'CARDIO BAY',
  },
  {
    title: 'Dual Cable Functional Trainer',
    desc: '16-point adjustable dual pulley cables with various attachments, tricep ropes, handles, and wide pull-up bars.',
    image: gymImages.cableCross,
    tag: 'CABLES & CORE',
  },
  {
    title: '45° Heavy Leg Press & Hack Squat',
    desc: 'Plate-loaded lower-body builder capable of heavy loads, accompanied by Swiss stability balls and plyometric boxes.',
    image: gymImages.legPress,
    tag: 'LOWER BODY',
  },
  {
    title: 'Indoor Spin & Cycling Zone',
    desc: 'High-cadence commercial spin bikes positioned before full-length mirrors for stamina and endurance training.',
    image: gymImages.spinStudio,
    tag: 'ENDURANCE',
  },
  {
    title: 'Smith Machine & Calisthenics Rig',
    desc: 'Guided barbell tracking system for controlled squats, shrugs, and bench presses, alongside color-coded kettlebells.',
    image: gymImages.smithMachine,
    tag: 'FUNCTIONAL',
  },
  {
    title: 'Pin-Loaded Turbuster & Avon Units',
    desc: 'Biomechanical isolation machines for chest, back, triceps, and legs designed for safe, repeatable hypertrophy.',
    image: gymImages.tricepDips,
    tag: 'ISOLATION',
  },
  {
    title: 'Arm Blaster & Preacher Station',
    desc: 'Ergonomic preacher bench and curl station to isolate biceps and build arm density under "Stronger Than Yesterday".',
    image: gymImages.preacherCurl,
    tag: 'ARM BLASTER',
  },
  {
    title: 'Personal Training & Transformation',
    desc: 'One-on-one personalized coaching, technique correction, nutrition guidance, and tailored progress mapping.',
    image: gymImages.fullFloor,
    tag: '1-ON-1 COACHING',
  },
  {
    title: 'Steam & Recovery Suite',
    desc: 'Post-workout rejuvenation, muscle relaxation, clean changing areas, and secure storage lockers.',
    image: gymImages.interiorLight,
    tag: 'RECOVERY',
  },
];

const navItems: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About', page: 'about' },
  { label: 'Facilities', page: 'facilities' },
  { label: 'Trainers', page: 'trainers' },
  { label: 'Memberships', page: 'memberships' },
  { label: 'Gallery', page: 'gallery' },
  { label: 'Contact', page: 'contact' },
];

const phoneDisplay = '+91 91655 55523';
const phoneTel = '+919165555523';
const secondaryPhone = '+91 74156 55395';
const secondaryPhoneTel = '+917415655395';
const waNumber = '919165555523';
export const getWhatsAppUrl = (text: string) => `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
const phone = phoneDisplay;
const whatsapp = getWhatsAppUrl('Hello BM Gym, I would like to enquire about membership and training.');
const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('BM Gym, Scheme Number 78, Vijay Nagar, Indore, Madhya Pradesh 452010')}`;
const instagramUrl = 'https://www.instagram.com/bm_gym_vijaynagar_78/';
const instagramHandle = '@bm_gym_vijaynagar_78';
const gymHoursText = 'Mon–Sat: Open 24 Hours · Sun: 9:00 AM – 12:00 PM';

export const gymFlyers = {
  membershipRates: '/images/bm-membership-rates.png',
  facilities: '/images/bm-facilities-flyer.png',
};

export interface MembershipPlan {
  id: string;
  title: string;
  months: string;
  price: string;
  period: string;
  featured?: boolean;
  badge?: string;
  features: string[];
}

export const membershipPlans: MembershipPlan[] = [
  {
    id: '1m',
    title: '1 Month Kickstart',
    months: '01 MONTH',
    price: '₹2,500',
    period: 'Single Month Full Access',
    features: [
      'Mon–Sat 24 Hours full gym access',
      'Sunday 9:00 AM – 12:00 PM workout bay',
      'Bullrock power rigs & Olympic free weights',
      'Avon commercial cardio & Turbuster machines',
      'Steam bath & hot shower amenities',
      'Temporary locker facility included',
    ],
  },
  {
    id: '3m',
    title: '3 Months Transformation',
    months: '03 MONTHS',
    price: '₹4,500',
    period: 'Only ₹1,500/mo · Save ₹3,000',
    featured: true,
    badge: 'Most Popular',
    features: [
      'Save ₹3,000 compared to monthly plan',
      'Unlimited Mon–Sat 24hr gym access',
      'General fitness training guidance',
      'Custom workout split & form evaluation',
      'Nutrition & fitness counselling session',
      'Steam bath, hot shower & locker access',
    ],
  },
  {
    id: '6m',
    title: '6 Months Muscle & Fit',
    months: '06 MONTHS',
    price: '₹6,500',
    period: 'Only ₹1,083/mo · Save ₹8,500',
    badge: 'Best Value',
    features: [
      'Huge savings — just ₹1,083 per month',
      'Continuous 6-month progress commitment',
      'Free periodic body composition review',
      'Dietary guidance & hypertrophy charting',
      'Steam bath, shower & secure locker access',
      'Full access to all zones & machines',
    ],
  },
  {
    id: '1y',
    title: '1 Year Beast Annual',
    months: '12 MONTHS',
    price: '₹8,500',
    period: 'Only ₹708/mo · Save ₹21,500',
    badge: 'Maximum Savings',
    features: [
      'Lowest rate — only ₹708 per month!',
      'Save ₹21,500 over 12 single months',
      'Full 365-day access & locker usage',
      'Complete lifestyle nutrition & workout guide',
      'Steam bath, shower & recovery suite',
      'Complimentary workout trial pass for friends',
    ],
  },
];

export const personalTrainingPlans = [
  {
    title: '1 Month Personal Training',
    duration: '01 MONTH PT',
    price: '₹6,000',
    period: '1-on-1 Certified Coach',
    features: [
      '1-on-1 daily coach instruction & supervision',
      'Personalized workout routine split for your body type',
      'Targeted nutrition & macro counting chart',
      'Form correction to prevent injury & maximize growth',
    ],
  },
  {
    title: '3 Months PT Transformation',
    duration: '03 MONTHS PT',
    price: '₹15,000',
    period: 'Full 90-Day Transformation',
    badge: 'Save ₹3,000',
    featured: true,
    features: [
      'Full 90 days of dedicated 1-on-1 mentorship',
      'Weekly body fat & measurement progression tracking',
      'Progressive overload programming on Bullrock rigs',
      'Comprehensive supplementation & diet optimization',
    ],
  },
];

export const extraTimePlans = [
  {
    title: 'One Day Pass',
    price: '₹150',
    period: 'Single Session',
    desc: 'Ideal for trial workouts, out-of-town travelers, or testing our Bullrock racks.',
  },
  {
    title: 'One Week Pass',
    price: '₹700',
    period: '7 Days Unlimited',
    desc: 'Flexible weekly training pass with full floor, cardio, and steam access.',
  },
];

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
    dumbbell: <path d="m6.5 6.5 11 11M3 8l5-5 3 3-5 5ZM13 18l5-5 3 3-5 5Z" />,
    whatsapp: <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8.9-1 1.1-.2.2-.4.2-.7.1s-1.3-.5-2.5-1.5c-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.7.1-.1.3-.4.5-.6.2-.2.2-.3.3-.5.1-.2 0-.4-.1-.5s-.7-1.7-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.9c0 1.7 1.2 3.4 1.4 3.6.2.2 2.4 3.7 5.8 5.1 3.4 1.4 3.4 1 4 .9.6-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.4Z" />,
  };
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {paths[name] || paths.arrow}
    </svg>
  );
}

function Logo() {
  return (
    <div className="bm-badge" aria-label="Body Mechanic Gym Indore">
      <div className="bm-emblem">
        <span>BM</span>
      </div>
      <div className="bm-logo-text">
        <span className="bm-logo-title">BODY <b>MECHANIC</b></span>
        <span className="bm-logo-sub">GYM OF FITNESS · INDORE</span>
      </div>
    </div>
  );
}

function Button({
  children,
  onClick,
  secondary = false,
  whatsappBtn = false,
  href,
  type = 'button',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  secondary?: boolean;
  whatsappBtn?: boolean;
  href?: string;
  type?: 'button' | 'submit';
}) {
  const content = (
    <>
      {children}
      <Icon name={whatsappBtn ? 'whatsapp' : 'arrow'} size={18} />
    </>
  );
  const className = `btn ${secondary ? 'btn-secondary' : ''} ${whatsappBtn ? 'btn-whatsapp' : ''}`;
  if (href) {
    return (
      <a className={className} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={className} onClick={onClick}>
      {content}
    </button>
  );
}

function Header({ page, go }: { page: Page; go: (page: Page) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="nav shell">
        <button className="logo-button" onClick={() => go('home')}>
          <Logo />
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Primary navigation">
          {navItems.map((item) => (
            <button
              key={item.page}
              className={page === item.page ? 'active' : ''}
              onClick={() => {
                go(item.page);
                setOpen(false);
              }}
            >
              {item.label}
            </button>
          ))}
          <Button onClick={() => { go('contact'); setOpen(false); }}>Join Now</Button>
          <div className="nav-contact-mobile">
            <a href={`tel:${phoneTel}`} className="nav-mobile-call">
              <Icon name="phone" size={16} /> {phoneDisplay}
            </a>
            <a href={whatsapp} target="_blank" rel="noreferrer" className="nav-mobile-wa">
              <Icon name="whatsapp" size={16} /> WhatsApp Us
            </a>
          </div>
        </nav>
        <button className="menu-button" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} size={28} />
        </button>
      </div>
    </header>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-line" />
      {children}
    </div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  text,
  center = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  center?: boolean;
}) {
  return (
    <div className={`section-title ${center ? 'center' : ''}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function PageHero({
  eyebrow,
  title,
  text,
  image = gymImages.heroBeast,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image?: string;
}) {
  return (
    <section
      className="page-hero"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(8,9,12,0.96) 0%, rgba(8,9,12,0.80) 50%, rgba(8,9,12,0.45) 100%), linear-gradient(0deg, #08090C 0%, transparent 40%), url(${image})`,
      }}
    >
      <div className="shell page-hero-content">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}

function FacilityCard({
  item,
  index,
  onClick,
}: {
  item: typeof facilitiesList[number];
  index: number;
  onClick?: () => void;
}) {
  return (
    <article className="facility-card" onClick={onClick}>
      <img src={item.image} alt={item.title} loading="lazy" />
      <div className="card-shade" />
      <div className="facility-content">
        <span>{item.tag} · {String(index + 1).padStart(2, '0')}</span>
        <h3>{item.title}</h3>
        <p>{item.desc}</p>
        <div className="text-link">
          Explore Equipment <Icon name="arrow" size={16} />
        </div>
      </div>
    </article>
  );
}

function CTA({ go }: { go: (page: Page) => void }) {
  return (
    <section
      className="cta"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(8,9,12,0.96) 0%, rgba(8,9,12,0.7) 60%), url(${gymImages.heroBeast})`,
      }}
    >
      <div className="shell cta-inner">
        <div>
          <Eyebrow>Ready To Transform?</Eyebrow>
          <h2>BEAST MODE ON.<br />START YOUR TRAINING TODAY.</h2>
          <p>
            Experience Vijay Nagar&apos;s most dedicated 24/7 training environment. Talk directly with our team on WhatsApp or drop in for a free walkthrough.
          </p>
        </div>
        <div className="button-row">
          <Button href={whatsapp} whatsappBtn>
            WhatsApp BM Gym
          </Button>
          <Button onClick={() => go('contact')} secondary>
            Book Free Trial
          </Button>
        </div>
      </div>
    </section>
  );
}

function Footer({ go }: { go: (page: Page) => void }) {
  return (
    <footer>
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>
            A high-energy, authentic 24/7 gym in Vijay Nagar, Indore. Bullrock power rigs, heavy iron, commercial cardio, and dedicated coaching to elevate your fitness journey.
          </p>
          <a href={instagramUrl} target="_blank" rel="noreferrer">
            <Icon name="instagram" /> Follow {instagramHandle} on Instagram
          </a>
        </div>
        <div>
          <h4>Explore</h4>
          {navItems.map((i) => (
            <button key={i.page} onClick={() => go(i.page)}>
              {i.label}
            </button>
          ))}
        </div>
        <div>
          <h4>Training Zones</h4>
          {facilitiesList.slice(0, 6).map((i) => (
            <span key={i.title}>{i.title}</span>
          ))}
        </div>
        <div className="footer-contact">
          <h4>Visit BM Gym</h4>
          <a href={`tel:${phoneTel}`}>
            <Icon name="phone" /> {phoneDisplay}
          </a>
          <a href={directions} target="_blank" rel="noreferrer">
            <Icon name="pin" />
            <span>2nd & 3rd Floor, Near Firangi Cafe & Lifecare Hospital, Scheme 78, Vijay Nagar, Indore 452010</span>
          </a>
          <span>
            <Icon name="clock" /> {gymHoursText}
          </span>
        </div>
      </div>
      <div className="shell copyright">
        <span>© 2026 Body Mechanic (BM) Gym · Vijay Nagar, Indore. All Rights Reserved.</span>
        <span>DISCIPLINE · STRENGTH · PROGRESS</span>
      </div>
    </footer>
  );
}

function Home({ go }: { go: (page: Page) => void }) {
  return (
    <>
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(8,9,12,0.98) 0%, rgba(8,9,12,0.78) 50%, rgba(8,9,12,0.3) 100%), linear-gradient(0deg, #08090C 0%, transparent 35%), url(${gymImages.heroBeast})`,
        }}
      >
        <div className="shell hero-inner">
          <div className="hero-copy">
            <div className="hero-badge-tag">
              <span className="pulse-dot" />
              <span>Vijay Nagar, Indore · Open 24/7</span>
            </div>
            <h1>
              BEAST MODE ON.<br />
              <em>BUILT BY DISCIPLINE.</em>
            </h1>
            <p>
              Train on heavy-duty Bullrock rigs, Olympic lifting platforms, Avon commercial cardio, and isolated machine circuits. Your real fitness journey begins at Body Mechanic Gym.
            </p>
            <div className="button-row">
              <Button href={whatsapp} whatsappBtn>
                Enquire on WhatsApp
              </Button>
              <Button onClick={() => go('gallery')} secondary>
                Explore Real Photos
              </Button>
            </div>
          </div>
        </div>
        <div className="shell hero-meta">
          <span>
            <Icon name="clock" /> 24/7 Gym Access
          </span>
          <span>
            <Icon name="bolt" /> Bullrock & Avon Gear
          </span>
          <span>
            <Icon name="user" /> Certified Personal Coaching
          </span>
          <span className="scroll">
            Scroll down to inspect equipment <b>↓</b>
          </span>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="highlight-strip">
        <div className="shell highlights">
          {[
            ['clock', '24/7 All-Day Access', 'Train anytime around your schedule'],
            ['bolt', 'Heavy Iron & Bullrock Rigs', 'Olympic bench press & deadlift platforms'],
            ['grid', 'Complete Cardio & Spin Bay', 'Avon treadmills & commercial spin studio'],
            ['user', '1-on-1 Certified Coaches', 'Custom workout splits & diet charting'],
          ].map((x, i) => (
            <div key={x[1]}>
              <b>0{i + 1}</b>
              <Icon name={x[0]} size={26} />
              <div>
                <span>{x[1]}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About BM Gym Preview */}
      <section className="section shell split about-preview">
        <div className="image-frame">
          <img src={gymImages.entranceDoor} alt="Body Mechanic Gym Front Entrance" />
          <span className="image-tag-badge">Official BM Entrance · Scheme 78</span>
        </div>
        <div>
          <SectionTitle
            eyebrow="The Real BM Standard"
            title="NO GIMMICKS. JUST PURE IRON AND PURPOSE."
            text="Body Mechanic Gym is designed for individuals who appreciate genuine training. From raw powerlifting platforms to biomechanical isolation units, every square foot is optimized for athletic progression."
          />
          <p className="body-copy">
            Located on the 2nd and 3rd floors in Scheme 78 near Firangi Cafe, we offer Indore&apos;s fitness community an uncompromised 24-hour training environment equipped with world-class Bullrock and Turbuster setups.
          </p>
          <div className="button-row">
            <Button onClick={() => go('about')} secondary>
              Discover Our Story
            </Button>
            <Button href={directions} secondary>
              Get Directions
            </Button>
          </div>
        </div>
      </section>

      {/* Facility Grid Preview */}
      <section className="section section-alt">
        <div className="shell">
          <SectionTitle
            eyebrow="Engineered For Results"
            title="EXPLORE OUR TRAINING ZONES."
            text="Authentic photography of our equipment and training areas right here in Vijay Nagar, Indore."
          />
          <div className="facility-grid">
            {facilitiesList.slice(0, 6).map((item, index) => (
              <FacilityCard key={item.title} item={item} index={index} onClick={() => go('facilities')} />
            ))}
          </div>
          <div className="center-button">
            <Button onClick={() => go('facilities')}>View All 12 Training Facilities</Button>
          </div>
        </div>
      </section>

      {/* Why BM Gym Cards */}
      <section className="section shell">
        <SectionTitle
          eyebrow="Why Train At BM"
          title="YOUR GOALS. YOUR SWEAT. REAL PROGRESS."
          center
        />
        <div className="values">
          {[
            ['24/7', 'Round-The-Clock Access', 'Never miss a workout with complete 24-hour gym access every day of the week.'],
            ['BULL', 'Bullrock Heavy Gear', 'Elite Olympic lifting platforms, safety racks, and calibrated plates for serious lifters.'],
            ['AVON', 'Commercial Cardio Suite', 'Treadmills, spin bikes, and ellipticals to build cardiovascular endurance and burn fat.'],
            ['1-on-1', 'Personalized Guidance', 'Dedicated certified trainers who focus on proper biomechanics, diet, and steady gains.'],
          ].map((v, i) => (
            <article key={v[1]}>
              <span>{v[0]}</span>
              <b>0{i + 1}</b>
              <h3>{v[1]}</h3>
              <p>{v[2]}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section
        className="experience"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(8,9,12,0.96) 0%, rgba(8,9,12,0.6) 60%), url(${gymImages.fullFloor})`,
        }}
      >
        <div className="shell">
          <div className="experience-copy">
            <Eyebrow>The Atmosphere</Eyebrow>
            <h2>
              SHOW UP.<br />
              <em>PUT IN THE REPS.</em>
            </h2>
            <p>
              Under the black ceilings and energetic yellow chevrons, you join a community focused on consistency, discipline, and measurable gains.
            </p>
            <div className="button-row">
              <Button href={whatsapp} whatsappBtn>
                Message On WhatsApp
              </Button>
              <Button onClick={() => go('contact')} secondary>
                Book 1-Day Trial
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Real Photo Gallery Teaser */}
      <GalleryPreview go={go} />

      {/* Memberships Teaser */}
      <section className="section section-alt">
        <div className="shell">
          <SectionTitle
            eyebrow="Official BM Gym Packages"
            title="TRANSPARENT, FLEXIBLE MEMBERSHIPS."
            center
            text="Official membership rates for Scheme 78, Vijay Nagar. All packages include 24hr access, Bullrock equipment, and steam bath."
          />
          <div className="pricing-grid">
            {membershipPlans.map((plan) => (
              <PriceCard
                key={plan.id}
                title={plan.title}
                months={plan.months}
                price={plan.price}
                period={plan.period}
                featured={plan.featured}
                badge={plan.badge}
                features={plan.features}
              />
            ))}
          </div>
          <div className="center-button" style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '36px' }}>
            <Button href={whatsapp} whatsappBtn>
              Confirm Membership On WhatsApp
            </Button>
            <Button onClick={() => go('memberships')} secondary>
              View PT & Day Passes
            </Button>
          </div>
        </div>
      </section>

      {/* Google Reviews */}
      <section className="section shell">
        <div className="reviews">
          <div>
            <SectionTitle
              eyebrow="Member Feedback"
              title="TRUSTED BY INDORE LIFTERS."
              text="See what our active members love about training at Body Mechanic Gym in Vijay Nagar."
            />
            <Button href={directions} secondary>
              View All 53+ Google Reviews
            </Button>
          </div>
          <div className="rating">
            <strong>3.9</strong>
            <div>
              <span>★★★★<i>★</i></span>
              <p>53+ verified Google Reviews</p>
              <p style={{ color: 'var(--yellow)', fontSize: '11px', fontWeight: 700, marginTop: '2px' }}>
                Scheme 78, Vijay Nagar, Indore
              </p>
            </div>
          </div>
          <div className="review-box">
            <span>Verified Member · Vijay Nagar</span>
            <p>
              &quot;Best gym in Scheme 78! The 24/7 timing is a lifesaver for working professionals. The Bullrock racks and dumbbell collection are top quality, and the vibe is genuinely encouraging.&quot;
            </p>
            <div className="review-author">
              <b>Rahul S.</b>
              <small>Regular Member</small>
            </div>
          </div>
        </div>
      </section>

      <CTA go={go} />
    </>
  );
}

function GalleryPreview({ go }: { go: (page: Page) => void }) {
  const preview = [
    { src: gymImages.heroBeast, title: 'Beast Mode Main Floor' },
    { src: gymImages.cardioNeon, title: 'Cardio Suite' },
    { src: gymImages.powerRack, title: 'Bullrock Squat Rack' },
    { src: gymImages.cableCross, title: 'Cable Crossover' },
    { src: gymImages.spinStudio, title: 'Spin Studio' },
  ];

  return (
    <section className="section shell">
      <SectionTitle
        eyebrow="Real Photography"
        title="STEP INSIDE BODY MECHANIC."
        text="A real look at our gym interior, lifting floor, and commercial setups in Vijay Nagar, Indore."
      />
      <div className="gallery-preview">
        {preview.map((img, i) => (
          <div key={img.src} className={`gallery-${i + 1}`}>
            <img src={img.src} alt={img.title} loading="lazy" />
            <span>{img.title}</span>
          </div>
        ))}
      </div>
      <div className="center-button">
        <Button onClick={() => go('gallery')}>View All 21 Real Photos</Button>
      </div>
    </section>
  );
}

function PriceCard({
  title,
  months,
  price,
  period,
  features,
  featured = false,
  badge,
}: {
  title: string;
  months: string;
  price: string;
  period?: string;
  features: string[];
  featured?: boolean;
  badge?: string;
}) {
  const planWhatsapp = getWhatsAppUrl(`Hello BM Gym, I would like to join the ${title} (${months} - ${price}) plan.`);
  return (
    <article className={`price-card ${featured ? 'featured' : ''}`}>
      {(badge || featured) && <span className="popular-badge">{badge || 'Most Popular'}</span>}
      <div className="price-top">
        <span>{months}</span>
        <h3>{title}</h3>
      </div>
      <div className="price">
        {price}
        {period && <small>{period}</small>}
      </div>
      <ul>
        {features.map((f) => (
          <li key={f}>
            <Icon name="check" size={18} />
            {f}
          </li>
        ))}
      </ul>
      <Button href={planWhatsapp} whatsappBtn>
        Join On WhatsApp
      </Button>
      <p className="terms">Official BM Gym Vijay Nagar rate · Quick enrollment</p>
    </article>
  );
}

function About({ go }: { go: (page: Page) => void }) {
  return (
    <>
      <PageHero
        eyebrow="About BM Gym Indore"
        title="BUILT FOR DISCIPLINE. DRIVEN BY RESULTS."
        text="Discover Vijay Nagar's premier 24/7 fitness facility built on honest training, high-grade equipment, and uncompromised motivation."
        image={gymImages.fullFloor}
      />
      <section className="section shell split">
        <div>
          <SectionTitle
            eyebrow="Our Facility"
            title="SPACIOUS. MODERN. FULLY EQUIPPED."
          />
          <p className="body-copy">
            Situated across the 2nd and 3rd floors near Lifecare Hospital and Firangi Cafe in Scheme 78, Body Mechanic Gym offers an expansive, air-conditioned environment designed for real progress.
          </p>
          <p className="body-copy">
            Whether your target is heavy powerlifting with calibrated plates and Bullrock power rigs, sculpting through biomechanical Turbuster isolation machines, or shredding calories on our Avon cardio line, everything is here under one roof.
          </p>
          <div className="button-row" style={{ marginTop: '24px' }}>
            <Button href={whatsapp} whatsappBtn>
              Chat With A Coach
            </Button>
            <Button onClick={() => go('facilities')} secondary>
              Inspect Facilities
            </Button>
          </div>
        </div>
        <div className="image-frame tall">
          <img src={gymImages.powerRack} alt="Bullrock Squat Rack & Deadlift Platform" />
          <span className="image-tag-badge">Bullrock Lifting Platform</span>
        </div>
      </section>

      {/* Principles */}
      <section className="section section-alt">
        <div className="shell">
          <SectionTitle
            eyebrow="Core Philosophy"
            title="THREE PILLARS OF BODY MECHANIC."
            center
          />
          <div className="principles">
            <article>
              <span>01</span>
              <h3>Uncompromised Standards</h3>
              <p>Top-grade Bullrock power bars, heavy dumbbell racks, and commercial machines that withstand your hardest workouts.</p>
            </article>
            <article>
              <span>02</span>
              <h3>24/7 True Convenience</h3>
              <p>Train before the sun rises or late into the night. Your membership adapts to your lifestyle, never the reverse.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Supportive Culture</h3>
              <p>A welcoming, disciplined environment where both beginners and advanced athletes train side-by-side with mutual respect.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section shell">
        <SectionTitle eyebrow="Complete Zone Directory" title="EVERYTHING YOU NEED TO PROGRESS." />
        <div className="pill-list">
          {facilitiesList.map((f) => (
            <span key={f.title}>{f.title}</span>
          ))}
        </div>
      </section>
      <CTA go={go} />
    </>
  );
}

function Facilities({ go }: { go: (page: Page) => void }) {
  return (
    <>
      <PageHero
        eyebrow="Facilities & Setup"
        title="ALL 12 TRAINING SETUP ZONES."
        text="Inspect our real equipment: Bullrock powerlifting rigs, Olympic bench stations, Avon commercial cardio, and isolated resistance gear."
        image={gymImages.heroBeast}
      />
      <section className="section shell">
        <SectionTitle
          eyebrow="Complete Walkthrough"
          title="PURPOSE-BUILT FOR REAL GAINS."
          text="Click any training zone to enquire or book a free trial session."
        />
        <div className="facility-grid all">
          {facilitiesList.map((item, index) => (
            <FacilityCard key={item.title} item={item} index={index} onClick={() => go('contact')} />
          ))}
        </div>
      </section>
      <CTA go={go} />
    </>
  );
}

function Trainers({ go }: { go: (page: Page) => void }) {
  const trainerPrograms = [
    {
      title: 'Strength & Muscle Hypertrophy',
      category: '1-ON-1 COACHING',
      image: gymImages.olympicBench,
      desc: 'Master the compound lifts — bench press, squat, and deadlift — with strict form, progressive overload, and injury prevention.',
    },
    {
      title: 'Fat Loss & Body Transformation',
      category: 'NUTRITION & HIIT',
      image: gymImages.cardioNeon,
      desc: 'High-intensity interval cardio, metabolic conditioning, and structured deficit nutrition plans that yield sustainable fat loss.',
    },
    {
      title: 'Functional Fitness & Posture Correction',
      category: 'MOBILITY & REHAB',
      image: gymImages.cableCross,
      desc: 'Dual-cable functional movements, core stabilization, and mobility protocols to alleviate desk fatigue and enhance joint health.',
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Personal Coaching"
        title="CERTIFIED PERSONAL TRAINING."
        text="Accelerate your progress with 1-on-1 guidance, customized nutrition blueprints, and accountable coaching from certified BM coaches."
        image={gymImages.dumbbellZone}
      />
      <section className="section shell">
        <SectionTitle
          eyebrow="Specialized Programs"
          title="TAILORED AROUND YOUR SPECIFIC GOAL."
          text="Our personal trainers evaluate your baseline mobility, strength, and schedule to build an actionable blueprint."
        />
        <div className="trainer-grid">
          {trainerPrograms.map((p) => (
            <article key={p.title} className="trainer-card">
              <img src={p.image} alt={p.title} />
              <div className="trainer-info">
                <span>{p.category}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <a
                  href={getWhatsAppUrl(`Hello BM Gym, I would like to enquire about ${p.title} coaching.`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Enquire On WhatsApp <Icon name="arrow" size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="shell split compact">
          <SectionTitle
            eyebrow="Free Consultation"
            title="TALK TO A BM GYM TRAINER TODAY."
            text="Have questions about proper form, workout splits, or diet? Connect with our coaching staff directly on WhatsApp."
          />
          <div>
            <Button href={whatsapp} whatsappBtn>
              Book Free Assessment
            </Button>
          </div>
        </div>
      </section>
      <CTA go={go} />
    </>
  );
}

const faqs = [
  ['What are the gym timings at BM Gym?', 'BM Gym operates 24 Hours Monday through Saturday, and Sunday from 9:00 AM to 12:00 PM in Scheme 78, Vijay Nagar, Indore.'],
  ['Where exactly is BM Gym located?', 'We are situated on the 2nd & 3rd Floors, near Firangi Cafe and Lifecare Hospital, Scheme Number 78, Part II, Vijay Nagar, Indore (PIN: 452010).'],
  ['What are the membership rates at BM Gym?', 'Our official membership plans are: 1 Month (₹2,500), 3 Months (₹4,500 - Most Popular), 6 Months (₹6,500 - Best Value), and 1 Year (₹8,500 - Maximum Savings). We also offer 1-Day (₹150) and 1-Week (₹700) passes.'],
  ['Do you offer Personal Training (PT)?', 'Yes! We offer 1-on-1 Personal Training with certified coaches: 1 Month PT is ₹6,000 and 3 Months Transformation PT is ₹15,000 (Save ₹3,000), including customized diet charting and technique instruction.'],
  ['What brands of equipment are installed at BM Gym?', 'Our training floor features heavy-duty Bullrock power rigs & Olympic barbells, Avon commercial motorized treadmills and ellipticals, and Turbuster pin-loaded resistance stations.'],
  ['What facilities and amenities are included?', 'Members get full access to Cardio, Strength Training, General Fitness Training, Steam Bath & Hot Showers, Temporary Lockers, Nutrition Counselling, and Fitness Counselling.'],
  ['How can I register for a membership?', 'You can send us a message on WhatsApp (+91 91655 55523), call us directly at +91 91655 55523, or visit the gym in Scheme 78 for an in-person tour.'],
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq">
      {faqs.map((f, i) => (
        <article key={f[0]} className={open === i ? 'open' : ''}>
          <button onClick={() => setOpen(open === i ? null : i)}>
            <span>
              <b>0{i + 1}</b>
              {f[0]}
            </span>
            <Icon name="chevron" />
          </button>
          {open === i && <p>{f[1]}</p>}
        </article>
      ))}
    </div>
  );
}

function Memberships({ go }: { go: (page: Page) => void }) {
  const [flyerModal, setFlyerModal] = useState<string | null>(null);

  return (
    <>
      <PageHero
        eyebrow="Official BM Gym Rates"
        title="INVEST IN YOUR FITNESS."
        text="Official membership rates, 1-on-1 personal training packages, and flexible short-term passes in Scheme 78, Vijay Nagar, Indore."
        image={gymImages.heroBeast}
      />
      
      {/* Main Membership Packages */}
      <section className="section shell">
        <SectionTitle
          eyebrow="Membership Plans"
          title="CHOOSE YOUR COMMITMENT."
          text="Mon–Sat 24hr access, elite Bullrock equipment, steam bath & shower amenities included in every package."
        />
        <div className="pricing-grid">
          {membershipPlans.map((plan) => (
            <PriceCard
              key={plan.id}
              title={plan.title}
              months={plan.months}
              price={plan.price}
              period={plan.period}
              featured={plan.featured}
              badge={plan.badge}
              features={plan.features}
            />
          ))}
        </div>
      </section>

      {/* Personal Training (PT) Packages */}
      <section className="section section-alt">
        <div className="shell">
          <SectionTitle
            eyebrow="1-on-1 Coaching"
            title="PERSONAL TRAINING (PT) PLANS."
            text="Work directly with certified body transformation coaches for accelerated muscle building, form perfection, and fat loss."
          />
          <div className="pt-grid">
            {personalTrainingPlans.map((pt) => (
              <PriceCard
                key={pt.title}
                title={pt.title}
                months={pt.duration}
                price={pt.price}
                period={pt.period}
                featured={pt.featured}
                badge={pt.badge}
                features={pt.features}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Extra Time Plans (1 Day / 1 Week) */}
      <section className="section shell">
        <SectionTitle
          eyebrow="Flexible Passes"
          title="EXTRA TIME & TRIAL PLANS."
          text="Visiting Indore or want to test the equipment before committing? Drop in with our day and weekly passes."
        />
        <div className="extra-grid">
          {extraTimePlans.map((pass) => (
            <div key={pass.title} className="extra-card">
              <div className="extra-card-info">
                <span>Pass</span>
                <h3>{pass.title}</h3>
                <p>{pass.desc}</p>
              </div>
              <div className="extra-card-action">
                <div className="extra-card-price">
                  {pass.price}
                  <small>{pass.period}</small>
                </div>
                <Button
                  href={getWhatsAppUrl(`Hello BM Gym, I would like to purchase the ${pass.title} (${pass.price}).`)}
                  whatsappBtn
                >
                  Get Pass
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Official Rate Card & Facilities Flyers */}
        <div style={{ marginTop: '60px' }}>
          <SectionTitle
            eyebrow="Official Notice Board"
            title="AUTHENTIC GYM RATE CARD & FLYER."
            text="Tap any poster to view the official Body Mechanic Gym rate card and facilities flyer."
          />
          <div className="flyer-showcase">
            <div className="flyer-card" onClick={() => setFlyerModal(gymFlyers.membershipRates)} style={{ cursor: 'pointer' }}>
              <img src={gymFlyers.membershipRates} alt="BM Gym Official Membership Plans & PT Rates" loading="lazy" />
              <div className="flyer-card-caption">
                <h4>Official Rate Card & Timings</h4>
                <span>Tap to enlarge</span>
              </div>
            </div>
            <div className="flyer-card" onClick={() => setFlyerModal(gymFlyers.facilities)} style={{ cursor: 'pointer' }}>
              <img src={gymFlyers.facilities} alt="BM Gym Official Facilities & Timings Flyer" loading="lazy" />
              <div className="flyer-card-caption">
                <h4>Official Facilities & Amenities</h4>
                <span>Tap to enlarge</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {flyerModal && (
        <div className="lightbox" onClick={() => setFlyerModal(null)}>
          <button className="lightbox-close" onClick={() => setFlyerModal(null)} aria-label="Close modal">
            <Icon name="close" size={24} />
          </button>
          <figure onClick={(e) => e.stopPropagation()} style={{ maxWidth: '480px', maxHeight: '90vh' }}>
            <img src={flyerModal} alt="BM Gym Official Flyer" style={{ width: '100%', height: 'auto', maxHeight: '82vh', objectFit: 'contain' }} />
          </figure>
        </div>
      )}

      {/* FAQs */}
      <section className="section section-alt">
        <div className="shell split faq-layout">
          <SectionTitle
            eyebrow="Frequently Asked Questions"
            title="EVERYTHING YOU NEED TO KNOW."
            text="Quick answers regarding timings, facilities, equipment, and admissions."
          />
          <FAQ />
        </div>
      </section>

      {/* Hours Banner */}
      <section className="section shell">
        <div className="hours-banner">
          <div>
            <Icon name="clock" size={36} />
            <span>Official Opening Hours</span>
            <strong>MON–SAT: 24 HOURS · SUNDAY: 9:00 AM – 12:00 PM</strong>
          </div>
          <Button href={whatsapp} whatsappBtn>
            WhatsApp For Enquiries
          </Button>
        </div>
      </section>
    </>
  );
}

function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const [filter, setFilter] = useState<'all' | 'weights' | 'cardio' | 'machines' | 'floor'>('all');

  const filteredItems = filter === 'all' ? allGalleryItems : allGalleryItems.filter((item) => item.category === filter);

  const move = (step: number) => {
    setSelected((curr) => {
      if (curr === null) return null;
      return (curr + step + filteredItems.length) % filteredItems.length;
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selected === null) return;
      if (e.key === 'ArrowRight') move(1);
      if (e.key === 'ArrowLeft') move(-1);
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selected, filteredItems.length]);

  return (
    <>
      <PageHero
        eyebrow="Authentic Gallery"
        title="REAL PHOTOS OF BM GYM."
        text="Take a complete photographic tour through our 21 real images showing our Bullrock power platforms, Olympic benches, Avon cardio bay, and vibrant black-and-gold atmosphere."
        image={gymImages.heroBeast}
      />
      <section className="section shell">
        <SectionTitle
          eyebrow="Inside Body Mechanic"
          title="21 REAL GYM PHOTOGRAPHS."
          text="Click any photo to open in high-resolution full screen."
        />

        {/* Filter Tabs */}
        <div className="gallery-filter-tabs">
          {[
            { id: 'all', label: `All Photos (${allGalleryItems.length})` },
            { id: 'weights', label: 'Heavy Iron & Racks' },
            { id: 'cardio', label: 'Cardio & Spin' },
            { id: 'machines', label: 'Cables & Machines' },
            { id: 'floor', label: 'Gym Atmosphere' },
          ].map((tab) => (
            <button
              key={tab.id}
              className={`gallery-filter-btn ${filter === tab.id ? 'active' : ''}`}
              onClick={() => {
                setFilter(tab.id as typeof filter);
                setSelected(null);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="gallery-grid">
          {filteredItems.map((g, i) => (
            <button
              key={g.id}
              className="gallery-card-btn"
              style={{
                gridColumn: i % 5 === 0 ? 'span 7' : i % 5 === 1 ? 'span 5' : 'span 4',
                gridRow: i % 5 === 0 ? 'span 2' : 'span 1',
              }}
              onClick={() => setSelected(i)}
            >
              <img src={g.src} alt={g.title} loading="lazy" />
              <span>
                <b>{g.title}</b>
                <small>{g.category.toUpperCase()}</small>
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selected !== null && filteredItems[selected] && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gym Image Lightbox" onClick={() => setSelected(null)}>
          <button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close Lightbox">
            <Icon name="close" size={28} />
          </button>
          <button
            className="lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              move(-1);
            }}
            aria-label="Previous Image"
          >
            ←
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={filteredItems[selected].src} alt={filteredItems[selected].title} />
            <figcaption>
              <b>{filteredItems[selected].title}</b>
              <span>
                {selected + 1} / {filteredItems.length} · {filteredItems[selected].desc}
              </span>
            </figcaption>
          </figure>
          <button
            className="lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              move(1);
            }}
            aria-label="Next Image"
          >
            →
          </button>
        </div>
      )}
    </>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get('name');
    const phoneNum = data.get('phone');
    const interest = data.get('interest');
    const message = data.get('message');

    if (!name || !phoneNum || !interest || !message) {
      setStatus('error');
    } else {
      setStatus('success');
      // Also open WhatsApp prefilled
      const waText = `Hi BM Gym, My name is ${name}. I am interested in: ${interest}. Note: ${message} (Phone: ${phoneNum})`;
      window.open(getWhatsAppUrl(waText), '_blank');
      e.currentTarget.reset();
    }
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="form-grid">
        <label>
          Full Name *
          <input name="name" placeholder="Enter your full name" required />
        </label>
        <label>
          Phone Number (WhatsApp) *
          <input name="phone" type="tel" placeholder="+91 98765 43210" required />
        </label>
        <label>
          Email Address <small>Optional</small>
          <input name="email" type="email" placeholder="name@email.com" />
        </label>
        <label>
          Interested In *
          <select name="interest" defaultValue="" required>
            <option value="" disabled>
              Select your goal
            </option>
            <option>General Gym Membership (24/7 Access)</option>
            <option>Personal Coaching & Transformation</option>
            <option>Free 1-Day Trial Walkthrough</option>
            <option>Student Discount Enquiry</option>
          </select>
        </label>
        <label className="full">
          Message or Fitness Goal *
          <textarea name="message" rows={4} placeholder="Tell us your current fitness level and target goals..." required />
        </label>
      </div>
      {status === 'error' && (
        <div className="form-status error">Please fill out your name, WhatsApp number, interest, and message.</div>
      )}
      {status === 'success' && (
        <div className="form-status success">
          Thank you! Opening WhatsApp to connect you directly with the BM Gym team...
        </div>
      )}
      <Button type="submit">Submit Enquiry & Connect</Button>
    </form>
  );
}

function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact & Location"
        title="CONNECT WITH BM GYM."
        text="Visit our facility in Scheme 78, Vijay Nagar, Indore or connect on WhatsApp for rapid membership confirmation."
        image={gymImages.cardioNeon}
      />
      <section className="section shell contact-grid">
        <div>
          <SectionTitle
            eyebrow="Quick Enquiry"
            title="SEND US A MESSAGE."
            text="Share your fitness goals and we will get back to you immediately."
          />
          <ContactForm />
        </div>
        <aside>
          <h3>Body Mechanic Gym</h3>
          <a href={directions} target="_blank" rel="noreferrer">
            <Icon name="pin" />
            <span>
              <small>Location</small>
              2nd & 3rd Floor, Near Firangi Cafe & Lifecare Hospital, Scheme Number 78, Part II, Scheme 78, Vijay Nagar, Indore, Madhya Pradesh 452010
            </span>
          </a>
          <a href={`tel:${phoneTel}`}>
            <Icon name="phone" />
            <span>
              <small>Call Direct (Primary)</small>
              {phoneDisplay}
            </span>
          </a>
          <a href={`tel:${secondaryPhoneTel}`}>
            <Icon name="phone" />
            <span>
              <small>Alternative Contact</small>
              {secondaryPhone}
            </span>
          </a>
          <div>
            <Icon name="clock" />
            <span>
              <small>Opening Hours</small>
              {gymHoursText}
            </span>
          </div>
          <a href={instagramUrl} target="_blank" rel="noreferrer">
            <Icon name="instagram" />
            <span>
              <small>Official Instagram</small>
              {instagramHandle}
            </span>
          </a>
          <Button href={whatsapp} whatsappBtn>
            Direct WhatsApp Chat
          </Button>
        </aside>
      </section>

      <section className="section section-alt">
        <div className="shell location-grid">
          <div className="map-card">
            <Icon name="pin" size={48} />
            <h3>BM GYM · VIJAY NAGAR</h3>
            <p>2nd & 3rd Floor, Scheme 78 (Near Firangi Cafe & Lifecare Hospital), Indore 452010</p>
            <Button href={directions} secondary>
              Open in Google Maps
            </Button>
          </div>
          <div>
            <SectionTitle
              eyebrow="Easy To Find"
              title="VISIT US IN PERSON TODAY."
              text="Conveniently situated right in the heart of Vijay Nagar Scheme 78 with easy parking and elevator access to the 2nd & 3rd floors."
            />
            <div className="button-row">
              <Button href={`tel:${phoneTel}`} secondary>
                Call Front Desk
              </Button>
              <Button href={whatsapp} whatsappBtn>
                WhatsApp Directions
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function App() {
  const initial = (location.hash.replace('#/', '') || 'home') as Page;
  const [page, setPage] = useState<Page>(navItems.some((i) => i.page === initial) ? initial : 'home');

  const go = (next: Page) => {
    setPage(next);
    history.pushState({}, '', `#/${next}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handler = () => {
      const next = location.hash.replace('#/', '') as Page;
      if (navItems.some((i) => i.page === next)) {
        setPage(next);
        window.scrollTo(0, 0);
      }
    };
    addEventListener('popstate', handler);
    return () => removeEventListener('popstate', handler);
  }, []);

  const pages: Record<Page, React.ReactNode> = {
    home: <Home go={go} />,
    about: <About go={go} />,
    facilities: <Facilities go={go} />,
    trainers: <Trainers go={go} />,
    memberships: <Memberships go={go} />,
    gallery: <Gallery />,
    contact: <Contact />,
  };

  return (
    <div className="app">
      <Header page={page} go={go} />
      <main>{pages[page]}</main>
      <Footer go={go} />
      {/* Floating Action Buttons for WhatsApp & Call */}
      <aside className="floating-actions" aria-label="Quick contact shortcuts">
        <a
          href={`tel:${phoneTel}`}
          className="floating-btn floating-phone"
          aria-label={`Call BM Gym at ${phoneDisplay}`}
          title={`Call BM Gym: ${phoneDisplay}`}
        >
          <Icon name="phone" size={20} />
          <span className="floating-text">Call</span>
        </a>
        <a
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
          className="floating-btn floating-wa"
          aria-label="Chat with BM Gym on WhatsApp"
          title="Chat with BM Gym on WhatsApp"
        >
          <Icon name="whatsapp" size={22} />
          <span className="floating-text">WhatsApp</span>
        </a>
      </aside>
    </div>
  );
}
