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
              <button type="submit" className="btn btn-primary btn-block">
                <ShieldCheck size={15} /> Unlock Owner Console
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
