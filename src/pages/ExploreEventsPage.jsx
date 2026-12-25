import React, { useState, useMemo } from 'react';
import { Search, PlusCircle, Filter } from 'lucide-react';
import { useEventora } from '../context/EventoraContext';
import { EVENT_CATEGORIES, CITIES } from '../data/seedData';
import EventCard from '../components/EventCard';

export default function ExploreEventsPage() {
  const { events, navigate, authUser, openAuthModal } = useEventora();
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('All');
  const [category, setCategory] = useState('All');
  const [priceFilter, setPriceFilter] = useState('All');
  const [modeFilter, setModeFilter] = useState('All');

  const filtered = useMemo(() => {
    return events.filter((e) => {
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.organiser.toLowerCase().includes(q) ||
        e.city.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q);
      const matchCity = city === 'All' || e.city === city;
      const matchCat = category === 'All' || e.category === category;
      const matchPrice =
        priceFilter === 'All' || (priceFilter === 'Free' ? e.isFree : !e.isFree);
      const matchMode = modeFilter === 'All' || e.mode === modeFilter;
      return matchQuery && matchCity && matchCat && matchPrice && matchMode;
    });
  }, [events, query, city, category, priceFilter, modeFilter]);

  const clearFilters = () => {
    setQuery('');
    setCity('All');
    setCategory('All');
    setPriceFilter('All');
    setModeFilter('All');
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container page-hero-flex">
          <div>
            <span className="eyebrow">Event Discovery</span>
            <h1>Explore Events</h1>
            <p>
              Discover nearby and national college fests, hackathons, workshops, exhibitions,
              cultural shows, and family showcases — filter by city, category, price, or mode.
            </p>
          </div>
          <button
            className="btn btn-gold"
            onClick={() => {
              if (!authUser) {
                openAuthModal('login');
                return;
              }
              navigate('colleges');
            }}
          >
            <PlusCircle size={16} /> Publish an Event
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
                placeholder="Search events, colleges, cities..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <select className="select filter-select" value={city} onChange={(e) => setCity(e.target.value)}>
              {CITIES.map((c) => (
                <option key={c} value={c}>{c === 'All' ? 'All Cities' : c}</option>
              ))}
            </select>
            <select className="select filter-select" value={category} onChange={(e) => setCategory(e.target.value)}>
              {EVENT_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>
              ))}
            </select>
            <select className="select filter-select" value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
              <option value="All">Free &amp; Paid</option>
              <option value="Free">Free Only</option>
              <option value="Paid">Paid Only</option>
            </select>
            <select className="select filter-select" value={modeFilter} onChange={(e) => setModeFilter(e.target.value)}>
              <option value="All">All Modes</option>
              <option value="Offline">Offline</option>
              <option value="Online">Online</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <div className="flex-between mb-4">
            <div className="flex items-center gap-2 text-sm text-muted">
              <Filter size={14} /> Showing <strong>{filtered.length}</strong> of {events.length} events
            </div>
            {(query || city !== 'All' || category !== 'All' || priceFilter !== 'All' || modeFilter !== 'All') && (
              <button className="btn btn-ghost btn-sm" onClick={clearFilters}>
                Clear Filters
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="card text-center" style={{ padding: '48px 24px' }}>
              <h3>No matching events found</h3>
              <p className="text-sm mt-2">Try clearing a filter or searching another city.</p>
              <button className="btn btn-secondary mt-4" onClick={clearFilters}>
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid-3">
              {filtered.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
