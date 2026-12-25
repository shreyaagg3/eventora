import React, { useState } from 'react';
import {
  MailCheck,
  Users,
  ClipboardCheck,
  Wallet,
  Share2,
  Plus,
  Trash2,
  Check,
  Copy,
  ImagePlus,
  X,
} from 'lucide-react';
import { useEventora } from '../context/EventoraContext';

const TEMPLATES = [
  { id: 'champagne', label: 'Champagne', bg: 'linear-gradient(135deg,#fdfaf3,#eadab5)', border: '#c9a863' },
  { id: 'royal', label: 'Royal Dark', bg: 'linear-gradient(135deg,#161513,#33291b)', border: '#c9a863' },
  { id: 'garden', label: 'Garden Sage', bg: 'linear-gradient(135deg,#f1f8f3,#cce3d2)', border: '#4e8b67' },
  { id: 'rose', label: 'Blush Rose', bg: 'linear-gradient(135deg,#fff4f2,#f4d4cc)', border: '#c98878' },
  { id: 'marigold', label: 'Marigold', bg: 'linear-gradient(135deg,#fff8eb,#f9d99a)', border: '#d4821a' },
  { id: 'peacock', label: 'Peacock', bg: 'linear-gradient(135deg,#0f3d3e,#1b6b63)', border: '#d8b76a' },
  { id: 'maroon', label: 'Bridal Red', bg: 'linear-gradient(135deg,#5a1622,#8b2334)', border: '#e0b86b' },
  { id: 'midnight', label: 'Starlit Blue', bg: 'linear-gradient(135deg,#13223f,#243b6b)', border: '#c6d6f5' },
  { id: 'pearl', label: 'Pearl White', bg: 'linear-gradient(135deg,#ffffff,#f0f2f5)', border: '#b8bec9' },
  { id: 'lavender', label: 'Lavender', bg: 'linear-gradient(135deg,#f7f3ff,#e1d4f8)', border: '#8b6bc9' },
];

const OCCASIONS = [
  'Wedding',
  'Anniversary',
  'Birthday',
  'Engagement',
  'Baby Shower',
  'Graduation',
  'Housewarming',
  'Naming Ceremony',
  'Festival Party',
  'Retirement',
  'Custom',
];

const PRESET_IMAGES = [
  { label: 'Courtyard Gala', url: '/images/hero-gala.jpg' },
  { label: 'Floral Table', url: '/images/family-celebration.jpg' },
  { label: 'Stage Lights', url: '/images/college-fest.jpg' },
];

export default function FamilyPlannerPage() {
  const { familyPlan, setFamilyPlan, showToast, navigate } = useEventora();
  const [tab, setTab] = useState('invite');
  const [imageUrlInput, setImageUrlInput] = useState('');

  const [newGuest, setNewGuest] = useState({ name: '', count: 2, relation: 'Family', rsvp: 'Pending' });
  const [newTask, setNewTask] = useState('');
  const [newBudget, setNewBudget] = useState({ category: '', planned: '', spent: '' });

  const displayOccasion =
    familyPlan.occasion === 'Custom'
      ? familyPlan.customOccasion?.trim() || 'Special Celebration'
      : familyPlan.occasion;

  const confirmedCount = familyPlan.guests
    .filter((g) => g.rsvp === 'Confirmed')
    .reduce((sum, g) => sum + Number(g.count || 1), 0);
  const totalGuests = familyPlan.guests.reduce((sum, g) => sum + Number(g.count || 1), 0);
  const totalPlanned = familyPlan.budget.reduce((sum, b) => sum + Number(b.planned || 0), 0);
  const totalSpent = familyPlan.budget.reduce((sum, b) => sum + Number(b.spent || 0), 0);
  const doneTasks = familyPlan.checklist.filter((c) => c.done).length;

  const inviteShareText = `You are warmly invited to *${familyPlan.title}* (${displayOccasion})!\n\nHosted by: ${familyPlan.hostNames}\nDate: ${familyPlan.date} at ${familyPlan.time}\nVenue: ${familyPlan.venue}\n\n"${familyPlan.message}"\n\n— Created free with Eventora Invites`;

  const shareWhatsApp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(inviteShareText)}`, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your invitation!');
  };

  const copyInvite = () => {
    navigator.clipboard?.writeText(inviteShareText);
    showToast('Invitation text copied — paste it anywhere!');
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast('Please choose an image smaller than 2 MB.', 'info');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setFamilyPlan({ ...familyPlan, imageUrl: reader.result });
      showToast('Photo added to your invitation!');
    };
    reader.readAsDataURL(file);
  };

  const applyImageUrl = () => {
    if (!imageUrlInput.trim()) return;
    setFamilyPlan({ ...familyPlan, imageUrl: imageUrlInput.trim() });
    setImageUrlInput('');
    showToast('Image URL applied to your invitation!');
  };

  const addGuest = (e) => {
    e.preventDefault();
    if (!newGuest.name.trim()) return;
    setFamilyPlan({
      ...familyPlan,
      guests: [...familyPlan.guests, { id: `g-${Date.now()}`, ...newGuest, count: Number(newGuest.count || 1) }],
    });
    setNewGuest({ name: '', count: 2, relation: 'Family', rsvp: 'Pending' });
    showToast('Guest added to your RSVP list');
  };

  const cycleRsvp = (id) => {
    const order = ['Pending', 'Confirmed', 'Declined'];
    setFamilyPlan({
      ...familyPlan,
      guests: familyPlan.guests.map((g) =>
        g.id === id ? { ...g, rsvp: order[(order.indexOf(g.rsvp) + 1) % order.length] } : g
      ),
    });
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setFamilyPlan({
      ...familyPlan,
      checklist: [...familyPlan.checklist, { id: `c-${Date.now()}`, text: newTask.trim(), done: false }],
    });
    setNewTask('');
  };

  const toggleTask = (id) => {
    setFamilyPlan({
      ...familyPlan,
      checklist: familyPlan.checklist.map((c) => (c.id === id ? { ...c, done: !c.done } : c)),
    });
  };

  const addBudgetRow = (e) => {
    e.preventDefault();
    if (!newBudget.category.trim()) return;
    setFamilyPlan({
      ...familyPlan,
      budget: [
        ...familyPlan.budget,
        {
          id: `b-${Date.now()}`,
          category: newBudget.category.trim(),
          planned: Number(newBudget.planned || 0),
          spent: Number(newBudget.spent || 0),
        },
      ],
    });
    setNewBudget({ category: '', planned: '', spent: '' });
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container page-hero-flex">
          <div>
            <span className="eyebrow">For Families • Eventora Invites &amp; Planner</span>
            <h1>Design Invitations &amp; Plan Every Celebration</h1>
            <p>
              Choose from <strong>10 designer templates</strong>, upload your own photo, select or
              type any occasion, share on WhatsApp, and track RSVPs, checklists &amp; budgets.
            </p>
          </div>
          <button className="btn btn-gold" onClick={() => navigate('vendors')}>
            Find Decorators &amp; Caterers
          </button>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="grid-4 mb-4">
            <div className="stat-card" style={{ borderTop: '3px solid #165c45' }}>
              <div className="stat-label">Confirmed Guests</div>
              <div className="stat-value">{confirmedCount} / {totalGuests}</div>
            </div>
            <div className="stat-card" style={{ borderTop: '3px solid #1d3557' }}>
              <div className="stat-label">Checklist Done</div>
              <div className="stat-value">{doneTasks} / {familyPlan.checklist.length}</div>
            </div>
            <div className="stat-card" style={{ borderTop: '3px solid #c97b1e' }}>
              <div className="stat-label">Planned Budget</div>
              <div className="stat-value">₹{totalPlanned.toLocaleString('en-IN')}</div>
            </div>
            <div className="stat-card" style={{ borderTop: '3px solid #6b2737' }}>
              <div className="stat-label">Spent So Far</div>
              <div className="stat-value">₹{totalSpent.toLocaleString('en-IN')}</div>
            </div>
          </div>

          <div className="tabs">
            <button className={`tab-btn ${tab === 'invite' ? 'active' : ''}`} onClick={() => setTab('invite')}>
              <MailCheck size={14} /> Digital Invitation (10 Templates)
            </button>
            <button className={`tab-btn ${tab === 'guests' ? 'active' : ''}`} onClick={() => setTab('guests')}>
              <Users size={14} /> Guest List &amp; RSVP
            </button>
            <button className={`tab-btn ${tab === 'checklist' ? 'active' : ''}`} onClick={() => setTab('checklist')}>
              <ClipboardCheck size={14} /> Checklist
            </button>
            <button className={`tab-btn ${tab === 'budget' ? 'active' : ''}`} onClick={() => setTab('budget')}>
              <Wallet size={14} /> Budget Tracker
            </button>
          </div>

          {tab === 'invite' && (
            <div className="grid-2" style={{ alignItems: 'start', gap: 24 }}>
              {/* CUSTOMISER */}
              <div className="card">
                <h3 className="mb-3">Customise Your Invitation</h3>

                {/* 10 VISUAL TEMPLATE SWATCHES */}
                <div className="field mb-3">
                  <label>Choose Template ({TEMPLATES.length} Designs)</label>
                  <div className="template-grid">
                    {TEMPLATES.map((t) => {
                      const active = familyPlan.theme === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setFamilyPlan({ ...familyPlan, theme: t.id })}
                          className={`template-swatch ${active ? 'active' : ''}`}
                          style={{ background: t.bg, borderColor: active ? '#121211' : t.border }}
                          title={t.label}
                        >
                          <span className="template-swatch-label">{t.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* OCCASION (Selectable + Custom Typed!) */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                  <div className="form-grid">
                    <div className="field">
                      <label>Occasion (Select or Type Custom)</label>
                      <select
                        className="select"
                        value={OCCASIONS.includes(familyPlan.occasion) ? familyPlan.occasion : 'Custom'}
                        onChange={(e) => setFamilyPlan({ ...familyPlan, occasion: e.target.value })}
                      >
                        {OCCASIONS.map((o) => (
                          <option key={o} value={o}>
                            {o === 'Custom' ? '✎ Custom (Type Your Own)' : o}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="field">
                      <label>Hosted By</label>
                      <input
                        className="input"
                        value={familyPlan.hostNames}
                        onChange={(e) => setFamilyPlan({ ...familyPlan, hostNames: e.target.value })}
                      />
                    </div>
                  </div>

                  {familyPlan.occasion === 'Custom' && (
                    <div className="field">
                      <label>Type Your Custom Occasion *</label>
                      <input
                        className="input"
                        placeholder="e.g. Mundan Ceremony, Roka, Golden Jubilee..."
                        value={familyPlan.customOccasion || ''}
                        onChange={(e) => setFamilyPlan({ ...familyPlan, customOccasion: e.target.value })}
                      />
                    </div>
                  )}

                  <div className="field">
                    <label>Event Title</label>
                    <input
                      className="input"
                      value={familyPlan.title}
                      onChange={(e) => setFamilyPlan({ ...familyPlan, title: e.target.value })}
                    />
                  </div>

                  <div className="form-grid">
                    <div className="field">
                      <label>Date</label>
                      <input
                        className="input"
                        type="date"
                        value={familyPlan.date}
                        onChange={(e) => setFamilyPlan({ ...familyPlan, date: e.target.value })}
                      />
                    </div>
                    <div className="field">
                      <label>Time</label>
                      <input
                        className="input"
                        value={familyPlan.time}
                        onChange={(e) => setFamilyPlan({ ...familyPlan, time: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="field">
                    <label>Venue</label>
                    <input
                      className="input"
                      value={familyPlan.venue}
                      onChange={(e) => setFamilyPlan({ ...familyPlan, venue: e.target.value })}
                    />
                  </div>

                  {/* ADD IMAGE TO INVITATION */}
                  <div className="field">
                    <label>Invitation Photo (Upload, URL or Preset)</label>
                    <div className="flex flex-wrap gap-2">
                      <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                        <ImagePlus size={14} /> Upload Photo
                        <input
                          type="file"
                          accept="image/*"
                          style={{ display: 'none' }}
                          onChange={handleImageUpload}
                        />
                      </label>
                      {PRESET_IMAGES.map((p) => (
                        <button
                          key={p.url}
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => setFamilyPlan({ ...familyPlan, imageUrl: p.url })}
                        >
                          {p.label}
                        </button>
                      ))}
                      {familyPlan.imageUrl && (
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => setFamilyPlan({ ...familyPlan, imageUrl: '' })}
                        >
                          <X size={13} /> Remove
                        </button>
                      )}
                    </div>
                    <div className="flex gap-2 mt-2">
                      <input
                        className="input"
                        placeholder="Or paste image URL (https://...)"
                        value={imageUrlInput}
                        onChange={(e) => setImageUrlInput(e.target.value)}
                      />
                      <button type="button" className="btn btn-primary btn-sm" onClick={applyImageUrl}>
                        Apply
                      </button>
                    </div>
                  </div>

                  <div className="field">
                    <label>Invitation Message</label>
                    <textarea
                      className="textarea"
                      value={familyPlan.message}
                      onChange={(e) => setFamilyPlan({ ...familyPlan, message: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* LIVE PREVIEW */}
              <div style={{ position: 'sticky', top: 82 }}>
                <div className={`invite-card invite-theme-${familyPlan.theme}`}>
                  {familyPlan.imageUrl && (
                    <div className="invite-photo-frame">
                      <img src={familyPlan.imageUrl} alt="Invitation cover" />
                    </div>
                  )}
                  <div className="invite-ornament">• {displayOccasion} Invitation •</div>
                  <div className="invite-title">{familyPlan.title}</div>
                  <p className="text-sm">Hosted with love by <strong>{familyPlan.hostNames}</strong></p>
                  <div className="invite-divider" />
                  <p className="text-sm" style={{ maxWidth: 420, margin: '0 auto', fontStyle: 'italic' }}>
                    “{familyPlan.message}”
                  </p>
                  <div className="invite-divider" />
                  <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                    {familyPlan.date} • {familyPlan.time}
                  </div>
                  <p className="text-xs mt-1">{familyPlan.venue}</p>
                  <div className="invite-ornament mt-4" style={{ marginBottom: 0 }}>
                    Eventora Invites
                  </div>
                </div>

                <div className="flex gap-2 mt-3">
                  <button className="btn btn-gold btn-block" onClick={shareWhatsApp}>
                    <Share2 size={15} /> Share via WhatsApp
                  </button>
                  <button className="btn btn-secondary" onClick={copyInvite}>
                    <Copy size={15} /> Copy
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === 'guests' && (
            <div className="card">
              <h3 className="mb-3">Guest List &amp; RSVP Tracking</h3>
              <form onSubmit={addGuest} className="filter-bar" style={{ boxShadow: 'none' }}>
                <input className="input" style={{ flex: '2 1 200px' }} placeholder="Guest / family name" value={newGuest.name} onChange={(e) => setNewGuest({ ...newGuest, name: e.target.value })} />
                <input className="input" type="number" min={1} style={{ width: 84 }} value={newGuest.count} onChange={(e) => setNewGuest({ ...newGuest, count: e.target.value })} />
                <select className="select filter-select" value={newGuest.relation} onChange={(e) => setNewGuest({ ...newGuest, relation: e.target.value })}>
                  <option>Family</option>
                  <option>Friend</option>
                  <option>Colleague</option>
                  <option>Neighbour</option>
                </select>
                <button type="submit" className="btn btn-primary btn-sm"><Plus size={14} /> Add Guest</button>
              </form>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr><th>Guest / Family</th><th>Relation</th><th>Seats</th><th>RSVP</th><th></th></tr>
                  </thead>
                  <tbody>
                    {familyPlan.guests.map((g) => (
                      <tr key={g.id}>
                        <td><strong>{g.name}</strong></td>
                        <td>{g.relation}</td>
                        <td>{g.count}</td>
                        <td>
                          <button
                            className={`badge ${g.rsvp === 'Confirmed' ? 'badge-success' : g.rsvp === 'Declined' ? 'badge-danger' : 'badge-warning'}`}
                            style={{ cursor: 'pointer' }}
                            onClick={() => cycleRsvp(g.id)}
                          >
                            {g.rsvp}
                          </button>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <button className="btn btn-ghost btn-sm" onClick={() => setFamilyPlan({ ...familyPlan, guests: familyPlan.guests.filter((item) => item.id !== g.id) })}>
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'checklist' && (
            <div className="card">
              <h3 className="mb-3">Celebration Checklist</h3>
              <form onSubmit={addTask} className="flex gap-2 mb-3">
                <input className="input" placeholder="Add a planning task..." value={newTask} onChange={(e) => setNewTask(e.target.value)} />
                <button type="submit" className="btn btn-primary"><Plus size={14} /> Add</button>
              </form>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {familyPlan.checklist.map((item) => (
                  <div key={item.id} className="flex-between" style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: item.done ? 'var(--success-bg)' : 'var(--bg-surface)' }}>
                    <button onClick={() => toggleTask(item.id)} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', flex: 1 }}>
                      <span style={{ width: 20, height: 20, borderRadius: 5, border: item.done ? 'none' : '1.5px solid var(--border-strong)', background: item.done ? 'var(--success)' : '#fff', color: '#fff', display: 'grid', placeItems: 'center' }}>
                        {item.done && <Check size={13} />}
                      </span>
                      <span style={{ textDecoration: item.done ? 'line-through' : 'none', color: item.done ? 'var(--ink-muted)' : 'var(--ink)' }}>{item.text}</span>
                    </button>
                    <button className="btn btn-ghost btn-sm" onClick={() => setFamilyPlan({ ...familyPlan, checklist: familyPlan.checklist.filter((c) => c.id !== item.id) })}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'budget' && (
            <div className="card">
              <h3 className="mb-3">Event Budget Tracker</h3>
              <form onSubmit={addBudgetRow} className="filter-bar" style={{ boxShadow: 'none' }}>
                <input className="input" style={{ flex: '2 1 200px' }} placeholder="Expense category" value={newBudget.category} onChange={(e) => setNewBudget({ ...newBudget, category: e.target.value })} />
                <input className="input" type="number" style={{ width: 130 }} placeholder="Planned (₹)" value={newBudget.planned} onChange={(e) => setNewBudget({ ...newBudget, planned: e.target.value })} />
                <input className="input" type="number" style={{ width: 130 }} placeholder="Spent (₹)" value={newBudget.spent} onChange={(e) => setNewBudget({ ...newBudget, spent: e.target.value })} />
                <button type="submit" className="btn btn-primary btn-sm"><Plus size={14} /> Add</button>
              </form>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr><th>Category</th><th>Planned</th><th>Spent</th><th>Remaining</th><th></th></tr>
                  </thead>
                  <tbody>
                    {familyPlan.budget.map((b) => {
                      const rem = b.planned - b.spent;
                      return (
                        <tr key={b.id}>
                          <td><strong>{b.category}</strong></td>
                          <td>₹{Number(b.planned).toLocaleString('en-IN')}</td>
                          <td>₹{Number(b.spent).toLocaleString('en-IN')}</td>
                          <td><span className={`badge ${rem >= 0 ? 'badge-success' : 'badge-danger'}`}>₹{rem.toLocaleString('en-IN')}</span></td>
                          <td style={{ textAlign: 'right' }}>
                            <button className="btn btn-ghost btn-sm" onClick={() => setFamilyPlan({ ...familyPlan, budget: familyPlan.budget.filter((item) => item.id !== b.id) })}>
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
