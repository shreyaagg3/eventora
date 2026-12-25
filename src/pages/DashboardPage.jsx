import React from 'react';
import {
  QrCode,
  CheckCircle2,
  XCircle,
  BadgeCheck,
  Bell,
  Lock,
  ShieldCheck,
  PlusCircle,
  LogIn,
} from 'lucide-react';
import { useEventora } from '../context/EventoraContext';

/**
 * STRICT PRIVACY DASHBOARD
 * • Logged-out visitors: locked screen — NO registrations exposed!
 * • Users (Student / Family / Vendor / Company): see ONLY their own data.
 * • Colleges / Organisers: see ONLY registrations for events they published.
 * • Website Owner (admin): sees ALL registrations across the entire database!
 */
export default function DashboardPage() {
  const {
    authUser,
    isOwner,
    openAuthModal,
    events,
    colleges,
    vendors,
    sponsorships,
    applications,
    updateApplicationStatus,
    enquiries,
    visibleRegistrations,
    maskedEventRegistrations,
    myOwnRegistrations,
    visibleEnquiries,
    visibleApplications,
    totalRegistrationCountForOwner,
    toggleCheckIn,
    setTicketModalReg,
    savedEventIds,
    notifications,
    familyPlan,
    toggleVerifyCollege,
    toggleVerifyVendor,
    navigate,
  } = useEventora();

  // GATE 1: Guests CANNOT see any private dashboard or registrations
  if (!authUser) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: 560 }}>
          <div className="card text-center" style={{ padding: '44px 32px' }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: 'var(--bg-gold-soft)',
                border: '1px solid var(--gold-border)',
                display: 'grid',
                placeItems: 'center',
                margin: '0 auto 14px',
                color: 'var(--gold)',
              }}
            >
              <Lock size={24} />
            </div>
            <h2>Private Dashboard Locked</h2>
            <p className="text-sm mt-2">
              To protect user privacy, registrations are <strong>never shown publicly</strong>. Sign
              in to view your own passes, or unlock the <strong>Website Owner Console</strong> to
              view all platform registrations.
            </p>
            <div className="flex flex-wrap gap-3 mt-6" style={{ justifyContent: 'center' }}>
              <button className="btn btn-primary" onClick={() => openAuthModal('login')}>
                <LogIn size={15} /> Sign In / Sign Up
              </button>
              <button className="btn btn-gold" onClick={() => openAuthModal('owner')}>
                <ShieldCheck size={15} /> Website Owner Login
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const role = authUser.role;

  return (
    <div>
      <section className="page-hero">
        <div className="container page-hero-flex">
          <div>
            <span className="eyebrow">
              {isOwner ? <ShieldCheck size={12} /> : <Lock size={12} />}{' '}
              {isOwner ? 'Website Owner Console • Full Access' : 'Private Authenticated Workspace'}
            </span>
            <h1>{authUser.label} Dashboard</h1>
            <p>
              <strong>{authUser.name}</strong> • ID:{' '}
              <span className="mono font-semibold" style={{ color: 'var(--gold-hover)' }}>
                {authUser.memberId}
              </span>{' '}
              • {authUser.email}
            </p>
          </div>
          {!isOwner && (
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('explore')}>
              Browse Events
            </button>
          )}
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          {/* WEBSITE OWNER / ADMIN — sees ALL registrations in the entire website! */}
          {isOwner && (
            <>
              <div className="grid-4 mb-4">
                <div className="stat-card">
                  <div className="stat-label">All Registrations</div>
                  <div className="stat-value">{totalRegistrationCountForOwner}</div>
                  <div className="text-xs text-muted">Private to Website Owner</div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">Events</div>
                  <div className="stat-value">{events.length}</div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">Vendors</div>
                  <div className="stat-value">{vendors.length}</div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">Proposals</div>
                  <div className="stat-value">{applications.length}</div>
                </div>
              </div>

              <div className="card mb-4">
                <div className="flex-between mb-3">
                  <div>
                    <h3>All Event Registrations (Owner Only)</h3>
                    <p className="text-xs text-muted">Hidden from public visitors and other users.</p>
                  </div>
                  <span className="badge badge-success">
                    <ShieldCheck size={12} /> Protected View
                  </span>
                </div>
                {visibleRegistrations.length === 0 ? (
                  <p className="text-sm">No registrations submitted yet.</p>
                ) : (
                  <div className="table-wrap">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Attendee Name</th>
                          <th>Member ID</th>
                          <th>Email / Phone</th>
                          <th>Event</th>
                          <th>Ticket Code</th>
                          <th>Check-in</th>
                        </tr>
                      </thead>
                      <tbody>
                        {visibleRegistrations.map((r) => (
                          <tr key={r.id}>
                            <td><strong>{r.attendeeName}</strong></td>
                            <td className="mono text-xs">{r.attendeeId}</td>
                            <td>
                              <div className="text-xs">{r.attendeeEmail}</div>
                              <div className="text-xs text-muted">{r.attendeePhone}</div>
                            </td>
                            <td>{r.eventTitle}</td>
                            <td className="mono text-xs">{r.ticketCode}</td>
                            <td>
                              <button
                                className={`btn btn-sm ${r.checkedIn ? 'btn-secondary' : 'btn-gold'}`}
                                onClick={() => toggleCheckIn(r.id)}
                              >
                                <CheckCircle2 size={13} />
                                {r.checkedIn ? 'Checked In' : 'Mark In'}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="grid-2 mb-4">
                <div className="card">
                  <h3 className="mb-3">College Verification</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {colleges.map((c) => (
                      <div key={c.id} className="flex-between" style={{ padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 10 }}>
                        <div>
                          <strong className="text-sm">{c.name}</strong>
                          <div className="text-xs text-muted">{c.domain}</div>
                        </div>
                        <button
                          className={`btn btn-sm ${c.verified ? 'btn-secondary' : 'btn-gold'}`}
                          onClick={() => toggleVerifyCollege(c.id)}
                        >
                          <BadgeCheck size={13} /> {c.verified ? 'Verified' : 'Verify'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card">
                  <h3 className="mb-3">Vendor Verification</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {vendors.map((v) => (
                      <div key={v.id} className="flex-between" style={{ padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 10 }}>
                        <div>
                          <strong className="text-sm">{v.name}</strong>
                          <div className="text-xs text-muted">{v.category} • {v.city}</div>
                        </div>
                        <button
                          className={`btn btn-sm ${v.verified ? 'btn-secondary' : 'btn-gold'}`}
                          onClick={() => toggleVerifyVendor(v.id)}
                        >
                          <BadgeCheck size={13} /> {v.verified ? 'Verified' : 'Verify'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="card mb-4">
                <h3 className="mb-3">Incoming Sponsorship Proposals ({applications.length})</h3>
                <div className="table-wrap">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Company</th>
                        <th>Opportunity</th>
                        <th>Offer</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {applications.map((a) => (
                        <tr key={a.id}>
                          <td><strong>{a.companyName}</strong></td>
                          <td>{a.sponsorshipTitle}</td>
                          <td>₹{Number(a.amount).toLocaleString('en-IN')}</td>
                          <td><span className={`badge ${a.status === 'accepted' ? 'badge-success' : a.status === 'rejected' ? 'badge-danger' : 'badge-warning'}`}>{a.status}</span></td>
                          <td>
                            <div className="flex gap-2">
                              <button className="btn btn-sm btn-secondary" onClick={() => updateApplicationStatus(a.id, 'accepted')}><CheckCircle2 size={12} /> Accept</button>
                              <button className="btn btn-sm btn-danger" onClick={() => updateApplicationStatus(a.id, 'rejected')}><XCircle size={12} /> Reject</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* REGULAR MEMBER — ONLY sees their OWN registrations! */}
          {!isOwner && (
            <>
              <div className="grid-3 mb-4">
                <div className="stat-card">
                  <div className="stat-label">My Registrations</div>
                  <div className="stat-value">{myOwnRegistrations.length}</div>
                  <div className="text-xs text-muted">Private to your account</div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">Saved Events</div>
                  <div className="stat-value">{savedEventIds.length}</div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">My Member ID</div>
                  <div className="stat-value mono" style={{ fontSize: '1.35rem', marginTop: 10 }}>
                    {authUser.memberId}
                  </div>
                </div>
              </div>

              <div className="card mb-4">
                <div className="flex-between mb-3">
                  <h3>My Event Passes &amp; Registrations</h3>
                  <button className="btn btn-gold btn-sm" onClick={() => navigate('explore')}>
                    <PlusCircle size={13} /> Register for Event
                  </button>
                </div>
                {myOwnRegistrations.length === 0 ? (
                  <p className="text-sm">You haven’t registered for any events yet.</p>
                ) : (
                  <div className="table-wrap">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Member ID</th>
                          <th>Event</th>
                          <th>Ticket Code</th>
                          <th>Pass</th>
                        </tr>
                      </thead>
                      <tbody>
                        {myOwnRegistrations.map((r) => (
                          <tr key={r.id}>
                            <td><strong>{r.attendeeName}</strong></td>
                            <td className="mono text-xs">{r.attendeeId}</td>
                            <td>{r.eventTitle}</td>
                            <td className="mono text-xs">{r.ticketCode}</td>
                            <td>
                              <button className="btn btn-primary btn-sm" onClick={() => setTicketModalReg(r)}>
                                <QrCode size={13} /> Show QR
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {(role === 'college' || role === 'organiser') && (
                <div className="card mb-4">
                  <div className="flex-between mb-2">
                    <h3>Event Registration Numbers (Privacy Protected)</h3>
                    <span className="badge badge-success">
                      <ShieldCheck size={11} /> Personal Details Hidden
                    </span>
                  </div>
                  <p className="text-xs text-muted mb-3">
                    To protect attendee privacy, <strong>only the Registration Number</strong> is
                    visible to other users. Personal Name, Email &amp; Phone are hidden.
                  </p>
                  {maskedEventRegistrations.length === 0 ? (
                    <p className="text-sm">Publish an event in Colleges to track registration numbers here.</p>
                  ) : (
                    <div className="table-wrap">
                      <table className="table">
                        <thead>
                          <tr>
                            <th>Registration Number</th>
                            <th>Event</th>
                            <th>Registered On</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {maskedEventRegistrations.map((r) => (
                            <tr key={r.id}>
                              <td className="mono font-semibold" style={{ color: 'var(--gold-hover)' }}>
                                {r.ticketCode}
                              </td>
                              <td>{r.eventTitle}</td>
                              <td className="text-xs">{r.createdAt}</td>
                              <td>
                                <span className={`badge ${r.checkedIn ? 'badge-success' : 'badge-gold'}`}>
                                  {r.checkedIn ? 'Checked In' : 'Confirmed'}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {role === 'family' && (
                <div className="card mb-4 flex-between flex-wrap">
                  <div>
                    <span className="badge badge-gold mb-1">{familyPlan.occasion}</span>
                    <h3>{familyPlan.title}</h3>
                    <p className="text-xs text-muted">{familyPlan.date} • {familyPlan.venue}</p>
                  </div>
                  <button className="btn btn-gold btn-sm" onClick={() => navigate('family')}>
                    Open Family Planner
                  </button>
                </div>
              )}

              {role === 'vendor' && (
                <div className="card mb-4">
                  <h3 className="mb-3">My Vendor Enquiries ({visibleEnquiries.length})</h3>
                  {visibleEnquiries.length === 0 ? (
                    <p className="text-sm">No enquiries linked to your account yet.</p>
                  ) : (
                    <div className="table-wrap">
                      <table className="table">
                        <thead><tr><th>Vendor</th><th>Event</th><th>Budget</th><th>Date</th></tr></thead>
                        <tbody>
                          {visibleEnquiries.map((q) => (
                            <tr key={q.id}>
                              <td><strong>{q.vendorName}</strong></td>
                              <td>{q.eventType}</td>
                              <td>₹{Number(q.budget || 0).toLocaleString('en-IN')}</td>
                              <td>{q.eventDate}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {role === 'company' && (
                <div className="card mb-4 flex-between flex-wrap">
                  <div>
                    <h3>{sponsorships.length} Open Sponsorship Opportunities</h3>
                    <p className="text-xs text-muted">{visibleApplications.length} proposal(s) submitted from your account.</p>
                  </div>
                  <button className="btn btn-gold btn-sm" onClick={() => navigate('connect')}>
                    Browse Opportunities
                  </button>
                </div>
              )}
            </>
          )}

          {/* Notifications */}
          <div className="card">
            <div className="flex items-center gap-2 mb-2">
              <Bell size={16} color="#9a7834" />
              <h3 style={{ fontSize: '1.15rem' }}>Recent Activity</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {notifications.slice(0, 5).map((n) => (
                <div key={n.id} className="flex-between text-xs" style={{ padding: '7px 10px', background: 'var(--bg)', borderRadius: 8 }}>
                  <span>{n.text}</span>
                  <span className="text-muted">{n.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
