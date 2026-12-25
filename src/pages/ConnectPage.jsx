import React, { useState } from 'react';
import { Handshake, Store, Users, Briefcase, Send, X, PlusCircle, MapPin } from 'lucide-react';
import { useEventora } from '../context/EventoraContext';

export default function ConnectPage() {
  const {
    sponsorships,
    collaborators,
    addCollaborator,
    applySponsorship,
    vendors,
    currentUser,
    navigate,
  } = useEventora();

  const [tab, setTab] = useState('sponsors');
  const [selectedSpo, setSelectedSpo] = useState(null);
  const [offerForm, setOfferForm] = useState({
    companyName: currentUser.role === 'company' ? currentUser.name : '',
    tier: '',
    amount: '',
    message: '',
  });

  const [showCollabForm, setShowCollabForm] = useState(false);
  const [collabForm, setCollabForm] = useState({ name: '', type: 'Student Community', city: 'New Delhi', lookingFor: '' });

  const openOffer = (spo, tier) => {
    setSelectedSpo(spo);
    setOfferForm({
      companyName: currentUser.role === 'company' ? currentUser.name : '',
      tier: tier?.name || spo.tiers[0]?.name || 'Custom Sponsor',
      amount: tier?.amount || spo.tiers[0]?.amount || 50000,
      message: '',
    });
  };

  const submitOffer = (e) => {
    e.preventDefault();
    applySponsorship({
      sponsorshipId: selectedSpo.id,
      sponsorshipTitle: selectedSpo.title,
      companyName: offerForm.companyName,
      tier: offerForm.tier,
      amount: Number(offerForm.amount),
      message: offerForm.message,
    });
    setSelectedSpo(null);
  };

  const submitCollab = (e) => {
    e.preventDefault();
    addCollaborator(collabForm);
    setShowCollabForm(false);
    setCollabForm({ name: '', type: 'Student Community', city: 'New Delhi', lookingFor: '' });
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container page-hero-flex">
          <div>
            <span className="eyebrow">Eventora Connect &amp; Business Portal</span>
            <h1>Where Sponsors, Vendors &amp; Organisers Meet</h1>
            <p>
              Four dedicated modules powering the Eventora ecosystem: Find Sponsors, Find Vendors,
              Find Collaborators, and Find Brand Opportunities.
            </p>
          </div>
          <button className="btn btn-secondary" onClick={() => navigate('dashboard')}>
            Track Proposals in Dashboard
          </button>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="tabs">
            <button className={`tab-btn ${tab === 'sponsors' ? 'active' : ''}`} onClick={() => setTab('sponsors')}>
              <Handshake size={14} /> Find Sponsors ({sponsorships.length})
            </button>
            <button className={`tab-btn ${tab === 'opportunities' ? 'active' : ''}`} onClick={() => setTab('opportunities')}>
              <Briefcase size={14} /> Company Opportunities
            </button>
            <button className={`tab-btn ${tab === 'vendors' ? 'active' : ''}`} onClick={() => setTab('vendors')}>
              <Store size={14} /> Find Vendors ({vendors.length})
            </button>
            <button className={`tab-btn ${tab === 'collaborators' ? 'active' : ''}`} onClick={() => setTab('collaborators')}>
              <Users size={14} /> Find Collaborators ({collaborators.length})
            </button>
          </div>

          {(tab === 'sponsors' || tab === 'opportunities') && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {sponsorships.map((spo) => (
                <div key={spo.id} className="card">
                  <div className="flex-between flex-wrap mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="badge badge-dark">{spo.category}</span>
                      <span className="badge badge-gold">{spo.city}</span>
                      <span className="badge badge-success">
                        {spo.audience.toLocaleString('en-IN')}+ expected reach
                      </span>
                    </div>
                    <span className="text-xs text-muted">Apply before {spo.deadline}</span>
                  </div>
                  <h3>{spo.title}</h3>
                  <p className="text-sm mt-1">
                    Posted by <strong>{spo.organiser}</strong> — {spo.description}
                  </p>

                  <div className="grid-3 mt-4">
                    {spo.tiers.map((tier) => (
                      <div
                        key={tier.name}
                        style={{
                          padding: 16,
                          borderRadius: 12,
                          border: '1px solid var(--gold-border)',
                          background: 'var(--bg-gold-soft)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 8,
                        }}
                      >
                        <div className="flex-between">
                          <strong className="text-sm">{tier.name}</strong>
                          <span className="font-semibold text-sm" style={{ color: 'var(--gold-hover)' }}>
                            ₹{Number(tier.amount).toLocaleString('en-IN')}
                          </span>
                        </div>
                        <p className="text-xs">{tier.benefits}</p>
                        <button
                          className="btn btn-primary btn-sm mt-auto"
                          onClick={() => openOffer(spo, tier)}
                        >
                          <Send size={13} /> Submit Proposal
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'vendors' && (
            <div className="card text-center" style={{ padding: 48 }}>
              <Store size={36} color="#9a7b3b" style={{ margin: '0 auto 12px' }} />
              <h3>Browse {vendors.length}+ Verified Service Providers</h3>
              <p className="text-sm mt-2" style={{ maxWidth: 480, margin: '8px auto 20px' }}>
                Compare decorators, caterers, photographers, venues, printers, and AV tech teams
                with free direct enquiries.
              </p>
              <button className="btn btn-gold" onClick={() => navigate('vendors')}>
                Open Full Vendor Hub
              </button>
            </div>
          )}

          {tab === 'collaborators' && (
            <div>
              <div className="flex-between mb-4">
                <p className="text-sm">Find student societies, NGOs, co-organisers &amp; sustainability partners.</p>
                <button className="btn btn-gold btn-sm" onClick={() => setShowCollabForm(true)}>
                  <PlusCircle size={14} /> Post Collaboration Need
                </button>
              </div>
              <div className="grid-3">
                {collaborators.map((c) => (
                  <div key={c.id} className="card card-hover">
                    <span className="badge badge-info mb-2">{c.type}</span>
                    <h3 style={{ fontSize: '1.25rem' }}>{c.name}</h3>
                    <p className="text-xs text-muted meta-row mt-1">
                      <MapPin size={12} /> {c.city}
                    </p>
                    <p className="text-sm mt-3">{c.lookingFor}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* PROPOSAL MODAL */}
      {selectedSpo && (
        <div className="modal-backdrop" onClick={() => setSelectedSpo(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="eyebrow" style={{ marginBottom: 4 }}>Company Sponsorship Proposal</span>
                <h3>{selectedSpo.title}</h3>
              </div>
              <button className="modal-close" onClick={() => setSelectedSpo(null)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <form onSubmit={submitOffer} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="field">
                  <label>Company / Brand Name</label>
                  <input className="input" required value={offerForm.companyName} onChange={(e) => setOfferForm({ ...offerForm, companyName: e.target.value })} />
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label>Sponsorship Tier</label>
                    <input className="input" required value={offerForm.tier} onChange={(e) => setOfferForm({ ...offerForm, tier: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Proposed Amount (₹)</label>
                    <input className="input" type="number" required value={offerForm.amount} onChange={(e) => setOfferForm({ ...offerForm, amount: e.target.value })} />
                  </div>
                </div>
                <div className="field">
                  <label>Proposal &amp; Deliverables</label>
                  <textarea className="textarea" required value={offerForm.message} onChange={(e) => setOfferForm({ ...offerForm, message: e.target.value })} placeholder="Share your brand goals, perks, vouchers, or custom request." />
                </div>
                <button type="submit" className="btn btn-gold btn-block">Submit Sponsorship Proposal</button>
                <p className="text-xs text-muted text-center">
                  Illustrative 5–10% Eventora success fee applies only on completed deals in Phase 5.
                </p>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ADD COLLABORATOR MODAL */}
      {showCollabForm && (
        <div className="modal-backdrop" onClick={() => setShowCollabForm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Post a Collaboration Requirement</h3>
              <button className="modal-close" onClick={() => setShowCollabForm(false)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <form onSubmit={submitCollab} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="field">
                  <label>Organisation / Club Name</label>
                  <input className="input" required value={collabForm.name} onChange={(e) => setCollabForm({ ...collabForm, name: e.target.value })} />
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label>Type</label>
                    <select className="select" value={collabForm.type} onChange={(e) => setCollabForm({ ...collabForm, type: e.target.value })}>
                      <option>Student Community</option>
                      <option>Event Organiser</option>
                      <option>NGO / Impact Partner</option>
                      <option>Media Partner</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>City</label>
                    <input className="input" required value={collabForm.city} onChange={(e) => setCollabForm({ ...collabForm, city: e.target.value })} />
                  </div>
                </div>
                <div className="field">
                  <label>What are you looking for?</label>
                  <textarea className="textarea" required value={collabForm.lookingFor} onChange={(e) => setCollabForm({ ...collabForm, lookingFor: e.target.value })} />
                </div>
                <button type="submit" className="btn btn-gold btn-block">Publish Post</button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
