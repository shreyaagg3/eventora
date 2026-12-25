import React from 'react';
import { X, CheckCircle2, Calendar, MapPin, ShieldCheck } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useEventora } from '../context/EventoraContext';

/**
 * Compact, Zero-Scroll Eventora QR Check-in Pass
 * Always displays Full Name, Attendee ID, Email & Ticket Code clearly!
 */
export default function TicketModal() {
  const { ticketModalReg, setTicketModalReg, navigate, authUser, openAuthModal } = useEventora();
  if (!ticketModalReg) return null;

  return (
    <div className="modal-backdrop" onClick={() => setTicketModalReg(null)}>
      <div className="modal" style={{ maxWidth: 590 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="badge badge-success mb-1">
              <CheckCircle2 size={11} /> Confirmed • Eventora Check-in Pass
            </span>
            <h3 style={{ fontSize: '1.45rem' }}>{ticketModalReg.eventTitle}</h3>
          </div>
          <button className="modal-close" onClick={() => setTicketModalReg(null)}>
            <X size={16} />
          </button>
        </div>

        <div className="modal-body">
          <div className="ticket-split">
            <div className="ticket-qr-box">
              <QRCodeSVG
                value={`EVENTORA|${ticketModalReg.ticketCode}|${ticketModalReg.attendeeId}|${ticketModalReg.attendeeName}`}
                size={132}
                fgColor="#121211"
                bgColor="#ffffff"
              />
              <div className="mono font-semibold text-xs mt-2" style={{ color: 'var(--gold-hover)' }}>
                {ticketModalReg.ticketCode}
              </div>
            </div>

            <div>
              <div className="eyebrow" style={{ marginBottom: 2 }}>Attendee Verified Details</div>
              <p className="text-xs text-muted">Organised by {ticketModalReg.organiser}</p>

              <div className="ticket-field-grid">
                <div>
                  <div className="ticket-field-label">Full Name</div>
                  <div className="ticket-field-val">{ticketModalReg.attendeeName || '—'}</div>
                </div>
                <div>
                  <div className="ticket-field-label">Attendee / Member ID</div>
                  <div className="ticket-field-val mono">{ticketModalReg.attendeeId || '—'}</div>
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <div className="ticket-field-label">Email Address</div>
                  <div className="ticket-field-val">{ticketModalReg.attendeeEmail || '—'}</div>
                </div>
                <div>
                  <div className="ticket-field-label">Date &amp; Time</div>
                  <div className="text-xs font-medium meta-row mt-1">
                    <Calendar size={12} color="#9a7834" /> {ticketModalReg.eventDate}
                  </div>
                </div>
                <div>
                  <div className="ticket-field-label">Venue</div>
                  <div className="text-xs font-medium meta-row mt-1">
                    <MapPin size={12} color="#9a7834" /> {ticketModalReg.city}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted mt-3">
            <ShieldCheck size={13} color="#165c45" />
            <span>Other users can only see your Registration Number ({ticketModalReg.ticketCode}) — your personal details stay private.</span>
          </div>

          <div className="flex gap-2 mt-3">
            <button
              className="btn btn-primary btn-block"
              onClick={() => {
                setTicketModalReg(null);
                if (authUser) navigate('dashboard');
                else openAuthModal('login');
              }}
            >
              {authUser ? 'Open My Dashboard' : 'Sign In to Save in Dashboard'}
            </button>
            <button className="btn btn-secondary" onClick={() => setTicketModalReg(null)}>
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
