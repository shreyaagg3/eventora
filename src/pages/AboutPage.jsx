import React from 'react';
import { ShieldCheck, Lock, Layers, Globe2, Mail } from 'lucide-react';

const ROADMAP = [
  { phase: 'Phase 1 • Foundation', period: 'Weeks 1–4', goal: 'Branding, homepage, navigation, login, Explore Events, Supabase & event creation.' },
  { phase: 'Phase 2 • Students & Colleges', period: 'Weeks 5–8', goal: 'College verification, dashboards, QR registrations, attendance & notifications.' },
  { phase: 'Phase 3 • Vendors & Families', period: 'Weeks 9–12', goal: 'Vendor profiles, service listings, family planner, digital invites & enquiries.' },
  { phase: 'Phase 4 • Business & Sponsorship', period: 'Weeks 13–16', goal: 'Company portal, sponsorship marketplace, proposals & analytics.' },
  { phase: 'Phase 5 • Monetisation', period: 'Weeks 17–20', goal: 'Paid plans, payment gateway (Razorpay), security audit & launch expansion.' },
];

export default function AboutPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About Eventora</span>
          <h1>Every Moment, Beautifully Planned.</h1>
          <p>
            Eventora is built with an India-first launch vision: start with one city and a few
            founding partner colleges, vendors, and families — then grow into a national and global
            event ecosystem.
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="grid-3 mb-6">
            <div className="card">
              <Layers size={22} color="#9a7b3b" className="mb-2" />
              <h3>Stage 1 — India</h3>
              <p className="text-sm mt-2">
                Become a trusted platform for college fests, family celebrations, and local event
                services.
              </p>
            </div>
            <div className="card">
              <ShieldCheck size={22} color="#9a7b3b" className="mb-2" />
              <h3>Stage 2 — National Ecosystem</h3>
              <p className="text-sm mt-2">
                Connect brands, colleges, professional organisers, and vendors seamlessly across
                India.
              </p>
            </div>
            <div className="card">
              <Globe2 size={22} color="#9a7b3b" className="mb-2" />
              <h3>Stage 3 — Global Platform</h3>
              <p className="text-sm mt-2">
                Expand into other countries supporting international events, vendors &amp; brand
                partnerships.
              </p>
            </div>
          </div>

          <h2 className="mb-4">Development Roadmap (20-Week Target Plan)</h2>
          <div className="table-wrap mb-6">
            <table className="table">
              <thead>
                <tr>
                  <th>Phase</th>
                  <th>Target Period</th>
                  <th>Core Focus</th>
                </tr>
              </thead>
              <tbody>
                {ROADMAP.map((r) => (
                  <tr key={r.phase}>
                    <td><strong>{r.phase}</strong></td>
                    <td><span className="badge badge-gold">{r.period}</span></td>
                    <td>{r.goal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card-gold">
            <div className="flex items-center gap-2 mb-2">
              <Lock size={18} color="#9a7b3b" />
              <h3>Trust, Safety &amp; Privacy (DPDP Act, 2023)</h3>
            </div>
            <p className="text-sm">
              Before launching publicly with real user data or online payments: verify college email
              domains, never expose student phone numbers publicly, obtain clear consent, provide
              account deletion controls, use an established payment gateway (e.g. Razorpay), and
              involve a parent or trusted adult mentor for formal business registration, contracts,
              and payment accounts.
            </p>
          </div>
        </div>

        <section className="section-tight">
          <div className="container">
            <h2 className="mb-4">Contact</h2>
            <div className="grid-2" style={{ gap: '2rem' }}>
              <div>
                <h3>Get in Touch</h3>
                <p className="text-sm mb-3">
                  Have questions about Eventora or want to discuss a partnership? We'd love to
                  hear from you!
                </p>
                <a href="mailto:shreyaaggarwal2534@gmail.com" className="btn btn-gold btn-sm">
                  <Mail size={14} /> shreyaaggarwal2534@gmail.com
                </a>
              </div>
              <div>
                <h3>Follow Us</h3>
                <p className="text-sm mb-3">
                  Stay updated with Eventora news, college fest highlights, and event planning
                  tips.
                </p>
                <div className="flex gap-3">
                  <a href="#" className="icon-link" aria-label="Twitter">
                    <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor">
                      <path d="M15.54 5.54a2.46 2.46 0 0 1 3.53 3.53l2.83-2.83a2.46 2.46 0 0 1 0 3.53l-2.83 2.83a2.46 2.46 0 0 1-3.53 0l-2.83-2.83a2.46 2.46 0 0 1 0-3.53l2.83-2.83a2.46 2.46 0 0 1 3.53 0zM7.39 18.19a2 2 0 0 1 0 2.83l7.91-7.91a2 2 0 0 1 2.83 0l-7.91 7.91a2 2 0 0 1-2.83-2.83L10.26 15.36a2 2 0 0 1-2.83 0l-7.91 7.91zM7.39 5.81a2 2 0 0 1 0-2.83l7.91 7.91a2 2 0 0 1 2.83 0l-7.91-7.91a2 2 0 0 1-2.83 0L7.39 5.81zM7.39 13.46a2 2 0 0 1-2.83 0L7.39 13.46z"/>
                    </svg>
                  </a>
                  <a href="#" className="icon-link" aria-label="Instagram">
                    <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.203 0 3.584.012 3.968.028.433.02 1.328.213 1.593.539.266.326.501.733.501 1.333 0 .939-.67.995-1.076.543-.265-.318-.595-.55-1.02-.604-.196-.03-.448-.014-.66.02-4.392 2.587-4.784 2.587-5.183 0-2.523.98-2.956 2.448-2.309.787.28 1.485.412 2.144.412s1.357-.132 2.144-.412c1.468-.635 2.448-.116 2.94.168a7.89 7.89 0 0 0 1.118-.351.699-.699.118-.516.118-.516.118.506 1.13.541 1.13 1.396.541 1.396l-.53 1.56a.698.698 0 0 0-.032.618l-.53-1.56a7.89 7.89 0 0 0-1.118-.351c-.2-.342-.448-.576-.798-.576-1.518 0-1.842.72-1.842 1.893 0 1.063.5 1.853.871 2.583.16.309.338.598.517.838.09.093.18.18.27.256l2.263-2.263a.746.746 0 0 0-.108-.566.737.737 0 0 0-.58-.387.73.73 0 0 0-.387-.58 1.233 1.233 0 0 0-.58-.387l-.002-.003zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zM15.61 8.413c-.309.573-.726.97-1.29.97-.615 0-1.165-.337-1.61-.85-.306-.352-.612-.7.85-1.126.234-.426.391-.863.483-1.35.069-.357.086-.703.06-1.02-.038l-.003-.002zM9.6 8.412c.31.566.726.97 1.29.97s.98-.404.98-.97c0-.566-.68-.97-1.29-.97-.615 0-1.165.337-1.61.85-.305.352-.612.7-.85 1.126-.234.426-.391.863-.483 1.35-.068.357-.087.703-.06 1.02.038l.003.002zM12 1.853a3.006 3.006 0 0 0-3.006 3.005 3.006 3.006 0 0 0 0 6.01 3.006 3.006 0 0 0 3.006 3.005 3.006 3.006 0 0 0 0-6.01 3.006 3.006 0 0 0-3.006-3.005z"/>
                    </svg>
                  </a>
                  <a href="#" className="icon-link" aria-label="LinkedIn">
                    <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.77 3.23c-.67-1.03-1.666-1.03-2.333 0L3.73 11.33c-.67 1.03-.676 2.12.047 3.193.73.98 1.797.98 2.528 0l11.66-3.886a.549.549 0 0 1 .787.408h.017l-.542 1.886a1.231 1.231 0 0 1-1.214.767h-.017l-.196-2.193a1.23 1.23 0 0 1-.767-1.214h-.017l-.542-1.886a.548.548 0 0 1-.407-.787zM5.88 18.565c.668-.058 1.304-.157 1.926-.295.579-.123.942-.322 1.228-.582a.548.548 0 0 1 .292-.388.549.549 0 0 1 .143-.09c-.225-.145-.415-.35-.508-.58a.549.549 0 0 1-.143-.388 1.195 1.195 0 0 1 1.075-1.253c.596.017 1.177.02 1.762.02.89 0 1.726-.116 2.53-.336.386.147.66.33.826.558.166.228.249.48.249.778 0 .298-.07.558-.22.778a.549.549 0 0 1-.249.778zm10.336-5.583a.549.549 0 0 1 .078.41.55.55 0 0 1-.047.168.549.549 0 0 1-.168.048.549.549 0 0 1-.388.078 1.195 1.195 0 0 1-1.253-1.075c-.145-.225-.35-.415-.58-.508a.549.549 0 0 1-.388-.143.55.55 0 0 1-.047-.168.549.549 0 0 1-.078-.41zm7.534.97c.1.977.07 2.048-.07 3.023a8.76 8.76 0 0 1-1.883.695.549.549 0 0 1-.529.267.55.55 0 0 1-.317.095.549.549 0 0 1-.377-.025 8.76 8.76 0 0 1-1.85-.65 1.195 1.195 0 0 1-1.075-1.253c-.145-.225-.35-.415-.58-.508.145-.225.35-.415.58-.508a.549.549 0 0 1 .388-.143.55.55 0 0 1 .317.025 1.195 1.195 0 0 1 1.075 1.253c.145.225.35.415.58.508.196.196.304.41.377.65a8.76 8.76 0 0 1 1.85.65 1.195 1.195 0 0 1 1.075 1.253c.145.225.35.415.58.508.145.225.228.46.29 1.033l3.094-2.588.002-.003z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>
    </div>
  );
}
