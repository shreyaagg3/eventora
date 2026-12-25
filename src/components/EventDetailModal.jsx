import React, { useState, useEffect } from 'react';
import { X, Calendar, MapPin, Users, BadgeCheck, Mail, Clock, QrCode, ShieldCheck } from 'lucide-react';
import { useEventora } from '../context/EventoraContext';

/**
 * Compact, Zero-Scroll Event Detail & Registration Modal
 * - NO image inside (per user request) so everything fits cleanly on ONE screen!
 * - Always syncs Name, Email & Member/Student ID cleanly whenever opened.
 */
export default function EventDetailModal() {
  const { selectedEvent, setSelectedEventId, authUser, registerForEvent } = useEventora();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [attendeeId, setAttendeeId] = useState('');
  const [phone, setPhone] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  // Re-sync inputs every time a new event is opened or user logs in/out
  useEffect(() => {
    if (selectedEvent) {
      setName(authUser?.name || '');
      setEmail(authUser?.email || '');
      setAttendeeId(authUser?.memberId || '');
      setPhone('');
      setShowSuccess(false);
    }
  }, [selectedEvent, authUser]);

  if (!selectedEvent) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const reg = registerForEvent({
      eventId: selectedEvent.id,
      attendeeName: name,
      attendeeEmail: email,
      attendeeId,
      attendeePhone: phone,
    });
    if (reg) {
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
      }, 2000);
    }
  };

  if (showSuccess) {
    return (
      <div className="modal-backdrop">
        <div className="modal" style={{ maxWidth: 460, textAlign: 'center', padding: 32, overflow: 'hidden', position: 'relative' }}>
          {/* Party popper confetti */}
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
            {Array.from({ length: 24 }).map((_, i) => (
              <span
                key={i}
                style={{
                  position: 'absolute',
                  left: `${Math.random() * 100}%`,
                  top: '-20px',
                  width: '8px',
                  height: '12px',
                  background: ['#165c45', '#9a7834', '#1d3557', '#8a293b', '#c97b1e'][i % 5],
                  borderRadius: '2px',
                  animation: `fall ${1.2 + Math.random() * 1}s ease-in forwards`,
                  animationDelay: `${Math.random() * 0.4}s`,
                  transform: `rotate(${Math.random() * 360}deg)`,
                }}
              />
            ))}
          </div>
          <div style={{ fontSize: '3.5rem', marginBottom: 12, animation: 'bounce 0.6s ease infinite alternate' }}>🎉</div>
          <h2 style={{ color: 'var(--emerald)' }}>Congratulations!</h2>
          <p className="text-sm mt-2" style={{ color: 'var(--ink-secondary)' }}>
            Your registration has been confirmed. Stay connected for more events!
          </p>
          <div className="mt-4" style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--gold)', animation: 'pulse 1s infinite' }} />
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--gold)', animation: 'pulse 1s infinite 0.2s' }} />
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--gold)', animation: 'pulse 1s infinite 0.4s' }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-backdrop" onClick={() => setSelectedEventId(null)}>
      <div className="modal modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="badge badge-dark">{selectedEvent.category}</span>
              <span className={`badge ${selectedEvent.isFree ? 'badge-success' : 'badge-gold'}`}>
                {selectedEvent.isFree ? 'Free Event' : `₹${selectedEvent.price} / ticket`}
              </span>
              <span className="badge">{selectedEvent.mode}</span>
              {selectedEvent.verified && (
                <span className="badge badge-success">
                  <BadgeCheck size={11} /> Verified
                </span>
              )}
            </div>
            <h2 style={{ fontSize: '1.7rem' }}>{selectedEvent.title}</h2>
            <p className="text-xs mt-1">
              Hosted by <strong>{selectedEvent.organiser}</strong> • Contact:{' '}
              <span className="mono">{selectedEvent.contactEmail}</span>
            </p>
          </div>
          <button className="modal-close" onClick={() => setSelectedEventId(null)} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="modal-body">
          <div className="grid-2" style={{ alignItems: 'start', gap: 22 }}>
            {/* LEFT: Clean text-only event details (ZERO image, ZERO scrolling!) */}
            <div>
              <p className="text-sm">{selectedEvent.description}</p>

              <div className="detail-meta-grid">
                <div className="detail-meta-tile">
                  <Calendar size={14} color="#9a7834" style={{ marginTop: 2, flexShrink: 0 }} />
                  <div>
                    <strong>Date</strong>
                    {selectedEvent.date}
                  </div>
                </div>
                <div className="detail-meta-tile">
                  <Clock size={14} color="#9a7834" style={{ marginTop: 2, flexShrink: 0 }} />
                  <div>
                    <strong>Time</strong>
                    {selectedEvent.time}
                  </div>
                </div>
                <div className="detail-meta-tile">
                  <MapPin size={14} color="#9a7834" style={{ marginTop: 2, flexShrink: 0 }} />
                  <div>
                    <strong>Venue</strong>
                    {selectedEvent.venue}, {selectedEvent.city}
                  </div>
                </div>
                <div className="detail-meta-tile">
                  <Users size={14} color="#9a7834" style={{ marginTop: 2, flexShrink: 0 }} />
                  <div>
                    <strong>Seats Filled</strong>
                    {selectedEvent.registeredCount} / {selectedEvent.capacity}
                  </div>
                </div>
              </div>

              {selectedEvent.schedule?.length > 0 && (
                <div className="mt-3">
                  <div
                    className="eyebrow"
                    style={{ marginBottom: 6, fontSize: '0.68rem' }}
                  >
                    Event Schedule
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                    {selectedEvent.schedule.slice(0, 4).map((s, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: 'flex',
                          gap: 10,
                          padding: '6px 10px',
                          background: 'var(--bg)',
                          border: '1px solid var(--border)',
                          borderRadius: 8,
                          fontSize: '0.79rem',
                        }}
                      >
                        <span className="font-semibold" style={{ minWidth: 82, color: 'var(--gold-hover)' }}>
                          {s.time}
                        </span>
                        <span>{s.item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT: Compact registration form (Name, Email, ID & Phone always visible!) */}
            <div className="card-gold" style={{ padding: 18 }}>
              <div className="flex items-center gap-2 mb-1">
                <QrCode size={17} color="#9a7834" />
                <h3 style={{ fontSize: '1.25rem' }}>Quick Registration</h3>
              </div>
              <p className="text-xs mb-3">
                Get an instant <strong>Eventora QR Pass</strong> displaying your Name &amp; ID.
              </p>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div className="field">
                  <label>Full Name *</label>
                  <input
                    className="input"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="field">
                  <label>Email Address *</label>
                  <input
                    className="input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label>Student / Member ID</label>
                    <input
                      className="input mono"
                      value={attendeeId}
                      onChange={(e) => setAttendeeId(e.target.value)}
                      placeholder="Auto-ID if blank"
                    />
                  </div>
                  <div className="field">
                    <label>Phone (Optional)</label>
                    <input
                      className="input"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit number"
                    />
                  </div>
                </div>
                <button type="submit" className="btn btn-gold btn-block mt-1">
                  {selectedEvent.isFree
                    ? 'Confirm Free Registration'
                    : `Reserve Pass (₹${selectedEvent.price})`}
                </button>
              </form>

              <div className="flex items-center gap-1 text-xs text-muted mt-2">
                <ShieldCheck size={13} color="#165c45" style={{ flexShrink: 0 }} />
                <span>Private: other users only see the Registration Number — never your details.</span>
              </div>
              {selectedEvent.contactEmail && (
                <div className="flex items-center gap-1 text-xs text-muted mt-1">
                  <Mail size={12} /> Queries: {selectedEvent.contactEmail}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
