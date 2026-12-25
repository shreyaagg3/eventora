import React, { useState, useMemo } from 'react';
import { Search, Star, MapPin, BadgeCheck, PlusCircle, X, Send } from 'lucide-react';
import { useEventora } from '../context/EventoraContext';
import { VENDOR_CATEGORIES, CITIES } from '../data/seedData';

export default function VendorsPage() {
  const { vendors, addVendor, submitEnquiry, currentUser } = useEventora();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [city, setCity] = useState('All');

  const [enquiryVendor, setEnquiryVendor] = useState(null);
  const [showAddVendor, setShowAddVendor] = useState(false);

  const [enqForm, setEnqForm] = useState({
    senderName: currentUser.name || '',
    senderEmail: currentUser.email || '',
    eventType: 'Wedding / Anniversary',
    eventDate: '2027-02-21',
    budget: 35000,
    message: '',
  });

  const [newVendor, setNewVendor] = useState({
    name: '',
    category: 'Decoration',
    city: 'Jaipur',
    startingPrice: 15000,
    services: 'Stage Decor, Lighting, Florals',
    description: '',
  });

  const filtered = useMemo(() => {
    return vendors.filter((v) => {
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q) ||
        v.city.toLowerCase().includes(q);
      const matchCat = category === 'All' || v.category === category;
      const matchCity = city === 'All' || v.city === city;
      return matchQ && matchCat && matchCity;
    });
  }, [vendors, query, category, city]);

  const handleEnquiry = (e) => {
    e.preventDefault();
    submitEnquiry({
      vendorId: enquiryVendor.id,
      vendorName: enquiryVendor.name,
      ...enqForm,
    });
    setEnquiryVendor(null);
    setEnqForm({ ...enqForm, message: '' });
  };

  const handleAddVendor = (e) => {
    e.preventDefault();
    addVendor(newVendor);
    setShowAddVendor(false);
    setNewVendor({ name: '', category: 'Decoration', city: 'Jaipur', startingPrice: 15000, services: '', description: '' });
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container page-hero-flex">
          <div>
            <span className="eyebrow">Eventora Vendor Hub</span>
            <h1>Find Trusted Event Service Providers</h1>
            <p>
              Compare decorators, photographers, caterers, venues, entertainers, printing &amp;
              stage tech vendors across India. Basic listings &amp; first enquiries are always free.
            </p>
          </div>
          <button className="btn btn-gold" onClick={() => setShowAddVendor(true)}>
            <PlusCircle size={16} /> List Your Business (Free)
          </button>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="filter-bar">
            <div className="search-wrap">
              <Search size={16} />
              <input
                className="input"
                placeholder="Search photographers, decorators, venues..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <select className="select filter-select" value={category} onChange={(e) => setCategory(e.target.value)}>
              {VENDOR_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c === 'All' ? 'All 10 Categories' : c}</option>
              ))}
            </select>
            <select className="select filter-select" value={city} onChange={(e) => setCity(e.target.value)}>
              {CITIES.filter((c) => c !== 'Online').map((c) => (
                <option key={c} value={c}>{c === 'All' ? 'All Cities' : c}</option>
              ))}
            </select>
          </div>

          <div className="grid-3">
            {filtered.map((v) => (
              <div key={v.id} className="event-card">
                <div className="event-card-media" style={{ aspectRatio: '16 / 9' }}>
                  <img src={v.image} alt={v.name} />
                  <div className="event-card-badges">
                    <span className="badge badge-dark">{v.category}</span>
                    {v.featured && <span className="badge badge-gold">Featured</span>}
                  </div>
                </div>
                <div className="event-card-body">
                  <div className="flex-between">
                    <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: 'var(--gold-hover)' }}>
                      <Star size={13} fill="#c6a662" color="#c6a662" /> {v.rating} ({v.reviews})
                    </div>
                    {v.verified && (
                      <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--success)' }}>
                        <BadgeCheck size={14} /> Verified
                      </span>
                    )}
                  </div>
                  <h3 style={{ fontSize: '1.3rem' }}>{v.name}</h3>
                  <p className="text-xs text-muted meta-row">
                    <MapPin size={13} /> {v.city}
                  </p>
                  <p className="text-sm">{v.description}</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {v.services.slice(0, 3).map((s) => (
                      <span key={s} className="badge">{s}</span>
                    ))}
                  </div>
                  <div className="event-card-footer">
                    <div>
                      <div className="text-xs text-muted">Starts at</div>
                      <strong className="text-sm">
                        ₹{v.startingPrice.toLocaleString('en-IN')} {v.priceUnit || ''}
                      </strong>
                    </div>
                    <button className="btn btn-primary btn-sm" onClick={() => setEnquiryVendor(v)}>
                      <Send size={13} /> Enquire
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRY MODAL */}
      {enquiryVendor && (
        <div className="modal-backdrop" onClick={() => setEnquiryVendor(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="eyebrow" style={{ marginBottom: 4 }}>Free Direct Enquiry</span>
                <h3>Contact {enquiryVendor.name}</h3>
              </div>
              <button className="modal-close" onClick={() => setEnquiryVendor(null)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleEnquiry} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="form-grid">
                  <div className="field">
                    <label>Your Name</label>
                    <input className="input" required value={enqForm.senderName} onChange={(e) => setEnqForm({ ...enqForm, senderName: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Email</label>
                    <input className="input" type="email" required value={enqForm.senderEmail} onChange={(e) => setEnqForm({ ...enqForm, senderEmail: e.target.value })} />
                  </div>
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label>Event Type</label>
                    <input className="input" required value={enqForm.eventType} onChange={(e) => setEnqForm({ ...enqForm, eventType: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Approx. Budget (₹)</label>
                    <input className="input" type="number" value={enqForm.budget} onChange={(e) => setEnqForm({ ...enqForm, budget: e.target.value })} />
                  </div>
                </div>
                <div className="field">
                  <label>Event Date</label>
                  <input className="input" type="date" value={enqForm.eventDate} onChange={(e) => setEnqForm({ ...enqForm, eventDate: e.target.value })} />
                </div>
                <div className="field">
                  <label>Requirements</label>
                  <textarea className="textarea" required value={enqForm.message} onChange={(e) => setEnqForm({ ...enqForm, message: e.target.value })} placeholder="Guest count, venue area, theme ideas..." />
                </div>
                <button type="submit" className="btn btn-gold btn-block">Send Enquiry</button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ADD VENDOR MODAL */}
      {showAddVendor && (
        <div className="modal-backdrop" onClick={() => setShowAddVendor(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="eyebrow" style={{ marginBottom: 4 }}>Vendor Basic • Free</span>
                <h3>List Your Event Business</h3>
              </div>
              <button className="modal-close" onClick={() => setShowAddVendor(false)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleAddVendor} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="field">
                  <label>Business Name</label>
                  <input className="input" required value={newVendor.name} onChange={(e) => setNewVendor({ ...newVendor, name: e.target.value })} placeholder="e.g. Royal Beats DJ & Lighting" />
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label>Category</label>
                    <select className="select" value={newVendor.category} onChange={(e) => setNewVendor({ ...newVendor, category: e.target.value })}>
                      {VENDOR_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label>City</label>
                    <select className="select" value={newVendor.city} onChange={(e) => setNewVendor({ ...newVendor, city: e.target.value })}>
                      {CITIES.filter((c) => c !== 'All' && c !== 'Online').map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label>Starting Price (₹)</label>
                    <input className="input" type="number" required value={newVendor.startingPrice} onChange={(e) => setNewVendor({ ...newVendor, startingPrice: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Services (comma-separated)</label>
                    <input className="input" required value={newVendor.services} onChange={(e) => setNewVendor({ ...newVendor, services: e.target.value })} />
                  </div>
                </div>
                <div className="field">
                  <label>About Your Business</label>
                  <textarea className="textarea" required value={newVendor.description} onChange={(e) => setNewVendor({ ...newVendor, description: e.target.value })} />
                </div>
                <button type="submit" className="btn btn-gold btn-block">Publish Free Listing</button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
