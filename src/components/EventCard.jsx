import React from 'react';
import { Calendar, MapPin, Users, Heart, BadgeCheck } from 'lucide-react';
import { useEventora } from '../context/EventoraContext';

export default function EventCard({ event }) {
  const { savedEventIds, toggleSaveEvent, setSelectedEventId } = useEventora();
  const isSaved = savedEventIds.includes(event.id);

  return (
    <article className="event-card">
      <div className="event-card-media">
        <img src={event.image} alt={event.title} />
        <div className="event-card-badges">
          <span className="badge badge-dark">{event.category}</span>
          <span className={`badge ${event.isFree ? 'badge-success' : 'badge-gold'}`}>
            {event.isFree ? 'Free' : `₹${event.price}`}
          </span>
        </div>
        <button
          className={`event-save-btn ${isSaved ? 'saved' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleSaveEvent(event.id);
          }}
          aria-label={isSaved ? 'Unsave event' : 'Save event'}
          title={isSaved ? 'Remove from saved' : 'Save event'}
        >
          <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="event-card-body">
        <div className="flex items-center gap-1 text-xs text-muted">
          <span className="font-medium" style={{ color: 'var(--gold-hover)' }}>
            {event.organiser}
          </span>
          {event.verified && <BadgeCheck size={14} color="#246346" />}
          <span>• {event.mode}</span>
        </div>

        <h3
          style={{ cursor: 'pointer', fontSize: '1.3rem' }}
          onClick={() => setSelectedEventId(event.id)}
        >
          {event.title}
        </h3>

        <div className="event-card-meta">
          <div className="meta-row">
            <Calendar size={14} />
            <span>
              {event.date} • {event.time}
            </span>
          </div>
          <div className="meta-row">
            <MapPin size={14} />
            <span>
              {event.venue}, {event.city}
            </span>
          </div>
          <div className="meta-row">
            <Users size={14} />
            <span>
              {event.registeredCount.toLocaleString('en-IN')} / {event.capacity.toLocaleString('en-IN')} registered
            </span>
          </div>
        </div>

        <div className="event-card-footer">
          <button
            className="btn btn-primary btn-sm btn-block"
            onClick={() => setSelectedEventId(event.id)}
          >
            View Details & Register
          </button>
        </div>
      </div>
    </article>
  );
}
