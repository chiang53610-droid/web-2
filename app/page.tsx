"use client";

import { useEffect, useState } from "react";

type IconName = "plane" | "clock" | "gate" | "bag" | "weather" | "check" | "arrow" | "menu" | "bolt" | "people" | "globe" | "shield" | "warning";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    plane: <path d="M21.2 15.1 13 11.4V5.1c0-1.1-.4-3.1-1-3.1s-1 2-1 3.1v6.3l-8.2 3.7v1.7l8.2-1.5v4.4l-2.5 1.7V23l3.5-.8 3.5.8v-1.6L13 19.7v-4.4l8.2 1.5v-1.7Z" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    gate: <><path d="M5 21V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v17" /><path d="M9 6h6v8H9zM3 21h18M15 17h.01" /></>,
    bag: <><rect x="5" y="7" width="14" height="14" rx="2" /><path d="M9 7V5a3 3 0 0 1 6 0v2M9 11v6M15 11v6" /></>,
    weather: <><path d="M17.5 18H7a4 4 0 1 1 1.3-7.8A5.5 5.5 0 0 1 19 12a3 3 0 0 1-1.5 6Z" /><path d="M14.5 4.5 16 3m2.5 4H21" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    menu: <path d="M4 8h16M4 16h16" />,
    bolt: <path d="m13 2-8 12h7l-1 8 8-12h-7l1-8Z" />,
    people: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>,
    warning: <><path d="M10.3 3.5 2.5 18a2 2 0 0 0 1.8 3h15.4a2 2 0 0 0 1.8-3L13.7 3.5a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4M12 17h.01" /></>,
  };

  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={name === "plane" ? "currentColor" : "none"} stroke="currentColor" strokeWidth={name === "plane" ? 0 : 1.8} strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

const stages = [
  {
    name: "Before takeoff",
    eyebrow: "You’re ahead",
    title: "Everything settled before you leave.",
    description: "Check-in, aircraft location, forecast and gate details arrive in one calm timeline—without digging through five different apps.",
    status: "On time",
    accent: "#54c58f",
    rows: [["Check-in", "Open now", "check"], ["Inbound aircraft", "Arrives 4:42 PM", "plane"], ["Weather at JFK", "21° · Clear", "weather"]],
  },
  {
    name: "At the airport",
    eyebrow: "Live at the airport",
    title: "The right detail at exactly the right moment.",
    description: "A glanceable live view keeps gate, boarding, taxi time and disruptions in sync as your day changes around you.",
    status: "Boarding soon",
    accent: "#f6b64a",
    rows: [["Boarding", "5:10 PM", "clock"], ["Terminal 7", "Gate 12", "gate"], ["Walk to gate", "8 minutes", "arrow"]],
  },
  {
    name: "After landing",
    eyebrow: "Welcome to New York",
    title: "Arrival information, before the seatbelt sign.",
    description: "Know your terminal, connection time, local weather and baggage belt while everyone else is still waiting for the announcement.",
    status: "Landed 12m early",
    accent: "#4d8dff",
    rows: [["Baggage claim", "Belt 6", "bag"], ["Local time", "8:42 PM", "clock"], ["Weather", "19° · Clear", "weather"]],
  },
] as const;

function Brand() {
  return <a className="brand" href="#top" aria-label="Northstar home"><span className="brand-mark"><Icon name="plane" size={17} /></span><span>NORTHSTAR</span></a>;
}

function Phone({ stage }: { stage: (typeof stages)[number] }) {
  return (
    <div className="phone-shell" aria-label={`${stage.name} app preview`}>
      <div className="phone-screen">
        <div className="status-bar"><span>9:41</span><span>● ● ▰</span></div>
        <div className="app-topbar"><span className="round-button">‹</span><span className="app-title">Your Flight</span><span className="round-button">•••</span></div>
        <div className="route-card">
          <div className="route-head"><span className="airline-badge">UA</span><span>United 128</span><b style={{ color: stage.accent }}>{stage.status}</b></div>
          <div className="route-airports">
            <div><strong>SFO</strong><span>San Francisco</span></div>
            <div className="route-line"><span className="plane-dot"><Icon name="plane" size={13} /></span></div>
            <div><strong>JFK</strong><span>New York</span></div>
          </div>
          <div className="route-times"><div><strong>4:55 PM</strong><span>Terminal 3 · F12</span></div><div><strong>1:24 AM</strong><span>Terminal 7 · 12</span></div></div>
        </div>
        <p className="app-section-title">WHAT YOU NEED NOW</p>
        <div className="detail-list">
          {stage.rows.map(([label, value, icon]) => (
            <div className="detail-row" key={label}>
              <span className="detail-icon"><Icon name={icon as IconName} size={16} /></span>
              <span><small>{label}</small><strong>{value}</strong></span><span className="chevron">›</span>
            </div>
          ))}
        </div>
        <div className="mini-map"><span className="map-city city-a">SFO</span><span className="map-city city-b">JFK</span><span className="map-route" /><span className="map-plane"><Icon name="plane" size={15} /></span></div>
        <div className="home-indicator" />
      </div>
    </div>
  );
}

function Notice({ className, title, detail, icon }: { className: string; title: string; detail: string; icon: IconName }) {
  return <div className={`floating-notice ${className}`}><span className="notice-icon"><Icon name={icon} size={18} /></span><span><b>{title}</b><small>{detail}</small></span><time>now</time></div>;
}

export default function Home() {
  const [stageIndex, setStageIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setStageIndex((current) => (current + 1) % stages.length), 6000);
    return () => window.clearInterval(id);
  }, []);

  const stage = stages[stageIndex];
  return (
    <main id="top">
      <div className="announcement"><span className="live-dot" />Airport Pulse is live<span className="announcement-arrow">→</span></div>
      <header className="site-header">
        <Brand />
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation"><a href="#experience">Experience</a><a href="#intelligence">Intelligence</a><a href="#passport">Passport</a><a href="#stories">Stories</a></nav>
        <a className="header-cta" href="#download">Get the app <span>↗</span></a>
        <button className="menu-button" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Icon name="menu" size={22} /></button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="kicker">A calmer way to fly</p>
          <h1>Know what’s next.<br /><span>Before everyone else.</span></h1>
          <p className="hero-description">Live flight truth, faster alerts, and clear delay forecasts—designed so travel feels certain again.</p>
          <div className="hero-actions"><a className="primary-button" href="#download"><span className="button-plane"><Icon name="plane" size={18} /></span>Download for iPhone</a><a className="text-button" href="#experience">See how it works <Icon name="arrow" size={16} /></a></div>
          <div className="award-row"><div className="award"><span className="award-symbol">✦</span><span><b>DESIGN AWARD</b><small>Interaction winner</small></span></div><div className="award"><span className="award-symbol">◉</span><span><b>APP OF THE YEAR</b><small>Editor’s finalist</small></span></div></div>
        </div>
        <div className="hero-product">
          <div className="radar radar-one" /><div className="radar radar-two" />
          <Notice className="notice-one" icon="gate" title="Gate changed" detail="Terminal 7 · Gate 12" />
          <Notice className="notice-two" icon="plane" title="Aircraft departed" detail="Arriving in 42 minutes" />
          <Notice className="notice-three" icon="bag" title="Baggage claim" detail="Assigned to Belt 6" />
          <div className="hero-phone-wrap"><Phone stage={stages[0]} /></div>
          <div className="status-pill"><span /><b>SFO → JFK</b><small>On time</small></div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Press quotes"><p>“The travel app that thinks ahead.”</p><span>THE VOYAGER</span><p>“A masterclass in calm information design.”</p><span>DESIGN NOTES</span><p>“The first thing we check at the gate.”</p></section>

      <section className="journey" id="experience">
        <div className="section-intro"><p className="kicker light">Your whole travel day</p><h2>One interface.<br />Every moment that matters.</h2><p>Northstar reshapes itself around where you are in the journey—quiet before it needs your attention, unmistakable when it does.</p></div>
        <div className="stage-tabs" role="tablist" aria-label="Journey stage">
          {stages.map((item, index) => <button key={item.name} className={index === stageIndex ? "active" : ""} onClick={() => setStageIndex(index)} role="tab" aria-selected={index === stageIndex}><span>0{index + 1}</span>{item.name}<i><em /></i></button>)}
        </div>
        <div className="stage-content" key={stage.name}>
          <div className="stage-copy"><p className="stage-eyebrow"><span style={{ background: stage.accent }} />{stage.eyebrow}</p><h3>{stage.title}</h3><p>{stage.description}</p><a href="#intelligence">Explore the live timeline <Icon name="arrow" size={17} /></a></div>
          <div className="stage-visual"><div className="stage-orbit orbit-one" /><div className="stage-orbit orbit-two" /><Phone stage={stage} /><div className="stage-card stage-card-top"><small>NEXT UPDATE</small><b>Boarding begins in 28m</b><span>We’ll alert you if anything changes.</span></div><div className="stage-card stage-card-bottom"><span className="green-check"><Icon name="check" size={16} /></span><b>Connection protected</b><small>1h 42m between gates</small></div></div>
        </div>
      </section>
      <section className="intelligence" id="intelligence">
        <div className="intelligence-heading">
          <p className="kicker">Pilot-grade, human-readable</p>
          <h2>Live intelligence,<br /><span>minus the turbulence.</span></h2>
          <p>Thousands of raw signals become the one answer you need: what is happening, why, and what to do next.</p>
        </div>
        <div className="intel-grid">
          <article className="intel-card prediction-card">
            <div className="card-label"><span><Icon name="bolt" size={16} /></span>DELAY FORECAST</div>
            <h3>We see the delay<br />before they announce it.</h3>
            <p>Late aircraft, weather, traffic and airport operations are translated into one clear forecast.</p>
            <div className="forecast-ui">
              <div className="forecast-head"><span>Departure confidence</span><b>Likely +38m</b></div>
              <div className="chart-grid"><span /><span /><span /><span /></div>
              <div className="chart-area"><i className="chart-line line-a" /><i className="chart-line line-b" /><em className="chart-now">NOW</em><b className="chart-value">72%</b></div>
              <div className="chart-axis"><span>3 PM</span><span>5 PM</span><span>7 PM</span><span>9 PM</span></div>
              <div className="forecast-reason"><span className="reason-icon"><Icon name="plane" size={15} /></span><span><small>PRIMARY SIGNAL</small><b>Inbound aircraft running 41m late</b></span></div>
            </div>
          </article>

          <article className="intel-card aircraft-card">
            <div className="card-label dark-label"><span><Icon name="plane" size={15} /></span>WHERE’S MY PLANE?</div>
            <h3>Your aircraft has a story.<br />We track every chapter.</h3>
            <div className="aircraft-map">
              <span className="map-land land-one" /><span className="map-land land-two" /><span className="air-path" />
              <span className="air-node node-one"><i />SEA<small>Departed</small></span>
              <span className="air-node node-two"><i />SFO<small>Next stop</small></span>
              <span className="air-node node-three"><i />JFK<small>Your flight</small></span>
              <span className="aircraft-plane"><Icon name="plane" size={20} /></span>
            </div>
            <div className="aircraft-bottom"><div><small>AIRCRAFT</small><b>N24872 · Boeing 787-9</b></div><div><small>ARRIVES</small><b>4:42 PM</b></div></div>
          </article>

          <article className="intel-card tower-card">
            <div className="tower-copy">
              <div className="card-label dark-label"><span><Icon name="warning" size={15} /></span>DIRECT FROM THE TOWER</div>
              <h3>Air traffic control,<br />decoded.</h3>
              <p>Ground stops, runway closures and weather advisories become plain-English guidance—not aviation alphabet soup.</p>
            </div>
            <div className="advisory-card">
              <div className="advisory-top"><span className="storm-icon"><Icon name="weather" size={20} /></span><span><small>JFK ARRIVALS</small><b>Ground stop in effect</b></span><em>LIVE</em></div>
              <p>Some arrivals are held for the next 24 minutes due to thunderstorms west of the airport.</p>
              <div className="advisory-meter"><span style={{ width: "68%" }} /><i>Extension chance <b>30–60%</b></i></div>
              <div className="advisory-source">Updated 32 seconds ago · Tower advisory</div>
            </div>
          </article>

          <article className="intel-card alerts-card">
            <div className="alerts-copy"><div className="card-label white-label"><span><Icon name="bolt" size={15} /></span>FASTEST ALERTS</div><h3>First to know.<br />First to move.</h3><p>Clear, immediate, and free of airline spin.</p></div>
            <div className="alert-stack"><Notice className="alert-a" icon="clock" title="Departure delayed 38m" detail="New departure · 5:33 PM" /><Notice className="alert-b" icon="gate" title="Gate moved to F12" detail="A 4 minute walk away" /><Notice className="alert-c" icon="plane" title="Boarding has started" detail="Group 1 is now boarding" /></div>
          </article>
        </div>
      </section>

      <section className="friends-section">
        <div className="friends-copy">
          <p className="kicker pale">Northstar Together</p>
          <h2>Everyone you care about.<br />Right there with you.</h2>
          <p>Share a trip once. Your people get perfectly timed updates without asking for a screenshot, a flight number, or another “landed?” text.</p>
          <div className="friend-points"><span><i><Icon name="people" size={17} /></i>Share with up to 10 people</span><span><i><Icon name="bolt" size={17} /></i>Automatic live updates</span></div>
        </div>
        <div className="friends-visual">
          <div className="contact-ring ring-one"><span className="avatar avatar-a">MK</span><small>Mom</small></div>
          <div className="contact-ring ring-two"><span className="avatar avatar-b">JL</span><small>Jamie</small></div>
          <div className="contact-ring ring-three"><span className="avatar avatar-c">RS</span><small>Ryan</small></div>
          <div className="trip-share-card"><div className="share-route"><span>SFO</span><i><Icon name="plane" size={18} /></i><span>JFK</span></div><p>Alex is flying today</p><small>United 128 · On time</small><div className="share-progress"><span /></div><div className="share-avatars"><i>MK</i><i>JL</i><i>RS</i><b>+2</b></div></div>
          <div className="landed-notice"><span><Icon name="check" size={19} /></span><div><b>Alex landed in New York</b><small>12 minutes early · 19° clear</small></div></div>
        </div>
      </section>

      <section className="passport-section" id="passport">
        <div className="passport-heading"><p className="kicker warm">Your flying life</p><h2>Every mile becomes<br />part of the story.</h2><p>A living passport of routes, aircraft, airports and memories—beautiful enough to revisit, useful enough to learn from.</p></div>
        <div className="passport-showcase">
          <div className="passport-book">
            <div className="passport-cover"><span className="passport-brand"><Icon name="plane" size={19} /> NORTHSTAR</span><div className="globe-lines"><span /><i /><b /></div><p>FLIGHT<br />PASSPORT</p><small>2026</small></div>
            <div className="passport-page"><div className="passport-map"><span className="world-shape world-a" /><span className="world-shape world-b" /><i className="passport-route route-one" /><i className="passport-route route-two" /><em className="passport-dot dot-one" /><em className="passport-dot dot-two" /><em className="passport-dot dot-three" /></div><div className="passport-stats"><div><strong>82</strong><small>FLIGHTS</small></div><div><strong>124,830</strong><small>MILES</small></div><div><strong>19</strong><small>COUNTRIES</small></div></div></div>
          </div>
          <div className="passport-side-stats">
            <article><small>MOST FLOWN ROUTE</small><div><b>SFO</b><span><Icon name="plane" size={13} /></span><b>JFK</b></div><p>8 flights · 20,696 miles</p></article>
            <article><small>TIME IN THE AIR</small><strong>12d 8h</strong><p>Nearly halfway around the sun</p></article>
            <article><small>FAVORITE AIRCRAFT</small><strong>787–9</strong><p>14 flights · Seat 7A most often</p></article>
          </div>
        </div>
      </section>

      <section className="airports-section">
        <div className="airports-heading"><p className="kicker sky">14,000+ airports, live</p><h2>Know the whole airport.<br />Not just your gate.</h2><p>Arrivals, departures, delay pressure and operational warnings—all synthesized into a live global picture.</p></div>
        <div className="airport-dashboard">
          <div className="airport-toolbar"><div><span className="airport-code">JFK</span><span><b>John F. Kennedy</b><small>New York · 8:42 PM</small></span></div><span className="operating"><i />Operating normally</span></div>
          <div className="airport-metrics"><div><small>ON TIME</small><strong>83%</strong><span className="up">↑ 7%</span></div><div><small>AVG. DELAY</small><strong>18m</strong><span>past 3 hours</span></div><div><small>ACTIVE FLIGHTS</small><strong>146</strong><span>68 arriving</span></div><div><small>WEATHER</small><strong>19°</strong><span>Clear · W 8kt</span></div></div>
          <div className="airport-body">
            <div className="flight-board"><div className="board-head"><span>FLIGHT</span><span>FROM</span><span>TIME</span><span>STATUS</span></div>{[["DL 2471","ATLANTA","8:38","Landed"],["BA 117","LONDON","8:46","On time"],["UA 128","SAN FRANCISCO","9:02","Early"],["AF 008","PARIS","9:18","On time"],["AA 105","MIAMI","9:24","Gate hold"]].map((flight,index)=><div className="board-row" key={flight[0]}><span><i className={`airline-color color-${index}`} />{flight[0]}</span><span>{flight[1]}</span><span>{flight[2]}</span><span className={flight[3]==="Gate hold"?"hold":"good"}>{flight[3]}</span></div>)}</div>
            <div className="airport-summary"><div className="summary-pulse"><span /><i /><b /></div><small>LIVE OPERATIONS SUMMARY</small><h3>Arrival flow is healthy.</h3><p>Light congestion at Terminal 4. Thunderstorms remain 38 miles west and are not affecting arrivals.</p><div className="summary-tags"><span>Runways clear</span><span>Taxi 11m</span><span>Low risk</span></div><em>Updated now</em></div>
          </div>
        </div>
      </section>

      <section className="details-section">
        <div className="details-heading"><p className="kicker">Designed down to the last detail</p><h2>Powerful underneath.<br />Effortless on the surface.</h2></div>
        <div className="detail-bento">
          <article className="detail-feature privacy-feature"><span className="feature-icon"><Icon name="shield" size={20} /></span><div><p>PRIVACY FIRST</p><h3>Your travel history is yours. Full stop.</h3><small>No ad profile. No location selling. No account required to start.</small></div><div className="privacy-lock"><span><Icon name="shield" size={35} /></span><i className="lock-ring ring-a" /><i className="lock-ring ring-b" /></div></article>
          <article className="detail-feature family-feature"><span className="feature-icon"><Icon name="people" size={20} /></span><div><p>FAMILY READY</p><h3>One plan.<br />Everyone flies calmer.</h3><small>Share with up to five family members.</small></div><div className="family-row"><i>AL</i><i>MK</i><i>RS</i><i>JL</i><b>+</b></div></article>
          <article className="detail-feature global-feature"><span className="feature-icon"><Icon name="globe" size={20} /></span><div><p>WORLDWIDE</p><h3>Live in every timezone.</h3><small>Airports and airlines across the globe.</small></div><div className="city-ticker"><span>TAIPEI <b>21:42</b></span><span>NEW YORK <b>09:42</b></span><span>LONDON <b>14:42</b></span><span>TOKYO <b>22:42</b></span></div></article>
        </div>
      </section>

      <section className="stories-section" id="stories">
        <div className="stories-heading"><p className="kicker">Trusted at 35,000 feet</p><h2>Once you fly with it,<br />you don’t fly without it.</h2><p>More than three million travelers stay one step ahead with Northstar.</p></div>
        <div className="review-grid">
          <article className="review-card featured-review"><div className="quote-mark">“</div><blockquote>It warned me about the delay before the board changed. I rebooked while the line was still empty.</blockquote><div className="reviewer"><span>DP</span><div><b>David P.</b><small>Frequent flyer · 1.2M miles</small></div></div></article>
          <article className="review-card"><div className="review-stars">★★★★★</div><h3>My calm travel companion</h3><p>The density of information is incredible, yet I never feel overwhelmed. Every detail appears exactly when I need it.</p><div className="review-meta"><b>Marina K.</b><span>App review</span></div></article>
          <article className="review-card dark-review"><div className="review-stars">★★★★★</div><h3>It simply knows first.</h3><p>Gate moves, baggage belts, arrival weather—it has become the single source of truth for our whole family.</p><div className="review-meta"><b>Ryan S.</b><span>124 flights tracked</span></div></article>
        </div>
      </section>

      <section className="download-section" id="download">
        <div className="download-radar radar-a" /><div className="download-radar radar-b" />
        <div className="download-plane"><Icon name="plane" size={54} /></div>
        <p className="kicker pale">Your next trip starts here</p><h2>Fly with the truth<br />in your pocket.</h2><p>Start free. Every live feature is unlocked on your first flight.</p>
        <a className="download-button" href="#top"><span>●</span><span><small>Download on the</small><b>App Store</b></span></a>
        <small className="download-note">Built for iPhone, iPad and Apple Watch</small>
      </section>

      <footer className="site-footer">
        <div className="footer-main"><div><Brand /><p>An independent design study exploring clarity, confidence and calm in real-time travel interfaces.</p></div><div className="footer-links"><div><b>PRODUCT</b><a href="#experience">Experience</a><a href="#intelligence">Intelligence</a><a href="#passport">Passport</a><a href="#download">Download</a></div><div><b>EXPLORE</b><a href="#stories">Stories</a><a href="#top">Airport Pulse</a><a href="#top">Design notes</a><a href="#top">Support</a></div><div><b>COMPANY</b><a href="#top">About</a><a href="#top">Press</a><a href="#top">Privacy</a><a href="#top">Terms</a></div></div></div>
        <div className="footer-bottom"><span>© 2026 Northstar Interface Study</span><span>Made with care for people in motion.</span></div>
      </footer>
    </main>
  );
}
