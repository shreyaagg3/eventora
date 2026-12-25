import React from 'react';
import { ShieldCheck, Lock, Layers, Globe2 } from 'lucide-react';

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
      </section>
    </div>
  );
}
