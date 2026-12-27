import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, Globe2, Heart, Building2, Store, Layers, ShieldCheck } from 'lucide-react';
import { useEventora } from '../context/EventoraContext';

export default function HelpPage() {
  const { showToast } = useEventora();
  const [msgText, setMsgText] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!msgText.trim()) return;
    setSent(true);
    showToast('Message sent successfully to shreyaaggarwal2534@gmail.com!');
    setMsgText('');
    setTimeout(() => setSent(false), 4000);
  };

  const PURPOSE_OPTIONS = [
    { id: 'student', label: 'Student', icon: Globe2, description: 'Looking for events to attend' },
    { id: 'college', label: 'College / Organiser', icon: Building2, description: 'Hosting or managing events' },
    { id: 'family', label: 'Family', icon: Heart, description: 'Planning family celebrations' },
    { id: 'vendor', label: 'Vendor / Company', icon: Store, description: 'Listing products or sponsoring' },
  ];

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Help &amp; Support</span>
          <h1>Eventora Help</h1>
          <p>
            Get assistance or contact us directly.
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container" style={{ maxWidth: 800 }}>
          <div className="card mb-6">
            <Mail size={22} color="#9a7b3b" className="mb-3" />
            <h3>Contact Us</h3>
            <p className="text-sm mb-3">
              Have questions about Eventora or need assistance? Reach out to us directly via email or send a message below.
            </p>
            <a href="mailto:shreyaaggarwal2534@gmail.com" className="btn btn-gold btn-lg" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Mail size={18} /> shreyaaggarwal2534@gmail.com
            </a>
            <p className="text-xs text-muted mt-2">
              You can also send us a message using the form below.
            </p>
          </div>

          <div className="card">
            <h3 className="mb-3">Send Us a Message</h3>
            {sent ? (
              <div className="callout" style={{ background: 'var(--emerald-soft)', color: 'var(--emerald)', border: '1px solid var(--emerald)' }}>
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 size={18} /> Message Sent Successfully!
                </div>
                <p className="text-xs mt-1">Thank you for reaching out. We will get back to you shortly at shreyaaggarwal2534@gmail.com.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="field">
                  <label>Your Message / Query *</label>
                  <textarea
                    className="input"
                    rows={4}
                    required
                    value={msgText}
                    onChange={(e) => setMsgText(e.target.value)}
                    placeholder="Type your message here..."
                    style={{ resize: 'vertical' }}
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  <Send size={15} /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Purpose selector at bottom */}
      {PURPOSE_OPTIONS.map((opt) => {
        const Icon = opt.icon;
        return (
          <div key={opt.id} style={{ textAlign: 'center', marginTop: '16px' }}>
            <button
              type="button"
              className={`purpose-option ${opt.id === 'student' ? 'active' : ''}`}
              onClick={() => showToast(`Selected: ${opt.label}`)}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--gold-border)',
                color: 'var(--ink)',
                padding: '8px 16px',
                borderRadius: '20px',
                fontSize: '0.85rem',
                cursor: 'pointer',
                margin: '0 4px',
              }}
            >
              <Icon size={16} /> {opt.label}
            </button>
          </div>
        );
      })}
    </div>
  );
}
