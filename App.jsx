import React from "react";

export default function App() {
  return (
    <main className="page">
      <header className="nav">
        <div className="brand">
          <div className="logoMark" aria-hidden />
          <div className="brandText">
            <div className="aim">AIM</div>
            <div className="tag">ADVANCEMENTS IN MEDIA</div>
          </div>
        </div>
        <nav className="links">
          <a href="#brokerage">Brokerage Growth</a>
          <a href="#trader">Trader Growth</a>
          <a href="#clipping">Clipping Hub</a>
        </nav>
      </header>

      <section className="hero">
        <div className="heroLeft">
          <h1>
            Marketing that makes <span className="accent">brokers</span> famous
          </h1>
          <p>
            We scale brokerages, traders, and influencers with full-stack marketing systems.
            If you're not growing — you're probably just posting.
          </p>
          <button className="btnPrimary">Get Started</button>
        </div>
        <div className="heroArt" aria-hidden />
      </section>

      <section id="brokerage" className="card">
        <div className="banner">BROKERAGE GROWTH SERVICES</div>
        <div className="grid">
          <div className="copy">
            <h2>We turn brokerages into growth machines</h2>
            <p>
              Full-stack delivery: paid ads, email flows, social media design, branded reels,
              promotions, funnels, and long & short-form content. We own the strategy, execution,
              and weekly optimization so you can focus on revenue.
            </p>
            <ul className="bullets">
              <li>Acquisition funnels & landing pages</li>
              <li>Content engine: reels, shorts, carousels</li>
              <li>Email & CRM automations</li>
              <li>Campaign strategy & reporting</li>
            </ul>
            <button className="btnGhost">Scale my brokerage</button>
          </div>
          <div className="imgWrap">
            <img
              src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1600&auto=format&fit=crop"
              alt="Broker team analyzing performance dashboards"
            />
          </div>
        </div>
      </section>

      <section id="trader" className="card">
        <div className="banner">TRADER & INFLUENCER GROWTH</div>
        <div className="grid">
          <div className="copy">
            <h2>For traders who want influence and income</h2>
            <p>
              You are the brand. We build the machine around it: content strategy, short-form editing,
              funnels that convert, email nurturing and launches — everything tailored to your voice and audience.
            </p>
            <ul className="bullets">
              <li>Personal brand positioning</li>
              <li>Short-form video production at scale</li>
              <li>Lead magnets & email sequences</li>
              <li>Offer architecture & sales pages</li>
            </ul>
            <button className="btnGhost">Build my personal brand</button>
          </div>
          <div className="imgWrap">
            <img
              src="https://images.unsplash.com/photo-1590608897129-79da98d15972?q=80&w=1600&auto=format&fit=crop"
              alt="Creator recording short-form video in studio"
            />
          </div>
        </div>
      </section>

      <section id="clipping" className="card">
        <div className="banner">CLIPPING HUB</div>
        <div className="grid">
          <div className="copy">
            <h2>Turn your content into 100s of clips. Fast.</h2>
            <p>
              Just drop your photos & videos in an organized Google Drive. We mass-produce scroll-stopping
              shorts for Instagram, TikTok, YouTube & LinkedIn. Designed for reach. Edited for growth.
            </p>
            <ul className="bullets">
              <li>Batch editing & asset management</li>
              <li>Hook banks & title templates</li>
              <li>Auto-captions & brand kits</li>
              <li>Platform-specific exports</li>
            </ul>
            <a className="link" href="https://f.io/Sd2gp3II" target="_blank" rel="noreferrer">
              ▶ Watch how Clipping Hub works
            </a>
          </div>
          <div className="imgWrap">
            <img
              src="https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=1600&auto=format&fit=crop"
              alt="Video editing timeline view"
            />
          </div>
        </div>
      </section>

      <section className="cta">
        <h3>Ready to scale?</h3>
        <p>Let’s build your media machine. Book a free strategy call today.</p>
        <button className="btnPrimary">Book Strategy Call</button>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} AIM — Advancements in Media. All rights reserved.
      </footer>
    </main>
  );
}