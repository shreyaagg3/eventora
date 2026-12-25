import React from 'react';

/**
 * EarthScene — animated "world at work" illustration.
 * The Earth slowly revolves while people emerge from it and drift toward
 * the events waiting on the right. Used by the welcome overlay.
 */
const PEOPLE = [
  { delay: 0, dur: 3.4, drift: 130, rise: 150, cloth: '#c9a863' },
  { delay: 0.5, dur: 3.8, drift: 150, rise: 118, cloth: '#4f9fd8' },
  { delay: 1.0, dur: 3.2, drift: 108, rise: 168, cloth: '#b56576' },
  { delay: 1.5, dur: 4.0, drift: 142, rise: 132, cloth: '#2c7a4b' },
  { delay: 2.0, dur: 3.6, drift: 122, rise: 160, cloth: '#6b4f9e' },
  { delay: 2.5, dur: 3.0, drift: 160, rise: 110, cloth: '#d98e4b' },
];

const EVENTS = ['Fest', 'Family', 'Vendor'];

export default function EarthScene() {
  return (
    <div
      className="earth-scene"
      role="img"
      aria-label="Animated illustration: the Earth revolves while people emerge and find events"
    >
      <div className="earth-scene__earth">
        <div className="earth-scene__globe">
          <div className="earth-scene__continents">
            <span className="earth-scene__continent" />
            <span className="earth-scene__continent" />
            <span className="earth-scene__continent" />
          </div>
        </div>
      </div>

      <div className="earth-scene__people">
        {PEOPLE.map((person, index) => (
          <span
            key={index}
            className="earth-person"
            style={{
              '--delay': `${person.delay}s`,
              '--dur': `${person.dur}s`,
              '--drift': `${person.drift}px`,
              '--rise': `${person.rise}px`,
            }}
          >
            <span className="earth-person__head" />
            <span
              className="earth-person__body"
              style={{ background: person.cloth }}
            />
          </span>
        ))}
      </div>

      <div className="earth-scene__events">
        {EVENTS.map((event, index) => (
          <span
            key={event}
            className="earth-event"
            style={{ animationDelay: `${index * 0.9}s` }}
          >
            {event}
          </span>
        ))}
      </div>
    </div>
  );
}