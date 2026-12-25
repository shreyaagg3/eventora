import React from 'react';
import { RotateCcw, Lock } from 'lucide-react';
import { useEventora } from '../context/EventoraContext';

export default function Footer() {
  const { navigate, isOwner, resetDemoData, openAuthModal } = useEventora();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" onClick={() => navigate('home')}>
              <div className="brand-mark" style={{ borderColor: '#c9a863' }}>E</div>
              <div className="brand-text">
                <span className="brand-name" style={{ color: '#f8f6f2' }}>EVENTORA</span>
                <span className="brand-tagline" style={{ color: '#c9a863' }}>
                  Every Moment, Beautifully Planned.
                </span>
              </div>
            </div>
            <p className="text-xs mt-3" style={{ maxWidth: 320, color: '#afa89c' }}>
              An India-first event ecosystem connecting students, colleges, families, event
              organisers, vendors, sponsors, and companies.
            </p>
            {isOwner ? (
              <button className="btn btn-dark-outline btn-sm mt-3" onClick={resetDemoData}>
                <RotateCcw size={12} /> Reset Demo Data
              </button>
            ) : (
              <button className="btn btn-dark-outline btn-sm mt-3" onClick={() => openAuthModal('owner')}>
                <Lock size={12} /> Owner Login
              </button>
            )}
          </div>

          <div>
            <h4>Platform</h4>
            <button className="footer-link" onClick={() => navigate('explore')}>Explore Events</button>
            <button className="footer-link" onClick={() => navigate('students')}>For Students</button>
            <button className="footer-link" onClick={() => navigate('colleges')}>For Colleges</button>
            <button className="footer-link" onClick={() => navigate('family')}>For Families</button>
            <button className="footer-link" onClick={() => navigate('vendors')}>Vendor Hub</button>
          </div>

          <div>
            <h4>Business</h4>
            <button className="footer-link" onClick={() => navigate('connect')}>Eventora Connect</button>
            <button className="footer-link" onClick={() => navigate('pricing')}>Pricing Plans</button>
            <button className="footer-link" onClick={() => (isOwner ? navigate('dashboard') : openAuthModal('owner'))}>
              Owner Console
            </button>
          </div>

          <div>
            <h4>Company</h4>
            <button className="footer-link" onClick={() => navigate('about')}>About &amp; Vision</button>
            <button className="footer-link" onClick={() => navigate('about')}>Trust &amp; Privacy (DPDP)</button>
            <button className="footer-link" onClick={() => navigate('contact')}>Contact &amp; Support</button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Eventora • Protected Registrations &amp; Role Auth</span>
          <span>Need help? Visit our <button style={{ background: 'none', border: 'none', color: '#c9a863', cursor: 'pointer', textDecoration: 'underline', padding: 0 }} onClick={() => navigate('help')}>Help Center</button></span>
        </div>
      </div>
    </footer>
  );
}
