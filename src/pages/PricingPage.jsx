import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { PRICING_GROUPS } from '../data/seedData';
import { useEventora } from '../context/EventoraContext';

export default function PricingPage() {
  const { showToast, openAuthModal } = useEventora();
  const [selectedGroup, setSelectedGroup] = useState('All');

  const groups =
    selectedGroup === 'All'
      ? PRICING_GROUPS
      : PRICING_GROUPS.filter((g) => g.group === selectedGroup);

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Freemium Membership Model</span>
          <h1>Free for Everyday Users. Built for Business Growth.</h1>
          <p>
            Event discovery, basic profiles, free-event registration, basic family planning, and
            initial vendor listings stay free. Paid plans unlock advanced analytics, featured
            placement, and sponsorship tools.
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="callout mb-6">
            <strong>Pilot Planning Note:</strong> Prices shown below are proposed launch experiments
            from the Eventora Blueprint — not final market rates. Test free accounts first and
            activate paid plans once users see value.
          </div>

          <div className="tabs">
            <button className={`tab-btn ${selectedGroup === 'All' ? 'active' : ''}`} onClick={() => setSelectedGroup('All')}>
              All Plans
            </button>
            {PRICING_GROUPS.map((g) => (
              <button
                key={g.group}
                className={`tab-btn ${selectedGroup === g.group ? 'active' : ''}`}
                onClick={() => setSelectedGroup(g.group)}
              >
                {g.group}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 44 }}>
            {groups.map((group) => (
              <div key={group.group}>
                <div className="mb-4">
                  <h2>{group.group}</h2>
                  <p className="text-sm mt-1">{group.tagline}</p>
                </div>
                <div className={group.plans.length === 2 ? 'grid-2' : 'grid-3'}>
                  {group.plans.map((plan) => (
                    <div
                      key={plan.name}
                      className={plan.highlight ? 'card-gold' : 'card'}
                      style={{ display: 'flex', flexDirection: 'column' }}
                    >
                      <div className="flex-between mb-2">
                        <strong style={{ fontSize: '1.05rem' }}>{plan.name}</strong>
                        {plan.badge && <span className="badge badge-gold">{plan.badge}</span>}
                      </div>
                      <div style={{ margin: '10px 0 18px' }}>
                        <span className="font-display" style={{ fontSize: '2.6rem', fontWeight: 700, color: 'var(--ink)' }}>
                          {plan.price}
                        </span>
                        <span className="text-sm text-muted"> {plan.period}</span>
                      </div>
                      <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-center gap-2 text-sm">
                            <Check size={15} color="#246346" style={{ flexShrink: 0 }} />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                      <button
                        className={`btn mt-auto ${plan.highlight ? 'btn-gold' : 'btn-primary'}`}
                        onClick={() => {
                          if (plan.price === '₹0') {
                            openAuthModal('signup');
                          } else {
                            showToast(`${plan.name} is saved for Phase 5 launch (no payment charged in V1!).`, 'info');
                          }
                        }}
                      >
                        {plan.price === '₹0' ? 'Start Free' : 'Preview Plan (Phase 5)'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
