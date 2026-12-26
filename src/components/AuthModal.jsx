import React, { useState, useEffect } from 'react';
import {
  X,
  Lock,
  UserPlus,
  LogIn,
  ShieldCheck,
  ArrowRight,
  MapPin,
  IdCard,
  Phone,
  GraduationCap,
  Building2,
  HeartHandshake,
  Store,
} from 'lucide-react';
import { useEventora } from '../context/EventoraContext';
import { ROLES, OWNER_ACCOUNT } from '../data/seedData';

const PURPOSE_OPTIONS = [
  { id: 'student', label: 'Student', icon: GraduationCap, description: 'Looking for events to attend' },
  { id: 'college', label: 'College / Organiser', icon: Building2, description: 'Hosting or managing events' },
  { id: 'family', label: 'Family', icon: HeartHandshake, description: 'Planning family celebrations' },
  { id: 'vendor', label: 'Vendor / Company', icon: Store, description: 'Listing products or sponsoring' },
];

export default function AuthModal() {
  const {
    authModalOpen,
    setAuthModalOpen,
    authModalInitialTab,
    login,
    signUp,
    loginAsOwner,
    navigate,
    authUser,
    getUserPoints,
    calculatePointsForLogin,
    calculatePointsForPublishing,
    redeemPointsForDiscount,
    playDiscountSound,
    showToast,
  } = useEventora();

  const [tab, setTab] = useState(authModalInitialTab || 'login');
  const [error, setError] = useState('');
  const [suggestSignup, setSuggestSignup] = useState(false);

  // Sign In fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Sign Up fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [roleId, setRoleId] = useState('student');
  const [purposeId, setPurposeId] = useState('student');
  const [idProof, setIdProof] = useState('');
  const [idProofType, setIdProofType] = useState('student_id');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [memberId, setMemberId] = useState('');
  const [city, setCity] = useState('');

  // Owner login fields
  const [ownerEmail, setOwnerEmail] = useState(OWNER_ACCOUNT.email);
  const [ownerPass, setOwnerPass] = useState('');

  useEffect(() => {
    if (authModalOpen) {
      setTab(authModalInitialTab || 'login');
      setError('');
      setSuggestSignup(false);
    }
  }, [authModalOpen, authModalInitialTab]);

  if (!authModalOpen) return null;

  const requestPermissions = async () => {
    // Ask for notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      try {
        await Notification.requestPermission();
      } catch (err) {
        console.warn('Notification permission request failed', err);
      }
    }
    // Ask for geolocation permission
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          localStorage.setItem('eventora_location', JSON.stringify({ lat: pos.coords.latitude, lng: pos.coords.longitude }));
        },
        (err) => {
          console.warn('Geolocation permission denied or failed', err);
        }
      );
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuggestSignup(false);
    await requestPermissions();
    const res = login({ email: loginEmail, password: loginPassword });
    if (!res.ok) {
      setError(res.error);
      if (res.needsSignup) setSuggestSignup(true);
    } else {
      navigate('dashboard');
    }
  };

  // One-click switch from Sign In -> Sign Up preserving email & password!
  const jumpToSignUpWithEmail = () => {
    setEmail(loginEmail);
    setPassword(loginPassword);
    setError('');
    setSuggestSignup(false);
    setTab('signup');
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError('');
    await requestPermissions();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim()) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters long.');
      return;
    }
    if (purposeId === 'college' || purposeId === 'vendor') {
      if (!idProof.trim()) {
        setError('ID proof number is compulsory to organise events.');
        return;
      }
      if (!phoneNumber.trim() || phoneNumber.replace(/\D/g, '').length < 10) {
        setError('A valid 10-digit mobile number is compulsory to organise events.');
        return;
      }
    }
    const res = signUp({
      name,
      email,
      password,
      roleId,
      city,
      memberId,
      purposeId,
      idProof: (purposeId === 'college' || purposeId === 'vendor') ? idProof : '',
      idProofType: (purposeId === 'college' || purposeId === 'vendor') ? idProofType : '',
      phoneNumber: (purposeId === 'college' || purposeId === 'vendor') ? phoneNumber : '',
    });
    if (!res.ok) setError(res.error);
    else navigate('dashboard');
  };

  const handleOwnerLogin = (e) => {
    e.preventDefault();
    setError('');
    const res = loginAsOwner({ email: ownerEmail, password: ownerPass });
    if (!res.ok) setError(res.error);
  };

  return (
    <div className="modal-backdrop" onClick={() => setAuthModalOpen(false)}>
      <div className="modal" style={{ maxWidth: 510 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="eyebrow" style={{ marginBottom: 2 }}>
              <Lock size={11} /> Account &amp; Privacy
            </span>
            <h3 style={{ fontSize: '1.5rem' }}>
              {tab === 'login'
                ? 'Sign In to Eventora'
                : tab === 'signup'
                ? 'Create Free Account'
                : 'Website Owner Login'}
            </h3>
          </div>
          <button className="modal-close" onClick={() => setAuthModalOpen(false)}>
            <X size={16} />
          </button>
        </div>

        <div className="modal-body">
          <div className="tabs mb-3" style={{ width: '100%', justifyContent: 'space-between' }}>
            <button
              type="button"
              className={`tab-btn ${tab === 'login' ? 'active' : ''}`}
              style={{ flex: 1, justifyContent: 'center' }}
              onClick={() => { setTab('login'); setError(''); setSuggestSignup(false); }}
            >
              <LogIn size={13} /> Sign In
            </button>
            <button
              type="button"
              className={`tab-btn ${tab === 'signup' ? 'active' : ''}`}
              style={{ flex: 1, justifyContent: 'center' }}
              onClick={() => { setTab('signup'); setError(''); setSuggestSignup(false); }}
            >
              <UserPlus size={13} /> Sign Up
            </button>
            <button
              type="button"
              className={`tab-btn ${tab === 'owner' ? 'active' : ''}`}
              style={{ flex: 1, justifyContent: 'center' }}
              onClick={() => { setTab('owner'); setError(''); setSuggestSignup(false); }}
            >
              <ShieldCheck size={13} /> Owner
            </button>
          </div>

          {error && (
            <div className="error-banner mb-3">
              <div>{error}</div>
              {suggestSignup && (
                <button
                  type="button"
                  className="btn btn-gold btn-sm mt-2"
                  onClick={jumpToSignUpWithEmail}
                >
                  Create Account with this email <ArrowRight size={13} />
                </button>
              )}
            </div>
          )}

          {tab === 'login' && (
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="field">
                <label>Email Address</label>
                <input
                  className="input"
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
              <div className="field">
                <label>Password</label>
                <input
                  className="input"
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter your password"
                />
              </div>
              <div className="field">
                <label style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>Or continue with</label>
                <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                  <button className="btn btn-outline btn-social" title="Sign in with Google">
                    <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.54 2.72l-7.53 6.53a5.967 5.967 0 0 0 .7 3.77l7.86 1.7a1.378 1.378 0 0 0 1.75-1.05l-1.73-6.28a5.987 5.987 0 0 0-4.78-.15l-5.64 3.16c-.45 0-.66-.15-.78-.42l3.12-7.18c.26-1.36-1.01-2.58-2.52-3.33z"/>
                      <path d="M12 5.37l-2.08-.65A4.982 4.982 0 0 0 7.5 5.27 4.982 4.982 0 0 0 2.87 10.74l4.42 3.08a4.976 4.976 0 0 0 1.06 3.88l1.51 2.32a4.977 4.977 0 0 0 3.13.97l4.84-1.58a4.977 4.977 0 0 0 3.07-1.55l-.95-4.87a4.976 4.976 0 0 0-1.13-3.51z" />
                    </svg>
                  </button>
                  <button className="btn btn-outline btn-social" title="Sign in with Microsoft">
                    <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18 11H6v10h12V11zM6 13H3V6h15v7H13zM6 6h3V3H6v3zM13 3h3v3h-3V3zM13 13h3v3h-3z"/>
                    </svg>
                  </button>
                  <button className="btn btn-outline btn-social" title="Sign in with GitHub">
                    <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.295-1.552 3.3-1.23 3.3-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                    </svg>
                  </button>
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-block mt-1">
                Sign In
              </button>
              <div className="callout text-xs text-center">
                First time on Eventora?{' '}
                <button
                  type="button"
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--gold-hover)',
                    fontWeight: 700,
                    cursor: 'pointer',
                    padding: 0,
                    textDecoration: 'underline',
                  }}
                  onClick={jumpToSignUpWithEmail}
                >
                  Click Sign Up to create your free account
                </button>
              </div>
            </form>
          )}

          {tab === 'signup' && (
            <form onSubmit={handleSignUp} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {/* Purpose of use */}
              <div className="field">
                <label>What is your purpose on Eventora? *</label>
                <div className="purpose-grid">
                  {PURPOSE_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        className={`purpose-option ${purposeId === opt.id ? 'active' : ''}`}
                        onClick={() => setPurposeId(opt.id)}
                      >
                        <Icon size={18} />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ID proof + mobile number compulsory for organisers/adding events */}
              {(purposeId === 'college' || purposeId === 'vendor') && (
                <div className="id-proof-box">
                  <div className="id-proof-head">
                    <ShieldCheck size={15} />
                    <strong>Identity verification required</strong>
                  </div>
                  <p className="text-xs text-muted">
                    To host events or add functions, ID proof and a mobile number are compulsory.
                  </p>
                  <div className="form-grid">
                    <div className="field">
                      <label>ID Proof Type *</label>
                      <select
                        className="select"
                        value={idProofType}
                        onChange={(e) => setIdProofType(e.target.value)}
                      >
                        <option value="student_id">Student ID Card</option>
                        <option value="aadhaar">Aadhaar Card</option>
                        <option value="pan">PAN Card</option>
                        <option value="driving">Driving Licence</option>
                        <option value="passport">Passport</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="field">
                      <label>ID Proof Number *</label>
                      <input
                        className="input"
                        required
                        value={idProof}
                        onChange={(e) => setIdProof(e.target.value)}
                        placeholder="Enter ID number"
                      />
                    </div>
                    <div className="field">
                      <label>Mobile Number *</label>
                      <input
                        className="input"
                        type="tel"
                        required
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="10-digit mobile number"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="form-grid">
                <div className="field">
                  <label>Full Name *</label>
                  <input
                    className="input"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                  />
                </div>
                <div className="field">
                  <label>Account Type *</label>
                  <select className="select" value={roleId} onChange={(e) => setRoleId(e.target.value)}>
                    {ROLES.map((r) => (
                      <option key={r.id} value={r.id}>{r.label}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-grid">
                <div className="field">
                  <label>Email Address *</label>
                  <input
                    className="input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                  />
                </div>
                <div className="field">
                  <label>Password * (min 4 chars)</label>
                  <input
                    className="input"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Choose a password"
                  />
                </div>
              </div>
              <div className="form-grid">
                <div className="field">
                  <label>College / Member ID (Optional)</label>
                  <input
                    className="input"
                    value={memberId}
                    onChange={(e) => setMemberId(e.target.value)}
                    placeholder="Auto-generated if blank"
                  />
                </div>
                <div className="field">
                  <label>City</label>
                  <input
                    className="input"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Jaipur"
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-gold btn-block mt-1">
                <UserPlus size={15} /> Create Account &amp; Sign In
              </button>
              <p className="text-xs text-muted text-center">
                Your personal details stay private — other users can only see a Registration Number.
              </p>
            </form>
          )}

          {tab === 'owner' && (
            <form onSubmit={handleOwnerLogin} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="callout text-xs">
                <strong>Owner Console Only:</strong> Only the Website Owner can view full user
                registration details, verify colleges/vendors, and manage the database.
              </div>
              <div className="field">
                <label>Owner Email</label>
                <input
                  className="input"
                  type="email"
                  required
                  value={ownerEmail}
                  onChange={(e) => setOwnerEmail(e.target.value)}
                />
              </div>
              <div className="field">
                <label>Owner Passcode</label>
                <input
                  className="input"
                  type="password"
                  required
                  value={ownerPass}
                  onChange={(e) => setOwnerPass(e.target.value)}
                  placeholder="Enter owner passcode"
                />
              </div>
              <div className="field">
                <label>Owner Points Balance</label>
                <input
                  className="input"
                  readOnly
                  value={getUserPoints()}
                  style={{ background: 'var(--bg-gold-soft)', borderColor: 'var(--gold-border)' }}
                />
                <small className="text-muted">Points for published events & registrations</small>
              </div>
              <button type="submit" className="btn btn-primary btn-block">
                <ShieldCheck size={15} /> Unlock Owner Console
              </button>
            </form>
          )}

          {/* Wallet points display at bottom of modal */}
          {authUser && (
            <div className="wallet-display" style={{
              marginTop: '16px',
              padding: '12px',
              background: 'linear-gradient(135deg, var(--bg-gold-soft), var(--bg-card))',
              border: '1px solid var(--gold-border)',
              borderRadius: '8px',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--gold)' }}>
                {getUserPoints()} Points
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--ink-muted)', marginTop: '4px' }}>
                Earned from: registrations, logins, event publishing
              </div>
              <div style={{ marginTop: '8px' }}>
                <button
                  onClick={() => {
                    const discount = redeemPointsForDiscount(100); // example ₹100 price
                    setTimeout(() => {
                      playDiscountSound();
                      showToast(`Redeemed ${discount.pointsRemaining >= 0 ? discount.discount : discount.points} points for ₹${discount.discount} discount!`);
                    }, 100);
                  }}
                  className="btn btn-gold btn-sm"
                  style={{
                    background: 'var(--gold)',
                    borderColor: 'var(--gold-border)',
                    color: 'var(--ink)',
                    fontWeight: 600,
                    padding: '6px 12px',
                  }}
                >
                  Redeem Points
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
