import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  GraduationCap,
  Building2,
  HeartHandshake,
  Store,
  Handshake,
  Sparkles,
  CheckCircle2,
  QrCode,
  ShieldCheck,
  MailCheck,
  ClipboardList,
  Check,
  Lock,
} from 'lucide-react';
import { useEventora } from '../context/EventoraContext';
import EventCard from '../components/EventCard';
import EarthScene from '../components/EarthScene';

const SECTION_ORDER = [
  'home',
  'explore',
  'students',
  'colleges',
  'family',
  'vendors',
  'connect',
  'pricing',
];

export default function HomePage() {
  const {
    events,
    vendors,
    colleges,
    sponsorships,
    navigate,
    openAuthModal,
    setActiveHomeSection,
    authUser,
  } = useEventora();

  const [showWelcome, setShowWelcome] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setShowWelcome(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Scroll-spy: as user scrolls down Home, the top navbar highlights
  // Home → Explore Events → Students → Colleges → Families → Vendors → Connect → Pricing!
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      // Near the very bottom, activate Pricing cleanly
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 80) {
        setActiveHomeSection('pricing');
        return;
      }
      const triggerLine = scrollY + 180;
      let current = 'home';
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(`section-${id}`);
        if (el && el.offsetTop <= triggerLine) {
          current = id;
        }
      }
      setActiveHomeSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setActiveHomeSection]);

  const featuredEvents = events.slice(0, 3);
  const topVendors = vendors.slice(0, 3);

  return (
    <div>
      {showWelcome && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'linear-gradient(135deg, #0f1d33 0%, #172b4d 55%, #11352b 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#f8f6f2',
            animation: 'fadeIn 0.4s ease',
          }}
        >
          <div
            style={{ marginTop: 10, animation: 'float 3.2s ease-in-out infinite' }}
          >
            <EarthScene />
          </div>
          <div style={{ fontSize: '4rem', fontWeight: 700, fontFamily: 'var(--font-display)', letterSpacing: '0.08em', transform: 'perspective(600px) rotateX(10deg)', textShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
            Welcome to Eventora
          </div>
          <div style={{ marginTop: 16, fontSize: '1.1rem', color: '#c9a863', letterSpacing: '0.2em', textTransform: 'uppercase', animation: 'pulse 1.5s infinite' }}>
            Every Moment, Beautifully Planned
          </div>
        </div>
      )}
      {/* 1. HOME HERO (AI 3D Editorial World + Rich Jewel Palette) */}
      <section id="section-home" className="hero hero-vibrant">
        <div className="container hero-grid">
          <div className="hero-enter">
            <span className="eyebrow" style={{ color: 'var(--emerald)' }}>
              <Sparkles size={12} /> India’s Premier Event Management Hub
            </span>
            <h1 className="hero-title">
              Every Moment, <em style={{ color: 'var(--marigold)' }}>Beautifully</em> Planned.
            </h1>
            <p className="hero-subtitle">
              Discover college fests, manage campus events &amp; sponsors, plan family celebrations
              with <strong>10 invitation templates</strong>, book verified vendors, and protect
              every user’s privacy.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary btn-lg" onClick={() => navigate('explore')}>
                Explore Events <ArrowRight size={16} />
              </button>
              <button
                className="btn btn-lg"
                style={{ background: 'linear-gradient(135deg, var(--emerald), #1f7a5c)', color: '#fff' }}
                onClick={() => (authUser ? navigate('dashboard') : openAuthModal('signup'))}
              >
                {authUser ? 'Open My Dashboard' : 'Create Free Account'}
              </button>
              {!authUser && (
                <button className="btn btn-secondary btn-lg" onClick={() => openAuthModal('owner')}>
                  <Lock size={14} /> Owner Login
                </button>
              )}
            </div>
            <div className="hero-metrics">
              <div className="hero-metric">
                <strong style={{ color: 'var(--emerald)' }}>{events.length}+</strong>
                <span>Live Events</span>
              </div>
              <div className="hero-metric">
                <strong style={{ color: 'var(--sapphire)' }}>{vendors.length}+</strong>
                <span>Vendors</span>
              </div>
              <div className="hero-metric">
                <strong style={{ color: 'var(--plum)' }}>10</strong>
                <span>Invite Templates</span>
              </div>
            </div>
          </div>

          <div
            className="hero-image-frame hero-enter delay-1"
            style={{
              background: 'linear-gradient(145deg, #fbf7ef, #eef3f1)',
              borderColor: 'var(--gold-border)',
              boxShadow: '0 22px 54px rgba(22, 92, 69, 0.14)',
            }}
          >
            <img
              src="/images/hero-3d-events.jpg"
              alt="3D isometric miniature illustration of Eventora's all-in-one event ecosystem"
            />
          </div>
        </div>
      </section>

      {/* 2. EXPLORE EVENTS */}
      <section id="section-explore" className="section">
        <div className="container">
          <div className="flex-between flex-wrap mb-4">
            <div>
              <span className="eyebrow">01 • Explore Events</span>
              <h2>Featured Events Across India</h2>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('explore')}>
              View All {events.length} Events <ArrowRight size={14} />
            </button>
          </div>
          <div className="grid-3">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. STUDENTS (Emerald Wash) */}
      <section
        id="section-students"
        className="section"
        style={{ background: 'linear-gradient(120deg, var(--emerald-soft) 0%, #f5faf8 100%)', borderTop: '1px solid #cce6db', borderBottom: '1px solid #cce6db' }}
      >
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 36 }}>
            <div>
              <span className="eyebrow" style={{ color: 'var(--emerald)' }}>
                <GraduationCap size={13} /> 02 • For Students
              </span>
              <h2>Fests, Hackathons &amp; QR Passes — Always Free</h2>
              <p className="text-sm mt-2">
                Bookmark competitions, follow verified colleges, register in seconds without
                scrolling, and store every certificate in your private student dashboard.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <button
                  className="btn btn-sm"
                  style={{ background: 'var(--emerald)', color: '#fff' }}
                  onClick={() => navigate('students')}
                >
                  Open Student Hub <ArrowRight size={14} />
                </button>
              </div>
            </div>
            <div className="grid-2" style={{ gap: 12 }}>
              <div className="card" style={{ borderTop: '3px solid var(--emerald)' }}>
                <QrCode size={18} color="#165c45" />
                <div className="font-semibold text-sm mt-2">Instant QR Pass</div>
                <p className="text-xs mt-1">Displays Name, Member ID, Email &amp; Ticket Code cleanly.</p>
              </div>
              <div className="card" style={{ borderTop: '3px solid var(--sapphire)' }}>
                <ShieldCheck size={18} color="#1d3557" />
                <div className="font-semibold text-sm mt-2">Total Privacy</div>
                <p className="text-xs mt-1">Other users see only your Registration # — never personal details.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COLLEGES */}
      <section id="section-colleges" className="section">
        <div className="container">
          <div className="flex-between flex-wrap mb-4">
            <div>
              <span className="eyebrow">
                <Building2 size={13} /> 03 • For Colleges &amp; Organisers
              </span>
              <h2>Publish Verified Fests &amp; Manage Attendance</h2>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('colleges')}>
              Open Colleges Portal <ArrowRight size={14} />
            </button>
          </div>
          <div className="grid-4">
            {colleges.map((col) => (
              <div key={col.id} className="card card-hover">
                <div className="flex-between mb-2">
                  <span className="badge badge-gold">{col.city}</span>
                  {col.verified && <CheckCircle2 size={15} color="#1d6042" />}
                </div>
                <h3 style={{ fontSize: '1.15rem' }}>{col.shortName}</h3>
                <p className="text-xs text-muted mt-1">{col.eventsHosted} events hosted</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAMILIES (Warm Marigold & Rose Wash) */}
      <section
        id="section-family"
        className="section"
        style={{ background: 'linear-gradient(120deg, var(--marigold-soft) 0%, var(--plum-soft) 100%)', borderTop: '1px solid #f0dec1', borderBottom: '1px solid #f0dec1' }}
      >
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 36 }}>
            <div className="grid-2" style={{ gap: 12 }}>
              <div className="card" style={{ borderTop: '3px solid var(--marigold)' }}>
                <MailCheck size={18} color="#c97b1e" />
                <div className="font-semibold text-sm mt-2">10 Invite Templates</div>
                <p className="text-xs mt-1">Upload photos, pick custom occasions &amp; share on WhatsApp.</p>
              </div>
              <div className="card" style={{ borderTop: '3px solid var(--plum)' }}>
                <ClipboardList size={18} color="#6b2737" />
                <div className="font-semibold text-sm mt-2">RSVP &amp; Budget</div>
                <p className="text-xs mt-1">Track guests, checklists, planned &amp; spent costs.</p>
              </div>
            </div>
            <div>
              <span className="eyebrow" style={{ color: 'var(--plum)' }}>
                <HeartHandshake size={13} /> 04 • For Families
              </span>
              <h2>Plan Weddings, Birthdays &amp; Celebrations Effortlessly</h2>
              <p className="text-sm mt-2">
                Create colourful digital invitations with your own photos, type any custom occasion,
                manage RSVPs, and stay on budget in one joyful workspace.
              </p>
              <button
                className="btn btn-sm mt-4"
                style={{ background: 'linear-gradient(135deg, var(--marigold), var(--plum))', color: '#fff' }}
                onClick={() => navigate('family')}
              >
                Launch Family Planner <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. VENDORS */}
      <section id="section-vendors" className="section">
        <div className="container">
          <div className="flex-between flex-wrap mb-4">
            <div>
              <span className="eyebrow">
                <Store size={13} /> 05 • Vendor Hub
              </span>
              <h2>Trusted Event Service Providers</h2>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('vendors')}>
              Browse All {vendors.length} Vendors <ArrowRight size={14} />
            </button>
          </div>
          <div className="grid-3">
            {topVendors.map((v) => (
              <div key={v.id} className="card card-hover">
                <div className="flex-between mb-2">
                  <span className="badge badge-dark">{v.category}</span>
                  <span className="text-xs font-semibold" style={{ color: 'var(--gold-hover)' }}>
                    ★ {v.rating}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.2rem' }}>{v.name}</h3>
                <p className="text-xs text-muted mt-1">{v.city} • Starts ₹{v.startingPrice.toLocaleString('en-IN')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. EVENTORA CONNECT (Deep Sapphire & Gold Gradient) */}
      <section
        id="section-connect"
        className="section"
        style={{ background: 'linear-gradient(135deg, #0f1d33 0%, #172b4d 55%, #11352b 100%)', color: '#f8f6f2' }}
      >
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 36 }}>
            <div>
              <span className="eyebrow" style={{ color: '#c9a863' }}>
                <Handshake size={13} /> 06 • Eventora Connect
              </span>
              <h2 style={{ color: '#f8f6f2' }}>
                Connect Colleges, Companies &amp; Event Partners
              </h2>
              <p className="text-sm mt-2">
                {sponsorships.length} live sponsorship packages open now. Companies browse, submit
                offers, and organisers review proposals privately in their dashboard.
              </p>
              <button className="btn btn-gold btn-sm mt-4" onClick={() => navigate('connect')}>
                Open Eventora Connect <ArrowRight size={14} />
              </button>
            </div>
            <div className="grid-2" style={{ gap: 12 }}>
              {['Find Sponsors', 'Find Vendors', 'Find Collaborators', 'Brand Opportunities'].map((m) => (
                <div
                  key={m}
                  style={{
                    padding: 16,
                    borderRadius: 12,
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(201,168,99,0.28)',
                    color: '#f8f6f2',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                  }}
                >
                  {m}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. PRICING */}
      <section id="section-pricing" className="section">
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">07 • Freemium Pricing</span>
            <h2>Free for Users. Scalable for Business.</h2>
            <p>Start free and introduce paid business tiers only when users need advanced tools.</p>
          </div>
          <div className="grid-3">
            {[
              { name: 'Students & Families', price: '₹0', sub: 'Core discovery, QR passes & invites', feats: ['Free event registration', '10 invite templates + photo upload', 'Private dashboard'], accent: '#165c45' },
              { name: 'Vendor Growth', price: '₹499/mo', sub: 'Optional featured placement', feats: ['Basic listing stays ₹0', 'Featured marketplace slot', 'Enquiry analytics'], highlight: true, accent: '#9a7834' },
              { name: 'College Pro / Brands', price: '₹999+/mo', sub: 'Advanced management & sponsors', feats: ['Sponsor dashboard', 'Masked registration # tracking', 'Multi-city campaigns'], accent: '#1d3557' },
            ].map((p) => (
              <div key={p.name} className={p.highlight ? 'card-gold' : 'card'} style={{ borderTop: `4px solid ${p.accent}` }}>
                <div className="font-semibold text-sm">{p.name}</div>
                <div className="font-display" style={{ fontSize: '2.1rem', fontWeight: 700, margin: '6px 0', color: p.accent }}>
                  {p.price}
                </div>
                <p className="text-xs text-muted mb-3">{p.sub}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {p.feats.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-xs">
                      <Check size={13} color="#165c45" /> {f}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-6">
            <button className="btn btn-primary" onClick={() => navigate('pricing')}>
              Compare All Plans <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
