import React, { useState } from 'react';
import { Award, Heart, Building2, Check, QrCode } from 'lucide-react';
import { useEventora } from '../context/EventoraContext';
import EventCard from '../components/EventCard';

export default function StudentsPage() {
  const {
    events,
    savedEventIds,
    colleges,
    followedCollegeIds,
    toggleFollowCollege,
    myOwnRegistrations: registrations,
    setTicketModalReg,
    certificates,
  } = useEventora();
  const [tab, setTab] = useState('discover');
  const [interest, setInterest] = useState('All');
  const [level, setLevel] = useState('All');

  const studentEvents = events.filter((e) => {
    if (!['College Fest', 'Hackathon', 'Workshop', 'Cultural'].includes(e.category)) return false;
    if (interest !== 'All' && e.category !== interest) return false;
    // level can be mocked based on price
    if (level === 'Beginner' && e.price > 0) return false;
    if (level === 'Advanced' && e.price === 0) return false;
    return true;
  });
  const savedEvents = events.filter((e) => savedEventIds.includes(e.id));

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">For Students • Always Free</span>
          <h1>Discover Fests, Hackathons &amp; Certificates</h1>
          <p>
            Follow colleges, save favourite competitions, register for free events with QR check-in
            passes, and keep all your organiser-issued certificates in one place.
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="card mb-4" style={{ background: 'linear-gradient(135deg, var(--emerald-soft), #fff)', border: '1px solid var(--emerald)' }}>
            <h3 className="mb-3" style={{ color: 'var(--emerald)' }}>Personalized Event Guide</h3>
            <div className="flex gap-4 flex-wrap">
              <div className="field" style={{ flex: 1, minWidth: 150 }}>
                <label>Interest Type</label>
                <select className="select" value={interest} onChange={(e) => setInterest(e.target.value)}>
                  <option value="All">All Types</option>
                  <option value="Hackathon">Hackathons</option>
                  <option value="Workshop">Workshops</option>
                  <option value="Cultural">Cultural</option>
                  <option value="College Fest">College Fests</option>
                </select>
              </div>
              <div className="field" style={{ flex: 1, minWidth: 150 }}>
                <label>Experience Level</label>
                <select className="select" value={level} onChange={(e) => setLevel(e.target.value)}>
                  <option value="All">All Levels</option>
                  <option value="Beginner">Beginner (Free)</option>
                  <option value="Advanced">Advanced (Paid)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="tabs">
            <button className={`tab-btn ${tab === 'discover' ? 'active' : ''}`} onClick={() => setTab('discover')}>
              Opportunities ({studentEvents.length})
            </button>
            <button className={`tab-btn ${tab === 'saved' ? 'active' : ''}`} onClick={() => setTab('saved')}>
              <Heart size={14} /> Saved ({savedEvents.length})
            </button>
            <button className={`tab-btn ${tab === 'tickets' ? 'active' : ''}`} onClick={() => setTab('tickets')}>
              <QrCode size={14} /> My QR Passes ({registrations.length})
            </button>
            <button className={`tab-btn ${tab === 'colleges' ? 'active' : ''}`} onClick={() => setTab('colleges')}>
              <Building2 size={14} /> Follow Colleges
            </button>
            <button className={`tab-btn ${tab === 'certificates' ? 'active' : ''}`} onClick={() => setTab('certificates')}>
              <Award size={14} /> Certificates ({certificates.length})
            </button>
          </div>

          {tab === 'discover' && (
            <div className="grid-3">
              {studentEvents.map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
            </div>
          )}

          {tab === 'saved' && (
            savedEvents.length === 0 ? (
              <div className="card text-center" style={{ padding: 48 }}>
                <h3>No saved events yet</h3>
                <p className="text-sm mt-2">Tap the heart icon on any event card to bookmark it here.</p>
              </div>
            ) : (
              <div className="grid-3">
                {savedEvents.map((e) => (
                  <EventCard key={e.id} event={e} />
                ))}
              </div>
            )
          )}

          {tab === 'tickets' && (
            registrations.length === 0 ? (
              <div className="card text-center" style={{ padding: 48 }}>
                <h3>No registered events yet</h3>
                <p className="text-sm mt-2">Open any event and click Register to generate your instant QR check-in pass.</p>
              </div>
            ) : (
              <div className="grid-3">
                {registrations.map((reg) => (
                  <div key={reg.id} className="card card-hover">
                    <span className={`badge ${reg.checkedIn ? 'badge-success' : 'badge-gold'} mb-2`}>
                      {reg.checkedIn ? 'Checked In' : 'Upcoming Pass'}
                    </span>
                    <h3 style={{ fontSize: '1.25rem' }}>{reg.eventTitle}</h3>
                    <p className="text-sm mt-1">{reg.eventDate} • {reg.city}</p>
                    <p className="mono text-xs mt-2" style={{ color: 'var(--gold-hover)' }}>
                      {reg.ticketCode}
                    </p>
                    <button
                      className="btn btn-primary btn-sm btn-block mt-4"
                      onClick={() => setTicketModalReg(reg)}
                    >
                      <QrCode size={14} /> Show QR Ticket
                    </button>
                  </div>
                ))}
              </div>
            )
          )}

          {tab === 'colleges' && (
            <div className="grid-2">
              {colleges.map((col) => {
                const following = followedCollegeIds.includes(col.id);
                return (
                  <div key={col.id} className="card">
                    <div className="flex-between">
                      <div>
                        <h3 style={{ fontSize: '1.35rem' }}>{col.name}</h3>
                        <p className="text-xs text-muted">{col.city}, {col.state} • {col.eventsHosted} events hosted</p>
                      </div>
                      <button
                        className={`btn btn-sm ${following ? 'btn-secondary' : 'btn-gold'}`}
                        onClick={() => toggleFollowCollege(col.id)}
                      >
                        {following ? <><Check size={14} /> Following</> : 'Follow'}
                      </button>
                    </div>
                    <p className="text-sm mt-3">{col.description}</p>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'certificates' && (
            <div className="grid-2">
              {certificates.map((cert) => (
                <div key={cert.id} className="card-gold">
                  <div className="flex-between mb-2">
                    <Award size={24} color="#9a7b3b" />
                    <span className="badge badge-success">Verified</span>
                  </div>
                  <h3>{cert.eventTitle}</h3>
                  <p className="text-sm mt-1">Issued by <strong>{cert.issuer}</strong></p>
                  <div className="flex-between mt-4 pt-3 text-xs text-muted" style={{ borderTop: '1px solid var(--gold-border)' }}>
                    <span>Issued: {cert.date}</span>
                    <span className="mono">{cert.code}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
