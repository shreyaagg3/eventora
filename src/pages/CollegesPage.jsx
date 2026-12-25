import React, { useState } from 'react';
import { BadgeCheck, PlusCircle, Building2, Check, X } from 'lucide-react';
import { useEventora } from '../context/EventoraContext';
import { CITIES } from '../data/seedData';

export default function CollegesPage() {
  const { colleges, followedCollegeIds, toggleFollowCollege, publishEvent, postSponsorship, authUser, openAuthModal, navigate } = useEventora();
  const [showEventForm, setShowEventForm] = useState(false);
  const [interest, setInterest] = useState('All');
  const [level, setLevel] = useState('All');
  const [showSponsorForm, setShowSponsorForm] = useState(false);

  const [eventForm, setEventForm] = useState({
    title: '',
    organiser: authUser?.name || '',
    category: 'College Fest',
    city: 'New Delhi',
    venue: '',
    date: '2027-03-15',
    time: '10:00 AM',
    mode: 'Offline',
    isFree: true,
    price: 0,
    capacity: 500,
    description: '',
  });

  const [spoForm, setSpoForm] = useState({
    title: '',
    organiser: authUser?.name || '',
    city: 'New Delhi',
    category: 'College Fest',
    audience: 2000,
    deadline: '2027-02-20',
    tierName: 'Gold Sponsor',
    tierAmount: 75000,
    tierBenefits: 'Main stage logo, 2 campus stalls & social media shout-outs',
    description: '',
  });

  const handlePublishEvent = (e) => {
    e.preventDefault();
    if (!publishEvent(eventForm)) return;
    setShowEventForm(false);
    setEventForm({ ...eventForm, title: '', venue: '', description: '' });
    navigate('explore');
  };

  const handlePostSponsor = (e) => {
    e.preventDefault();
    if (!authUser) {
      openAuthModal('login');
      return;
    }
    postSponsorship(spoForm);
    setShowSponsorForm(false);
    setSpoForm({ ...spoForm, title: '', description: '' });
    navigate('connect');
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container page-hero-flex">
          <div>
            <span className="eyebrow">For Colleges &amp; Event Organisers</span>
            <h1>Publish Events, Verify Attendance &amp; Find Sponsors</h1>
            <p>
              Verified institutional profiles let colleges list fests, collect free registrations,
              check in students via QR codes, and attract brand sponsors.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              className="btn btn-primary"
              onClick={() => (authUser ? setShowEventForm(true) : openAuthModal('login'))}
            >
              <PlusCircle size={16} /> Publish New Event
            </button>
            <button
              className="btn btn-gold"
              onClick={() => (authUser ? setShowSponsorForm(true) : openAuthModal('login'))}
            >
              Post Sponsorship Package
            </button>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="card mb-4" style={{ background: 'linear-gradient(135deg, var(--sapphire-soft), #fff)', border: '1px solid var(--sapphire)' }}>
            <h3 className="mb-3" style={{ color: 'var(--sapphire)' }}>Personalized College Event Guide</h3>
            <div className="flex gap-4 flex-wrap">
              <div className="field" style={{ flex: 1, minWidth: 150 }}>
                <label>Event Category</label>
                <select className="select" value={interest} onChange={(e) => setInterest(e.target.value)}>
                  <option value="All">All Categories</option>
                  <option value="College Fest">College Fests</option>
                  <option value="Hackathon">Hackathons</option>
                  <option value="Workshop">Workshops</option>
                  <option value="Cultural">Cultural</option>
                </select>
              </div>
              <div className="field" style={{ flex: 1, minWidth: 150 }}>
                <label>Event Scale</label>
                <select className="select" value={level} onChange={(e) => setLevel(e.target.value)}>
                  <option value="All">All Scales</option>
                  <option value="Small">Small (Under 500)</option>
                  <option value="Large">Large (500+)</option>
                </select>
              </div>
            </div>
          </div>
          <div className="grid-2">
            {colleges.map((col) => {
              const following = followedCollegeIds.includes(col.id);
              return (
                <div key={col.id} className="card card-hover">
                  <div className="flex-between mb-2">
                    <div className="flex items-center gap-2">
                      <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--bg-gold-soft)', display: 'grid', placeItems: 'center', color: 'var(--gold)' }}>
                        <Building2 size={20} />
                      </div>
                      <div>
                        <div className="flex items-center gap-1">
                          <h3 style={{ fontSize: '1.3rem' }}>{col.name}</h3>
                          {col.verified && <BadgeCheck size={16} color="#246346" />}
                        </div>
                        <span className="text-xs text-muted">
                          {col.city}, {col.state} • Official domain: {col.domain}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm mt-2">{col.description}</p>
                  <div className="flex-between mt-4 pt-3" style={{ borderTop: '1px solid var(--border)' }}>
                    <div className="flex gap-4 text-xs text-muted">
                      <span><strong>{col.students.toLocaleString('en-IN')}</strong> students</span>
                      <span><strong>{col.eventsHosted}</strong> events</span>
                      <span><strong>{col.followers.toLocaleString('en-IN')}</strong> followers</span>
                    </div>
                    <button
                      className={`btn btn-sm ${following ? 'btn-secondary' : 'btn-gold'}`}
                      onClick={() => toggleFollowCollege(col.id)}
                    >
                      {following ? <><Check size={14} /> Following</> : 'Follow'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="callout mt-6">
            <strong>Tip for beginners:</strong> Click <strong>“Publish New Event”</strong> above to
            create a real event right now — it immediately appears on the <strong>Explore Events</strong>{' '}
            page and saves in your browser!
          </div>
        </div>
      </section>

      {/* PUBLISH EVENT MODAL */}
      {showEventForm && (
        <div className="modal-backdrop" onClick={() => setShowEventForm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="eyebrow" style={{ marginBottom: 4 }}>Live Demo Action</span>
                <h3>Publish a New Event</h3>
              </div>
              <button className="modal-close" onClick={() => setShowEventForm(false)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <form onSubmit={handlePublishEvent} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="field">
                  <label>Event Title</label>
                  <input className="input" required value={eventForm.title} onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })} placeholder="e.g. TechNova Hackathon 2027" />
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label>Organiser / College Name</label>
                    <input className="input" required value={eventForm.organiser} onChange={(e) => setEventForm({ ...eventForm, organiser: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Category</label>
                    <select className="select" value={eventForm.category} onChange={(e) => setEventForm({ ...eventForm, category: e.target.value })}>
                      {['College Fest', 'Hackathon', 'Workshop', 'Cultural', 'Business', 'Exhibition', 'Family'].map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label>City</label>
                    <select className="select" value={eventForm.city} onChange={(e) => setEventForm({ ...eventForm, city: e.target.value })}>
                      {CITIES.filter((c) => c !== 'All').map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label>Venue / Platform</label>
                    <input className="input" required value={eventForm.venue} onChange={(e) => setEventForm({ ...eventForm, venue: e.target.value })} placeholder="e.g. Main Auditorium" />
                  </div>
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label>Event Date</label>
                    <input className="input" type="date" required value={eventForm.date} onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Time</label>
                    <input className="input" value={eventForm.time} onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })} placeholder="10:00 AM – 6:00 PM" />
                  </div>
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label>Entry Type</label>
                    <select className="select" value={eventForm.isFree ? 'free' : 'paid'} onChange={(e) => setEventForm({ ...eventForm, isFree: e.target.value === 'free' })}>
                      <option value="free">Free Event</option>
                      <option value="paid">Paid Ticket</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>{eventForm.isFree ? 'Max Capacity' : 'Ticket Price (₹)'}</label>
                    {eventForm.isFree ? (
                      <input className="input" type="number" value={eventForm.capacity} onChange={(e) => setEventForm({ ...eventForm, capacity: e.target.value })} />
                    ) : (
                      <input className="input" type="number" required value={eventForm.price} onChange={(e) => setEventForm({ ...eventForm, price: e.target.value })} />
                    )}
                  </div>
                </div>
                <div className="field">
                  <label>Description</label>
                  <textarea className="textarea" required value={eventForm.description} onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })} placeholder="What makes this event exciting? Who should attend?" />
                </div>
                <button type="submit" className="btn btn-gold btn-block">Publish Event Live</button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* POST SPONSORSHIP MODAL */}
      {showSponsorForm && (
        <div className="modal-backdrop" onClick={() => setShowSponsorForm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="eyebrow" style={{ marginBottom: 4 }}>Eventora Connect</span>
                <h3>Post Sponsorship Requirement</h3>
              </div>
              <button className="modal-close" onClick={() => setShowSponsorForm(false)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <form onSubmit={handlePostSponsor} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="field">
                  <label>Opportunity Title</label>
                  <input className="input" required value={spoForm.title} onChange={(e) => setSpoForm({ ...spoForm, title: e.target.value })} placeholder="e.g. Annual Tech Fest 2027 Sponsorship" />
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label>Expected Audience</label>
                    <input className="input" type="number" required value={spoForm.audience} onChange={(e) => setSpoForm({ ...spoForm, audience: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Application Deadline</label>
                    <input className="input" type="date" required value={spoForm.deadline} onChange={(e) => setSpoForm({ ...spoForm, deadline: e.target.value })} />
                  </div>
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label>Package Name</label>
                    <input className="input" required value={spoForm.tierName} onChange={(e) => setSpoForm({ ...spoForm, tierName: e.target.value })} placeholder="Title / Gold / Food Partner" />
                  </div>
                  <div className="field">
                    <label>Asking Amount (₹)</label>
                    <input className="input" type="number" required value={spoForm.tierAmount} onChange={(e) => setSpoForm({ ...spoForm, tierAmount: e.target.value })} />
                  </div>
                </div>
                <div className="field">
                  <label>Promotional Benefits Offered</label>
                  <input className="input" required value={spoForm.tierBenefits} onChange={(e) => setSpoForm({ ...spoForm, tierBenefits: e.target.value })} />
                </div>
                <div className="field">
                  <label>Description</label>
                  <textarea className="textarea" required value={spoForm.description} onChange={(e) => setSpoForm({ ...spoForm, description: e.target.value })} placeholder="Tell companies about your audience and event impact." />
                </div>
                <button type="submit" className="btn btn-gold btn-block">Publish to Eventora Connect</button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
