import React, { useState, useEffect } from 'react';
import { Menu, X, LayoutDashboard, LogIn, LogOut, Shield, Home, Search, GraduationCap, Building2, HeartHandshake, Store, Network, Tag, HelpCircle, ChevronRight } from 'lucide-react';
import { useEventora } from '../context/EventoraContext';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explore', label: 'Explore Events', icon: Search },
  { id: 'students', label: 'Students', icon: GraduationCap },
  { id: 'colleges', label: 'Colleges', icon: Building2 },
  { id: 'family', label: 'Families', icon: HeartHandshake },
  { id: 'vendors', label: 'Vendors', icon: Store },
  { id: 'connect', label: 'Connect', icon: Network },
  { id: 'pricing', label: 'Pricing', icon: Tag },
  { id: 'help', label: 'Help', icon: HelpCircle },
];

export default function Navbar() {
  const {
    activePage,
    activeHomeSection,
    navigate,
    navigateOrScroll,
    authUser,
    isOwner,
    openAuthModal,
    logout,
  } = useEventora();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activePage]);

  const highlightedId = activePage === 'home' ? activeHomeSection : activePage;

  const initials = authUser?.name
    ? authUser.name
        .split(' ')
        .slice(0, 2)
        .map((w) => w[0])
        .join('')
        .toUpperCase()
    : '';

  const handleNav = (id) => {
    navigateOrScroll(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="sidebar-mobile-toggle"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-label="Toggle menu"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="sidebar-brand" onClick={() => handleNav('home')} role="button" tabIndex={0}>
          <div className="brand-mark">E</div>
          <div className="brand-text">
            <span className="brand-name">EVENTORA</span>
            <span className="brand-tagline">Every Moment, Planned</span>
          </div>
        </div>

        {/* Global search bar */}
        <div style={{ padding: '0 12px 12px' }}>
          <div className="field" style={{ position: 'relative' }}>
            <input
              type="text"
              className="input"
              placeholder="Search events, vendors, colleges..."
              style={{ paddingLeft: 32, fontSize: '0.85rem' }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.target.value.trim()) {
                  navigate('explore');
                  setMobileOpen(false);
                }
              }}
            />
            <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-soft)' }} />
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = highlightedId === item.id;
            return (
              <button
                key={item.id}
                className={`sidebar-link ${active ? 'active' : ''}`}
                onClick={() => handleNav(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {active && <ChevronRight size={14} className="sidebar-active-indicator" />}
              </button>
            );
          })}
        </nav>

        {/* Scroll progress */}
        <div className="sidebar-progress">
          <div className="sidebar-progress-bar" style={{ height: `${scrollPct}%` }} />
        </div>

        <div className="sidebar-footer">
          {authUser ? (
            <>
              <button
                className="sidebar-user-chip"
                onClick={() => {
                  navigate('dashboard');
                  setMobileOpen(false);
                }}
                title={`Signed in as ${authUser.name} (${authUser.memberId})`}
              >
                <span className="user-avatar">
                  {isOwner ? <Shield size={12} /> : initials}
                </span>
                <span>{isOwner ? 'Owner' : authUser.name.split(' ')[0]}</span>
              </button>
              <button
                className="btn btn-ghost btn-sm sidebar-logout"
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut size={15} />
              </button>
            </>
          ) : (
            <button
              className="btn btn-secondary btn-sm sidebar-signin"
              onClick={() => {
                openAuthModal('login');
                setMobileOpen(false);
              }}
            >
              <LogIn size={14} />
              <span>Sign In</span>
            </button>
          )}

          <button
            className={`btn btn-sm ${activePage === 'dashboard' ? 'btn-gold' : 'btn-primary'} sidebar-dashboard`}
            onClick={() => (authUser ? navigate('dashboard') : openAuthModal('login'))}
          >
            <LayoutDashboard size={14} />
            <span>Dashboard</span>
          </button>
        </div>
      </aside>
    </>
  );
}
