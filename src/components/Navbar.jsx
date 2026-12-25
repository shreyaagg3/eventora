import React, { useState, useEffect } from 'react';
import { Menu, X, LayoutDashboard, LogIn, LogOut, Shield } from 'lucide-react';
import { useEventora } from '../context/EventoraContext';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'explore', label: 'Explore Events' },
  { id: 'students', label: 'Students' },
  { id: 'colleges', label: 'Colleges' },
  { id: 'family', label: 'Families' },
  { id: 'vendors', label: 'Vendors' },
  { id: 'connect', label: 'Connect' },
  { id: 'pricing', label: 'Pricing' },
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

  // Subtle gold scroll progress bar across the bottom of the sticky header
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

  // On Home page, highlight updates smoothly next-to-next as you scroll down!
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
    <header className="navbar">
      <div className="container nav-inner">
        <div className="brand" onClick={() => navigate('home')} role="button" tabIndex={0}>
          <div className="brand-mark">E</div>
          <div className="brand-text">
            <span className="brand-name">EVENTORA</span>
            <span className="brand-tagline">Every Moment, Planned</span>
          </div>
        </div>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${highlightedId === item.id ? 'active' : ''}`}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          {authUser ? (
            <>
              <button
                className="user-chip"
                onClick={() => navigate('dashboard')}
                title={`Signed in as ${authUser.name} (${authUser.memberId})`}
              >
                <span className="user-avatar">
                  {isOwner ? <Shield size={12} /> : initials}
                </span>
                <span>{isOwner ? 'Owner' : authUser.name.split(' ')[0]}</span>
              </button>
              <button
                className="btn btn-ghost btn-sm"
                onClick={logout}
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut size={15} />
              </button>
            </>
          ) : (
            <button className="btn btn-secondary btn-sm" onClick={() => openAuthModal('login')}>
              <LogIn size={14} />
              <span>Sign In</span>
            </button>
          )}

          <button
            className={`btn btn-sm ${activePage === 'dashboard' ? 'btn-gold' : 'btn-primary'}`}
            onClick={() => (authUser ? navigate('dashboard') : openAuthModal('login'))}
          >
            <LayoutDashboard size={14} />
            <span>Dashboard</span>
          </button>

          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <div className="scroll-progress-track">
        <div className="scroll-progress-bar" style={{ width: `${scrollPct}%` }} />
      </div>

      {mobileOpen && (
        <div className="mobile-menu open">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${highlightedId === item.id ? 'active' : ''}`}
              style={{ textAlign: 'left', padding: '9px 14px' }}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button
            className="nav-link"
            style={{ textAlign: 'left', padding: '9px 14px' }}
            onClick={() => {
              navigate('about');
              setMobileOpen(false);
            }}
          >
            About Us
          </button>
          <button
            className="nav-link"
            style={{ textAlign: 'left', padding: '9px 14px' }}
            onClick={() => {
              navigate('contact');
              setMobileOpen(false);
            }}
          >
            Contact Us
          </button>
        </div>
      )}
    </header>
  );
}
