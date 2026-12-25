import React, { useState } from 'react';
import { Send, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { useEventora } from '../context/EventoraContext';

export default function ContactPage() {
  const { showToast } = useEventora();
  const [form, setForm] = useState({ name: '', email: '', topic: 'Partner College Pilot', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    showToast('Thanks for reaching out! Message recorded in demo mode.');
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Contact &amp; Support</span>
          <h1>Let’s Build Your Next Event Together</h1>
          <p>
            Interested in joining the Eventora Founding Partner Programme (colleges, vendors,
            organisers, or sponsor brands)? Drop us a message below.
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div className="card">
              {sent ? (
                <div className="text-center" style={{ padding: '32px 12px' }}>
                  <CheckCircle2 size={42} color="#246346" style={{ margin: '0 auto 12px' }} />
                  <h3>Message Received!</h3>
                  <p className="text-sm mt-2">
                    In production, connect this form to Supabase or Formspree to receive instant
                    email alerts.
                  </p>
                  <button className="btn btn-secondary mt-4" onClick={() => setSent(false)}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div className="field">
                    <label>Your Name</label>
                    <input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Email Address</label>
                    <input className="input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Topic</label>
                    <select className="select" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
                      <option>Partner College Pilot</option>
                      <option>Vendor Onboarding</option>
                      <option>Brand Sponsorship Enquiry</option>
                      <option>General Support / Feedback</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>Message</label>
                    <textarea className="textarea" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  </div>
                  <button type="submit" className="btn btn-gold btn-block">
                    <Send size={15} /> Send Message
                  </button>
                </form>
              )}
            </div>

            <div className="card-gold">
              <span className="eyebrow">Founding Partner Targets</span>
              <h3>Start Small, Grow City by City</h3>
              <p className="text-sm mt-2">
                To solve the marketplace cold-start problem, start with one city and invite a small
                pilot group for free feedback:
              </p>
              <ul className="mt-4 text-sm" style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <li><strong>5</strong> partner colleges hosting fests or workshops</li>
                <li><strong>20</strong> local vendors (decor, photo, catering, venues)</li>
                <li><strong>5</strong> independent event organisers</li>
                <li><strong>3</strong> local companies or student-friendly brands</li>
              </ul>

              <div className="mt-6 pt-4" style={{ borderTop: '1px solid var(--gold-border)', display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div className="meta-row text-sm"><Mail size={15} color="#9a7b3b" /> hello@eventora.in (placeholder)</div>
                <div className="meta-row text-sm"><MapPin size={15} color="#9a7b3b" /> India-first Launch Vision</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
