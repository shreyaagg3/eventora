import React from 'react';
import { EventoraProvider, useEventora } from './context/EventoraContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import GlobalSearch from './components/GlobalSearch';
import EventDetailModal from './components/EventDetailModal';
import TicketModal from './components/TicketModal';
import AuthModal from './components/AuthModal';
import Toast from './components/Toast';

import HomePage from './pages/HomePage';
import ExploreEventsPage from './pages/ExploreEventsPage';
import StudentsPage from './pages/StudentsPage';
import CollegesPage from './pages/CollegesPage';
import VendorsPage from './pages/VendorsPage';
import FamilyPlannerPage from './pages/FamilyPlannerPage';
import ConnectPage from './pages/ConnectPage';
import PricingPage from './pages/PricingPage';
import DashboardPage from './pages/DashboardPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import HelpPage from './pages/HelpPage';

function AppShell() {
  const { activePage } = useEventora();

  const renderPage = () => {
    switch (activePage) {
      case 'explore':
        return <ExploreEventsPage />;
      case 'students':
        return <StudentsPage />;
      case 'colleges':
        return <CollegesPage />;
      case 'vendors':
        return <VendorsPage />;
      case 'family':
        return <FamilyPlannerPage />;
      case 'connect':
        return <ConnectPage />;
      case 'pricing':
        return <PricingPage />;
      case 'dashboard':
        return <DashboardPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'help':
        return <HelpPage />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'row' }}>
      <Navbar />
      <div className="app-main">
        <div style={{ padding: '12px 24px', borderBottom: '1px solid var(--gold-border-soft, rgba(201,168,99,0.15))', background: 'var(--bg-card)', display: 'flex', justifyContent: 'flex-end' }}>
          <GlobalSearch />
        </div>
        <main style={{ flex: 1 }}>{renderPage()}</main>
        <Footer />
      </div>

      {/* Global Interactive Modals & Notifications */}
      <EventDetailModal />
      <TicketModal />
      <AuthModal />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <EventoraProvider>
      <AppShell />
    </EventoraProvider>
  );
}
