import React from 'react';
import { HelpCircle, GraduationCap, Building2, HeartHandshake, Store, Handshake, QrCode, ShieldCheck, Mail, Phone } from 'lucide-react';
import { useEventora } from '../context/EventoraContext';

export default function HelpPage() {
  const { navigate } = useEventora();

  const guides = [
    {
      icon: <GraduationCap size={24} color="#165c45" />,
      title: 'For Students',
      color: '#165c45',
      items: [
        'Browse all college fests, hackathons, workshops & cultural events across India.',
        'Save your favourite events with the heart icon and find them in "Saved".',
        'Register for any event in seconds — get an instant QR Check-in Pass with your Name, Member ID & Email.',
        'Follow verified colleges to get notified about their upcoming events.',
        'Track all your organiser-issued certificates in one private dashboard.',
        'Your personal details stay private — other users only see your Registration Number.',
      ],
    },
    {
      icon: <Building2 size={24} color="#1d3557" />,
      title: 'For Colleges & Organisers',
      color: '#1d3557',
      items: [
        'Publish new events with date, time, venue, capacity & ticket pricing.',
        'Collect free registrations and check in students via QR codes at the gate.',
        'Verified institutional profiles build trust with students and sponsors.',
        'Post sponsorship packages on Eventora Connect to attract brand partners.',
        'Track registrations (masked — only Registration Numbers visible to others).',
        'Manage all your events and sponsorships from the Owner Console.',
      ],
    },
    {
      icon: <HeartHandshake size={24} color="#c97b1e" />,
      title: 'For Families',
      color: '#c97b1e',
      items: [
        'Create beautiful digital invitations with 10 templates and your own photos.',
        'Type any custom occasion — weddings, birthdays, reunions, festivals.',
        'Share invitations instantly on WhatsApp with one click.',
        'Track RSVPs, manage guest lists, checklists & budgets in one workspace.',
        'Everything saves in your browser — no signup required to start planning.',
      ],
    },
    {
      icon: <Store size={24} color="#9a7834" />,
      title: 'For Vendors',
      color: '#9a7834',
      items: [
        'List your business for free across 10 service categories.',
        'Get discovered by event organisers and families planning celebrations.',
        'Receive customer enquiries directly — no middleman fees.',
        'Upgrade to featured placement (₹499/mo) for top visibility.',
        'Build your reputation with ratings and reviews.',
      ],
    },
    {
      icon: <Handshake size={24} color="#6b2737" />,
      title: 'For Companies & Sponsors',
      color: '#6b2737',
      items: [
        'Browse live sponsorship packages posted by colleges and organisers.',
        'Submit sponsorship proposals directly to event organisers.',
        'Discover vendor partners for your corporate events.',
        'Find collaborators for multi-city campaigns.',
        'Track your applications and offers in your private dashboard.',
      ],
    },
  ];

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Help &amp; Support</span>
          <h1>How Eventora Works</h1>
          <p>
            Everything you need to know about using Eventora — for students, colleges, families,
            vendors, and companies. Our platform simplifies every aspect of event planning and
            discovery.
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="grid-2" style={{ gap: 24 }}>
            {guides.map((g) => (
              <div key={g.title} className="card card-hover" style={{ borderLeft: `4px solid ${g.color}` }}>
                <div className="flex items-center gap-2 mb-3">
                  {g.icon}
                  <h3 style={{ color: g.color, fontSize: '1.3rem' }}>{g.title}</h3>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {g.items.map((item, i) => (
                    <li key={i} className="text-sm" style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                      <span style={{ color: g.color, fontWeight: 700, marginTop: 2 }}>•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="card mt-6" style={{ background: 'linear-gradient(135deg, var(--emerald-soft), var(--sapphire-soft))', border: '1px solid var(--emerald)' }}>
            <h3 className="mb-3" style={{ color: 'var(--emerald)' }}>Getting Started</h3>
            <div className="grid-2" style={{ gap: 16 }}>
              <div>
                <h4 className="mb-2">Quick Steps</h4>
                <ol style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <li className="text-sm">Create a free account by clicking "Sign In" → "Sign Up".</li>
                  <li className="text-sm">Choose your role (Student, College, Family, Organiser, Vendor, Company).</li>
                  <li className="text-sm">Browse events, save favourites, and register with one click.</li>
                  <li className="text-sm">Get your QR Check-in Pass instantly after registration.</li>
                  <li className="text-sm">For organisers: publish events, manage attendance, find sponsors.</li>
                </ol>
              </div>
              <div>
                <h4 className="mb-2">Privacy &amp; Security</h4>
                <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <li className="text-sm">All personal details are private — only Registration Numbers are visible.</li>
                  <li className="text-sm">Organisers see full details only in their private Owner Console.</li>
                  <li className="text-sm">Data is stored securely in your browser (localStorage) in demo mode.</li>
                  <li className="text-sm">Real database with Row Level Security available via Supabase.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="card mt-4 text-center" style={{ background: 'var(--bg-gold-soft)', border: '1px solid var(--gold-border)' }}>
            <h3 className="mb-2">Need More Help?</h3>
            <p className="text-sm mb-3">Our team is here to assist you with any questions about Eventora.</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a href="mailto:shreyaaggarwal2534@gmail.com" className="btn btn-gold">
                <Mail size={16} /> shreyaaggarwal2534@gmail.com
              </a>
              <a href="tel:+919999999999" className="btn btn-secondary">
                <Phone size={16} /> Contact Support
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
