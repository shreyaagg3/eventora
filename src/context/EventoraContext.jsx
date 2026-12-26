import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  ROLES,
  OWNER_ACCOUNT,
  INITIAL_EVENTS,
  INITIAL_COLLEGES,
  INITIAL_VENDORS,
  INITIAL_SPONSORSHIPS,
  INITIAL_COLLABORATORS,
  INITIAL_APPLICATIONS,
  INITIAL_ENQUIRIES,
  INITIAL_FAMILY_PLAN,
  INITIAL_CERTIFICATES,
} from '../data/seedData';

const EventoraContext = createContext(null);
const STORAGE_KEY = 'eventora_v2_state';

function encodeDemoPassword(pwd) {
  const safe = String(pwd || '').trim();
  try {
    // Handle Unicode / Hindi / symbols safely without btoa throwing InvalidCharacterError
    const bytes = new TextEncoder().encode(safe);
    let binary = '';
    bytes.forEach((b) => {
      binary += String.fromCharCode(b);
    });
    return btoa(binary);
  } catch {
    return safe;
  }
}

function generateMemberId(roleId = 'student') {
  const prefixMap = {
    student: 'STU',
    college: 'COL',
    family: 'FAM',
    organiser: 'ORG',
    vendor: 'VEN',
    company: 'CMP',
    admin: 'OWN',
  };
  const prefix = prefixMap[roleId] || 'USR';
  const num = Math.floor(1000 + Math.random() * 9000);
  return `EV-${prefix}-${num}`;
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function EventoraProvider({ children }) {
  const saved = loadSavedState();

  const [activePage, setActivePage] = useState('home');
  // Scroll-spy section highlighted in the sticky top navbar while scrolling on Home
  const [activeHomeSection, setActiveHomeSection] = useState('home');

  // REAL LOCAL AUTHENTICATION STATE
  // Visitors start as signed-out guests — NO private registrations are exposed!
  const [accounts, setAccounts] = useState(saved?.accounts || []);
  const [authUser, setAuthUser] = useState(saved?.authUser || null);

  const [events, setEvents] = useState(saved?.events || INITIAL_EVENTS);
  const [colleges, setColleges] = useState(saved?.colleges || INITIAL_COLLEGES);
  const [vendors, setVendors] = useState(saved?.vendors || INITIAL_VENDORS);
  const [sponsorships, setSponsorships] = useState(saved?.sponsorships || INITIAL_SPONSORSHIPS);
  const [collaborators, setCollaborators] = useState(saved?.collaborators || INITIAL_COLLABORATORS);
  const [applications, setApplications] = useState(saved?.applications || INITIAL_APPLICATIONS);
  const [enquiries, setEnquiries] = useState(saved?.enquiries || INITIAL_ENQUIRIES);
  const [familyPlan, setFamilyPlan] = useState(saved?.familyPlan || INITIAL_FAMILY_PLAN);
  const [registrations, setRegistrations] = useState(saved?.registrations || []);
  const [savedEventIds, setSavedEventIds] = useState(saved?.savedEventIds || ['evt-1', 'evt-2']);
  const [followedCollegeIds, setFollowedCollegeIds] = useState(saved?.followedCollegeIds || ['col-1']);
  const [certificates] = useState(INITIAL_CERTIFICATES);
  const [notifications, setNotifications] = useState(
    saved?.notifications || [
      {
        id: 'n1',
        userId: 'system',
        text: 'Welcome to Eventora! Sign up or log in to register and access your private dashboard.',
        time: 'Just now',
      },
    ]
  );

  // Modals & UI feedback
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [ticketModalReg, setTicketModalReg] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalInitialTab, setAuthModalInitialTab] = useState('login');
  const [toast, setToast] = useState(null);

  // Persist to browser localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          accounts,
          authUser,
          events,
          colleges,
          vendors,
          sponsorships,
          collaborators,
          applications,
          enquiries,
          familyPlan,
          registrations,
          savedEventIds,
          followedCollegeIds,
          notifications,
        })
      );
    } catch {
      // Ignore quota limits in demo mode
    }
  }, [
    accounts,
    authUser,
    events,
    colleges,
    vendors,
    sponsorships,
    collaborators,
    applications,
    enquiries,
    familyPlan,
    registrations,
    savedEventIds,
    followedCollegeIds,
    notifications,
  ]);

  const isAuthenticated = Boolean(authUser);
  const isOwner = authUser?.role === 'admin';

  // Convenient user object for display (empty strings for guest so inputs never leak fake info)
  const currentUser = authUser || {
    id: 'guest',
    role: 'guest',
    label: 'Guest',
    memberId: '',
    name: '',
    email: '',
    city: '',
  };

  // STRICT PRIVACY SELECTORS:
  // • Regular users see ONLY their own full registration details.
  // • Colleges / Organisers viewing other users on their events see ONLY the
  //   Registration Number (ticketCode) & Check-in Status — personal details are STRIPPED!
  // • Only Website Owner (admin) sees full details of all registrations.
  const visibleRegistrations = useMemo(() => {
    if (!authUser) return [];
    if (authUser.role === 'admin') return registrations;
    return registrations.filter(
      (r) =>
        r.ownerUserId === authUser.id ||
        r.attendeeEmail.toLowerCase() === authUser.email.toLowerCase()
    );
  }, [authUser, registrations]);

  // Masked view for colleges / organisers / other users:
  // ONLY registration number (ticketCode), eventTitle, date, and checkedIn status!
  const maskedEventRegistrations = useMemo(() => {
    if (!authUser) return [];
    return registrations
      .filter((r) => {
        if (authUser.role === 'admin') return true;
        return events.some((e) => e.id === r.eventId && e.createdById === authUser.id);
      })
      .map((r) => ({
        id: r.id,
        eventId: r.eventId,
        eventTitle: r.eventTitle,
        ticketCode: r.ticketCode,
        checkedIn: r.checkedIn,
        createdAt: r.createdAt,
        // Explicitly omit attendeeName, attendeeEmail, attendeePhone, attendeeId!
      }));
  }, [authUser, registrations, events]);

  const myOwnRegistrations = useMemo(() => {
    if (!authUser) return [];
    return registrations.filter(
      (r) =>
        r.ownerUserId === authUser.id ||
        r.attendeeEmail.toLowerCase() === authUser.email.toLowerCase()
    );
  }, [authUser, registrations]);

  const visibleEnquiries = useMemo(() => {
    if (!authUser) return [];
    if (authUser.role === 'admin') return enquiries;
    return enquiries.filter(
      (q) =>
        q.senderUserId === authUser.id ||
        (q.senderEmail && q.senderEmail.toLowerCase() === authUser.email.toLowerCase())
    );
  }, [authUser, enquiries]);

  const visibleApplications = useMemo(() => {
    if (!authUser) return [];
    if (authUser.role === 'admin') return applications;
    return applications.filter((a) => a.submittedById === authUser.id);
  }, [authUser, applications]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 3400 ? null : prev));
    }, 3600);
  };

  const pushNotification = (text, userId = authUser?.id || 'system') => {
    setNotifications((prev) => [
      { id: `n-${Date.now()}`, userId, text, time: 'Just now' },
      ...prev.slice(0, 19),
    ]);
  };

  const visibleNotifications = useMemo(() => {
    if (!authUser) return notifications.filter((n) => n.userId === 'system').slice(0, 4);
    if (authUser.role === 'admin') return notifications.slice(0, 10);
    return notifications.filter((n) => n.userId === authUser.id || n.userId === 'system').slice(0, 8);
  }, [authUser, notifications]);

  const openAuthModal = (tab = 'login') => {
    setAuthModalInitialTab(tab);
    setAuthModalOpen(true);
  };

  const navigate = (page) => {
    setActivePage(page);
    if (page === 'home') {
      setActiveHomeSection('home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Navigate to a Home section if clicked inside Home, otherwise open the dedicated page
  const navigateOrScroll = (id) => {
    const homeSectionIds = ['home', 'explore', 'students', 'colleges', 'family', 'vendors', 'connect', 'pricing'];
    if (activePage === 'home' && homeSectionIds.includes(id)) {
      const el = document.getElementById(`section-${id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveHomeSection(id);
        return;
      }
    }
    navigate(id);
  };

  // AUTH ACTIONS
  const signUp = ({
    name,
    email,
    password,
    roleId,
    city,
    memberId,
    purposeId,
    idProof,
    idProofType,
    phoneNumber,
  }) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    if (!cleanName || !cleanEmail || !password) {
      return { ok: false, error: 'Please fill in your name, email, and password.' };
    }
    if (cleanEmail === OWNER_ACCOUNT.email.toLowerCase()) {
      return { ok: false, error: 'This email is reserved for the Website Owner.' };
    }
    if (accounts.some((a) => a.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: 'An account with this email already exists. Please Sign In.' };
    }

    const roleMeta = ROLES.find((r) => r.id === roleId) || ROLES[0];

    // Organisers adding events MUST have ID proof + mobile number on file
    const isOrganiser = purposeId === 'college' || purposeId === 'vendor';
    const cleanIdProof = (idProof || '').trim();
    const cleanPhone = (phoneNumber || '').trim();
    if (isOrganiser && (!cleanIdProof || cleanPhone.replace(/\D/g, '').length < 10)) {
      return { ok: false, error: 'ID proof number and a valid 10-digit mobile number are compulsory for organisers.' };
    }

    const newAccount = {
      id: `usr-${Date.now()}`,
      role: roleMeta.id,
      label: roleMeta.label,
      memberId: (memberId || '').trim() || generateMemberId(roleMeta.id),
      name: cleanName,
      email: cleanEmail,
      city: (city || '').trim() || 'India',
      purposeId: purposeId || 'student',
      idProof: isOrganiser ? cleanIdProof : '',
      idProofType: isOrganiser ? idProofType || 'student_id' : '',
      phoneNumber: isOrganiser ? cleanPhone : '',
      verified: isOrganiser ? 'pending' : true,
      passwordHash: encodeDemoPassword(password),
      points: 0,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    const { passwordHash: _removed, ...sessionUser } = newAccount;
    setAccounts((prev) => [...prev, newAccount]);
    setAuthUser(sessionUser);
    setAuthModalOpen(false);
    pushNotification(`Account created as ${roleMeta.label}: ${cleanName} (${newAccount.memberId})`, newAccount.id);
    showToast(`Welcome, ${cleanName}! Your ID is ${newAccount.memberId}`);
    return { ok: true, user: sessionUser };
  };

  const login = ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const hash = encodeDemoPassword(password);

    // Owner login check
    if (cleanEmail === OWNER_ACCOUNT.email.toLowerCase() && hash === OWNER_ACCOUNT.passcodeHash) {
      const { passcodeHash: _removed, ...ownerSession } = OWNER_ACCOUNT;
      setAuthUser(ownerSession);
      setAuthModalOpen(false);
      showToast('Signed in as Website Owner (Full Access)');
      return { ok: true, user: ownerSession };
    }

    const found = accounts.find((a) => a.email.toLowerCase() === cleanEmail);
    if (!found) {
      return {
        ok: false,
        needsSignup: true,
        error: 'No account found with this email yet. Create a free account below!',
      };
    }
    if (found.passwordHash !== hash) {
      return { ok: false, error: 'Incorrect password. Please try again.' };
    }

    // Award 2 points for signing in
    if (found.authUserId && accounts.some((a) => a.id === found.authUserId)) {
      setAccounts((prev) =>
        prev.map((a) => a.id === found.authUserId ? { ...a, points: (a.points || 0) + calculatePointsForLogin() } : a)
      );
      playPointEarnedSound();
    }

    const { passwordHash: _removed, ...sessionUser } = found;
    setAuthUser(sessionUser);
    setAuthModalOpen(false);
    showToast(`Welcome back, ${found.name}!`);
    return { ok: true, user: sessionUser };
  };

  const loginAsOwner = ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    if (
      cleanEmail !== OWNER_ACCOUNT.email.toLowerCase() ||
      encodeDemoPassword(password) !== OWNER_ACCOUNT.passcodeHash
    ) {
      return { ok: false, error: 'Invalid Website Owner email or passcode.' };
    }
    const { passcodeHash: _removed, ...ownerSession } = OWNER_ACCOUNT;
    setAuthUser(ownerSession);
    setAuthModalOpen(false);
    showToast('Owner Console unlocked — you can now view all registrations.');
    navigate('dashboard');
    return { ok: true, user: ownerSession };
  };

  const logout = () => {
    setAuthUser(null);
    showToast('Signed out safely. Private data is now hidden.', 'info');
    if (activePage === 'dashboard') {
      navigate('home');
    }
  };

  // Toggle saved / favourite event
  const toggleSaveEvent = (eventId) => {
    setSavedEventIds((prev) => {
      const exists = prev.includes(eventId);
      showToast(exists ? 'Removed from saved events' : 'Saved to your favourites');
      return exists ? prev.filter((id) => id !== eventId) : [...prev, eventId];
    });
  };

  // Toggle followed college
  const toggleFollowCollege = (collegeId) => {
    setFollowedCollegeIds((prev) => {
      const exists = prev.includes(collegeId);
      showToast(exists ? 'Unfollowed college' : 'Now following college for fest alerts!');
      return exists ? prev.filter((id) => id !== collegeId) : [...prev, collegeId];
    });
  };

  // Register for an event with REQUIRED, properly displayed Name, Email & Attendee ID!
  const registerForEvent = ({ eventId, attendeeName, attendeeEmail, attendeeId, attendeePhone }) => {
    const evt = events.find((e) => e.id === eventId);
    if (!evt) return null;

    const cleanName = String(attendeeName || '').trim();
    const cleanEmail = String(attendeeEmail || '').trim().toLowerCase();
    const cleanId = String(attendeeId || '').trim() || authUser?.memberId || generateMemberId('student');
    const cleanPhone = String(attendeePhone || '').trim();

    if (!cleanName || !cleanEmail) {
      showToast('Please enter both your Full Name and Email Address.', 'info');
      return null;
    }

    const already = registrations.find(
      (r) => r.eventId === eventId && r.attendeeEmail.toLowerCase() === cleanEmail
    );
    if (already) {
      showToast('Already registered — opening your QR ticket pass!', 'info');
      setSelectedEventId(null);
      setTicketModalReg(already);
      return already;
    }

    const code = `EVT-${evt.id.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newReg = {
      id: `reg-${Date.now()}`,
      ownerUserId: authUser?.id || `guest-${cleanEmail}`,
      eventId: evt.id,
      eventTitle: evt.title,
      eventDate: evt.date,
      eventTime: evt.time,
      venue: evt.venue,
      city: evt.city,
      organiser: evt.organiser,
      attendeeId: cleanId,
      attendeeName: cleanName,
      attendeeEmail: cleanEmail,
      attendeePhone: cleanPhone || 'Not provided',
      ticketCode: code,
      checkedIn: false,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setRegistrations((prev) => [newReg, ...prev]);
    setEvents((prev) =>
      prev.map((e) => (e.id === eventId ? { ...e, registeredCount: e.registeredCount + 1 } : e))
    );
    // Award 5 points for registering in an event
    if (authUser) {
      setAccounts((prev) =>
        prev.map((a) => a.id === authUser.id ? { ...a, points: (a.points || 0) + calculatePointsEarned(eventId) } : a)
      );
      playPointEarnedSound();
    }
    pushNotification(`Registration confirmed: ${cleanName} (${cleanId}) for "${evt.title}"`);
    showToast(`Registered! Pass issued for ${cleanName} (${cleanId}).`);
    setSelectedEventId(null);
    setTicketModalReg(newReg);
    return newReg;
  };

  // Toggle attendance check-in (Owner or Event Creator only!)
  const toggleCheckIn = (regId) => {
    const reg = registrations.find((r) => r.id === regId);
    if (!reg) return;
    const isCreator = events.some((e) => e.id === reg.eventId && e.createdById === authUser?.id);
    if (!isOwner && !isCreator) {
      showToast('Only the Website Owner or event organiser can update check-in.', 'info');
      return;
    }
    setRegistrations((prev) =>
      prev.map((r) => (r.id === regId ? { ...r, checkedIn: !r.checkedIn } : r))
    );
    showToast('Attendance status updated');
  };

  // WALLET & POINTS SYSTEM
  // Users earn points for registrations (5 pts), logins (2 pts), publishing events (15 pts), and can redeem points for discounts on paid programs

  const calculatePointsEarned = (eventId) => {
    // Award 5 points for each event registration
    return 5;
  };

  const calculatePointsForLogin = () => {
    // Award 2 points for signing in
    return 2;
  };

  const calculatePointsForPublishing = () => {
    // Award 15 points for publishing an event
    return 15;
  };

  const redeemPointsForDiscount = (originalPrice) => {
    // 1 point = ₹1 discount, max 50% of original price
    const points = authUser?.points || 0;
    const maxDiscount = Math.floor(originalPrice / 2);
    const discount = Math.min(points, maxDiscount);
    const finalPrice = originalPrice - discount;
    return { discount, finalPrice, pointsRemaining: points - discount };
  };

  const getUserPoints = () => {
    return authUser?.points || 0;
  };

  // Sound effects
  const pointSound = new Audio();
  pointSound.src = '/sounds/point-earned.mp3';

  const walletOpenSound = new Audio();
  walletOpenSound.src = '/sounds/wallet-open.mp3';

  const discountSound = new Audio();
  discountSound.src = '/sounds/discount-applied.mp3';

  const playPointEarnedSound = () => {
    if ('Notification' in window && Notification.permission === 'granted') {
      pointSound.currentTime = 0;
      pointSound.play().catch(() => {});
    }
  };

  const playWalletOpenSound = () => {
    if ('Notification' in window && Notification.permission === 'granted') {
      walletOpenSound.currentTime = 0;
      walletOpenSound.play().catch(() => {});
    }
  };

  const playDiscountSound = () => {
    if ('Notification' in window && Notification.permission === 'granted') {
      discountSound.currentTime = 0;
      discountSound.play().catch(() => {});
    }
  };

  // Publish a new event (adds live to Explore Events!)
  const publishEvent = (data) => {
    if (!authUser) {
      openAuthModal('login');
      showToast('Please sign in first to publish an event.', 'info');
      return null;
    }
    const newEvent = {
      id: `evt-${Date.now()}`,
      createdById: authUser.id,
      title: data.title,
      organiser: data.organiser || authUser.name,
      organiserRole: authUser.role,
      collegeId: null,
      category: data.category,
      city: data.city,
      venue: data.venue,
      date: data.date,
      time: data.time || '10:00 AM',
      mode: data.mode || 'Offline',
      isFree: data.isFree,
      price: data.isFree ? 0 : Number(data.price || 0),
      capacity: Number(data.capacity || 300),
      registeredCount: 0,
      verified: authUser.role === 'college' || authUser.role === 'admin',
      featured: false,
      image:
        data.category === 'Hackathon' || data.category === 'Workshop'
          ? '/images/hero-gala.jpg'
          : data.category === 'Family' || data.category === 'Exhibition'
          ? '/images/family-celebration.jpg'
          : '/images/college-fest.jpg',
      description: data.description,
      schedule: [{ time: data.time || '10:00 AM', item: 'Event Opening & Welcome' }],
      tags: [data.isFree ? 'Free Entry' : `₹${data.price}`, data.mode],
      contactEmail: authUser.email,
    };

    setEvents((prev) => [newEvent, ...prev]);
    pushNotification(`New event published: "${newEvent.title}"`);
    // Award 15 points for publishing an event
    if (authUser) {
      setAccounts((prev) =>
        prev.map((a) => a.id === authUser.id ? { ...a, points: (a.points || 0) + calculatePointsForPublishing() } : a)
      );
      playPointEarnedSound();
    }
    showToast('Event published live to Explore Events!');
    return newEvent;
  };

  const addVendor = (data) => {
    const newVendor = {
      id: `ven-${Date.now()}`,
      ownerUserId: authUser?.id || null,
      name: data.name,
      category: data.category,
      city: data.city,
      startingPrice: Number(data.startingPrice || 5000),
      priceUnit: data.priceUnit || '',
      rating: 5.0,
      reviews: 0,
      featured: false,
      verified: false,
      image: '/images/family-celebration.jpg',
      description: data.description,
      services: data.services
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    setVendors((prev) => [newVendor, ...prev]);
    pushNotification(`New vendor listed: ${newVendor.name}`);
    showToast('Your vendor profile is now live in Vendor Hub!');
  };

  const submitEnquiry = (data) => {
    const newEnq = {
      id: `enq-${Date.now()}`,
      senderUserId: authUser?.id || null,
      ...data,
      status: 'new',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setEnquiries((prev) => [newEnq, ...prev]);
    pushNotification(`Enquiry sent to ${data.vendorName}`);
    showToast(`Enquiry sent to ${data.vendorName}!`);
  };

  const postSponsorship = (data) => {
    if (!authUser) {
      openAuthModal('login');
      showToast('Please sign in first to post a sponsorship opportunity.', 'info');
      return;
    }
    const newSpo = {
      id: `spo-${Date.now()}`,
      createdById: authUser.id,
      title: data.title,
      organiser: data.organiser || authUser.name,
      city: data.city,
      category: data.category,
      audience: Number(data.audience || 1000),
      deadline: data.deadline,
      status: 'open',
      description: data.description,
      tiers: [
        {
          name: data.tierName || 'Gold Sponsor',
          amount: Number(data.tierAmount || 50000),
          benefits: data.tierBenefits || 'Stage branding, stall space & digital promotions',
        },
      ],
    };
    setSponsorships((prev) => [newSpo, ...prev]);
    pushNotification(`Sponsorship opportunity posted: ${newSpo.title}`);
    showToast('Sponsorship package published to Eventora Connect!');
  };

  const applySponsorship = (data) => {
    const newApp = {
      id: `app-${Date.now()}`,
      submittedById: authUser?.id || null,
      ...data,
      status: 'pending',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setApplications((prev) => [newApp, ...prev]);
    pushNotification(`Sponsorship proposal sent for "${data.sponsorshipTitle}"`);
    showToast('Proposal submitted! Only you and the organiser/owner can review it.');
  };

  const updateApplicationStatus = (appId, status) => {
    if (!isOwner && authUser?.role !== 'college' && authUser?.role !== 'organiser') return;
    setApplications((prev) => prev.map((a) => (a.id === appId ? { ...a, status } : a)));
    showToast(`Proposal marked as ${status}`);
  };

  const toggleVerifyCollege = (collegeId) => {
    if (!isOwner) return;
    setColleges((prev) =>
      prev.map((c) => (c.id === collegeId ? { ...c, verified: !c.verified } : c))
    );
    showToast('College verification status updated');
  };

  const toggleVerifyVendor = (vendorId) => {
    if (!isOwner) return;
    setVendors((prev) =>
      prev.map((v) => (v.id === vendorId ? { ...v, verified: !v.verified } : v))
    );
    showToast('Vendor verification status updated');
  };

  const addCollaborator = (data) => {
    setCollaborators((prev) => [{ id: `colb-${Date.now()}`, ...data }, ...prev]);
    showToast('Collaboration post added to Eventora Connect!');
  };

  const resetDemoData = () => {
    if (!isOwner) {
      showToast('Only the Website Owner can reset platform demo data.', 'info');
      return;
    }
    localStorage.removeItem(STORAGE_KEY);
    setEvents(INITIAL_EVENTS);
    setColleges(INITIAL_COLLEGES);
    setVendors(INITIAL_VENDORS);
    setSponsorships(INITIAL_SPONSORSHIPS);
    setCollaborators(INITIAL_COLLABORATORS);
    setApplications(INITIAL_APPLICATIONS);
    setEnquiries(INITIAL_ENQUIRIES);
    setFamilyPlan(INITIAL_FAMILY_PLAN);
    setRegistrations([]);
    setSavedEventIds(['evt-1', 'evt-2']);
    setFollowedCollegeIds(['col-1']);
    showToast('Demo data reset to defaults', 'info');
  };

  const selectedEvent = events.find((e) => e.id === selectedEventId) || null;

  return (
    <EventoraContext.Provider
      value={{
        activePage,
        activeHomeSection,
        setActiveHomeSection,
        navigate,
        navigateOrScroll,
        authUser,
        isAuthenticated,
        isOwner,
        currentUser,
        accounts,
        signUp,
        login,
        loginAsOwner,
        logout,
        events,
        colleges,
        vendors,
        sponsorships,
        collaborators,
        applications,
        enquiries,
        familyPlan,
        setFamilyPlan,
        // Privacy-scoped registration selectors!
        visibleRegistrations,
        maskedEventRegistrations,
        myOwnRegistrations,
        visibleEnquiries,
        visibleApplications,
        totalRegistrationCountForOwner: isOwner ? registrations.length : 0,
        savedEventIds,
        followedCollegeIds,
        certificates,
        notifications: visibleNotifications,
        selectedEvent,
        setSelectedEventId,
        ticketModalReg,
        setTicketModalReg,
        authModalOpen,
        setAuthModalOpen,
        authModalInitialTab,
        openAuthModal,
        toast,
        setToast,
        showToast,
        toggleSaveEvent,
        toggleFollowCollege,
        registerForEvent,
        toggleCheckIn,
        publishEvent,
        addVendor,
        submitEnquiry,
        postSponsorship,
        applySponsorship,
        updateApplicationStatus,
        toggleVerifyCollege,
        toggleVerifyVendor,
        addCollaborator,
        resetDemoData,
        // Wallet & points system
        calculatePointsEarned,
        calculatePointsForLogin,
        calculatePointsForPublishing,
        redeemPointsForDiscount,
        getUserPoints,
        playPointEarnedSound,
        playWalletOpenSound,
        playDiscountSound,
      }}
    >
      {children}
    </EventoraContext.Provider>
  );
}

export function useEventora() {
  const ctx = useContext(EventoraContext);
  if (!ctx) throw new Error('useEventora must be used within EventoraProvider');
  return ctx;
}
