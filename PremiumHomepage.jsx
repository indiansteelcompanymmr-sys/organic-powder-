/**
 * Ahamla — Premium Homepage Components
 * Drop-in replacements for CustNav, Hero, ProductCard, and new section components.
 * Compatible with the existing Vite + React project (ahamla-combined.jsx).
 *
 * Usage: import { PremiumNav, PremiumHero, PremiumProductCard,
 *                  WhySection, ProcessSection, ReviewsSection,
 *                  EcoSection, NewsletterSection, PremiumFooter }
 *        from './PremiumHomepage'
 */

import { useState, useEffect, useRef, useCallback } from "react";

/* ═══════════════════════════════════════════════════════════
   PREMIUM GLOBAL STYLES — append to your existing GlobalStyles
═══════════════════════════════════════════════════════════ */
export function PremiumStyles() {
  return (
    <style>{`
      /* Premium override layer */
      :root {
        --forest-deep:  #061209;
        --forest-dark:  #0d2016;
        --glass-bg:     rgba(13,32,22,.80);
        --glass-border: rgba(106,170,120,.18);
        --glow-gold:    0 0 40px rgba(212,164,60,.18);
        --glow-leaf:    0 0 40px rgba(106,170,120,.18);
        --shadow-xl:    0 24px 80px rgba(0,0,0,.55);
      }

      html, body { background: #061209 !important; color: #f0ede8; }

      /* ── Scroll-reveal ── */
      .reveal { opacity:0; transform:translateY(28px); transition:opacity .7s cubic-bezier(.22,.9,.42,1), transform .7s cubic-bezier(.22,.9,.42,1); }
      .reveal.visible { opacity:1; transform:translateY(0); }
      .reveal-d1 { transition-delay:.1s; }
      .reveal-d2 { transition-delay:.2s; }
      .reveal-d3 { transition-delay:.3s; }
      .reveal-d4 { transition-delay:.4s; }

      /* ── Premium card ── */
      .p-card {
        background: linear-gradient(145deg, rgba(13,32,22,.85), rgba(18,42,28,.75));
        border: 1px solid var(--glass-border);
        border-radius: 24px; overflow: hidden;
        transition: all .35s cubic-bezier(.22,.9,.42,1);
        position: relative;
      }
      .p-card::before {
        content:''; position:absolute; top:0; left:0; right:0; height:1px;
        background: linear-gradient(90deg, transparent, rgba(106,170,120,.3), transparent);
        opacity:0; transition:opacity .35s;
      }
      .p-card:hover { transform:translateY(-8px) scale(1.01); border-color:rgba(106,170,120,.35); box-shadow: 0 24px 60px rgba(0,0,0,.5), var(--glow-leaf); }
      .p-card:hover::before { opacity:1; }

      /* ── Premium button ── */
      .btn-premium-gold {
        display:inline-flex; align-items:center; gap:9px;
        padding:15px 36px; border-radius:13px; border:none;
        background:linear-gradient(135deg,#bf7a33 0%,#d4a43c 60%,#e8c46a 100%);
        color:#0d1a08; font-size:15px; font-weight:700; cursor:pointer;
        box-shadow:0 4px 24px rgba(212,164,60,.3);
        transition:all .25s cubic-bezier(.22,.9,.42,1); font-family:var(--sans);
      }
      .btn-premium-gold:hover { transform:translateY(-2px); box-shadow:0 8px 36px rgba(212,164,60,.45); filter:brightness(1.06); }

      .btn-premium-glass {
        display:inline-flex; align-items:center; gap:9px;
        padding:15px 36px; border-radius:13px;
        background:rgba(255,255,255,.07); color:#f0ede8;
        border:1.5px solid rgba(255,255,255,.18); font-size:15px; font-weight:600;
        cursor:pointer; backdrop-filter:blur(12px);
        transition:all .25s; font-family:var(--sans);
      }
      .btn-premium-glass:hover { background:rgba(255,255,255,.13); transform:translateY(-2px); border-color:rgba(255,255,255,.3); }

      /* ── Gold divider ── */
      .gold-rule {
        width:48px; height:2px;
        background:linear-gradient(90deg,#bf7a33,#e8c46a);
        border-radius:2px; margin:18px 0 26px;
      }
      .gold-rule.center { margin:18px auto 26px; }

      /* ── Section label ── */
      .sec-label {
        font-size:10.5px; font-weight:700; letter-spacing:2.5px; text-transform:uppercase;
        color:#d4a43c; margin-bottom:12px; display:block;
      }
      .sec-title {
        font-family:var(--serif); font-size:clamp(32px,4.5vw,54px);
        font-weight:700; line-height:1.1; letter-spacing:-.5px; color:#f0ede8;
      }
      .sec-title .em { color:#e8c46a; font-style:italic; }

      /* ── Hero ── */
      .premium-hero {
        min-height:100svh; position:relative; display:flex; align-items:center;
        overflow:hidden; margin-top:0;
        background:radial-gradient(ellipse 90% 80% at 15% 40%,#1a3d2b 0%,#0d2016 50%,#061209 100%);
      }
      .hero-orb {
        position:absolute; border-radius:50%; pointer-events:none;
      }
      .hero-orb-1 {
        width:640px; height:640px; top:-18%; right:-12%;
        background:radial-gradient(circle,rgba(45,90,61,.22) 0%,transparent 70%);
        animation:orbPulse 10s ease-in-out infinite;
      }
      .hero-orb-2 {
        width:400px; height:400px; bottom:-10%; left:-8%;
        background:radial-gradient(circle,rgba(191,122,51,.14) 0%,transparent 70%);
        animation:orbPulse 12s ease-in-out infinite -4s;
      }
      @keyframes orbPulse { 0%,100%{opacity:.18;transform:scale(1)} 50%{opacity:.28;transform:scale(1.08)} }

      .hero-ring {
        position:absolute; border-radius:50%; border:1px solid; pointer-events:none;
      }
      .hero-ring-1 { width:520px;height:520px;top:-14%;right:-8%;border-color:rgba(106,170,120,.08);animation:rotSlow 80s linear infinite; }
      .hero-ring-2 { width:340px;height:340px;top:5%;right:5%;border-color:rgba(212,164,60,.07);animation:rotSlow 55s linear infinite reverse; }
      @keyframes rotSlow { to { transform:rotate(360deg); } }

      .hero-grid-overlay {
        position:absolute; inset:0; pointer-events:none; opacity:.03;
        background-image:linear-gradient(rgba(106,170,120,1) 1px,transparent 1px),linear-gradient(90deg,rgba(106,170,120,1) 1px,transparent 1px);
        background-size:80px 80px;
      }

      .hero-eyebrow {
        display:inline-flex; align-items:center; gap:10px;
        padding:7px 18px; border-radius:99px;
        background:rgba(106,170,120,.1); border:1px solid rgba(106,170,120,.22);
        color:#9fd4a8; font-size:11.5px; font-weight:600; letter-spacing:1.2px; text-transform:uppercase;
        margin-bottom:26px; animation:fadeUp .7s .05s both;
      }
      .eyebrow-dot { width:7px; height:7px; border-radius:50%; background:#6aaa78; animation:pulse 1.8s infinite; flex-shrink:0; }
      @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
      @keyframes pulse  { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.9)} }

      .hero-h1 {
        font-family:var(--serif); font-size:clamp(44px,5.5vw,76px);
        font-weight:800; line-height:1.06; letter-spacing:-1px; color:#f0ede8;
        margin-bottom:22px; animation:fadeUp .7s .12s both;
      }
      .hero-h1 .gold { color:#e8c46a; font-style:italic; display:block; }

      .hero-desc { font-size:16.5px; line-height:1.8; color:rgba(240,237,232,.6); max-width:480px; margin-bottom:38px; font-weight:300; animation:fadeUp .7s .2s both; }

      .hero-ctas { display:flex; gap:14px; flex-wrap:wrap; animation:fadeUp .7s .28s both; margin-bottom:52px; }

      .hero-trust { display:flex; gap:0; animation:fadeUp .7s .36s both; flex-wrap:wrap; }
      .trust-stat .val { font-family:var(--serif); font-size:26px; font-weight:700; color:#e8c46a; display:block; }
      .trust-stat .lbl { font-size:12px; color:rgba(240,237,232,.45); margin-top:2px; display:block; }
      .trust-div { width:1px; background:rgba(255,255,255,.1); margin:0 28px; align-self:center; height:38px; }

      /* ── Showcase card (hero right) ── */
      .showcase-wrap { position:relative; animation:fadeIn 1s .3s both; }
      @keyframes fadeIn { from{opacity:0} to{opacity:1} }
      .showcase-glass {
        background:linear-gradient(135deg,rgba(13,32,22,.9),rgba(22,52,33,.8));
        border:1px solid rgba(106,170,120,.18); border-radius:32px; padding:36px;
        backdrop-filter:blur(20px); position:relative; overflow:hidden;
        box-shadow:0 32px 80px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.06);
      }
      .showcase-glass::before {
        content:''; position:absolute; top:0;left:0;right:0;height:1px;
        background:linear-gradient(90deg,transparent,rgba(106,170,120,.4),transparent);
      }
      .sc-emoji { font-size:88px; display:block; text-align:center; margin-bottom:20px; animation:float 5s ease-in-out infinite; filter:drop-shadow(0 20px 40px rgba(106,170,120,.3)); }
      @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
      .sc-name { font-family:var(--serif); font-size:22px; font-weight:700; color:#f0ede8; text-align:center; margin-bottom:6px; }
      .sc-sub  { font-size:11px; color:rgba(240,237,232,.4); text-align:center; letter-spacing:.5px; margin-bottom:22px; }
      .sc-benefit {
        display:flex; align-items:center; gap:10px;
        background:rgba(106,170,120,.06); border:1px solid rgba(106,170,120,.1);
        border-radius:10px; padding:9px 13px; font-size:13px; color:rgba(240,237,232,.65);
        margin-bottom:10px;
      }
      .sc-check { margin-left:auto; color:#6aaa78; }
      .sc-price-row { display:flex; align-items:center; justify-content:space-between; padding-top:18px; border-top:1px solid rgba(106,170,120,.15); margin-top:6px; }
      .sc-price { font-family:var(--serif); font-size:30px; font-weight:700; color:#e8c46a; }

      /* Float tags */
      .float-tag {
        position:absolute; background:rgba(10,20,14,.92); border:1px solid rgba(106,170,120,.2);
        border-radius:14px; padding:10px 15px; backdrop-filter:blur(14px); z-index:2;
        box-shadow:0 8px 32px rgba(0,0,0,.4);
      }
      .ft-label { font-size:10.5px; color:rgba(240,237,232,.45); display:block; margin-bottom:4px; }
      .ft-val   { font-size:14px; font-weight:700; color:#e8c46a; }
      .ft-stars { color:#d4a43c; font-size:12px; }
      .float-tag-tl { top:-16px; right:-16px; animation:floatSlow 5s ease-in-out infinite; }
      .float-tag-bl { bottom:22px; left:-20px; animation:floatSlow 6s ease-in-out infinite .5s; }
      @keyframes floatSlow { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-16px)} }

      /* ── Product Cards ── */
      .pc-image-premium {
        height:200px; display:flex; align-items:center; justify-content:center; position:relative; overflow:hidden;
      }
      .pc-emoji-premium { font-size:86px; transition:transform .4s ease; filter:drop-shadow(0 10px 30px rgba(0,0,0,.4)); }
      .p-card:hover .pc-emoji-premium { transform:scale(1.12) translateY(-4px); }
      .pc-tag-premium {
        position:absolute; top:14px; left:14px; padding:4px 12px; border-radius:99px;
        font-size:10.5px; font-weight:700; letter-spacing:.5px;
      }
      .tag-best  { background:linear-gradient(135deg,#bf7a33,#d4a43c); color:#0d1a08; }
      .tag-new   { background:rgba(106,170,120,.2); color:#9fd4a8; border:1px solid rgba(106,170,120,.3); }
      .tag-pop   { background:rgba(191,122,51,.2); color:#e8c46a; border:1px solid rgba(191,122,51,.3); }
      .tag-super { background:rgba(74,124,89,.2); color:#d8edd9; border:1px solid rgba(74,124,89,.3); }

      .pc-body-premium { padding:22px 20px 20px; }
      .pc-sub-p  { font-size:10.5px; color:rgba(240,237,232,.4); letter-spacing:.5px; margin-bottom:6px; text-transform:uppercase; }
      .pc-name-p { font-family:var(--serif); font-size:20px; font-weight:700; color:#f0ede8; margin-bottom:10px; }
      .pc-stars-p { display:flex; align-items:center; gap:6px; margin-bottom:16px; }
      .pc-stars-p .s { color:#d4a43c; font-size:13px; letter-spacing:1.5px; }
      .pc-stars-p .c { font-size:12px; color:rgba(240,237,232,.35); }

      .size-btn-p {
        padding:5px 13px; border-radius:8px; font-size:12px; font-weight:600;
        border:1.5px solid rgba(106,170,120,.2); background:transparent;
        color:rgba(240,237,232,.4); transition:all .18s; cursor:pointer; font-family:var(--sans);
      }
      .size-btn-p.active, .size-btn-p:hover {
        border-color:#4a7c59; background:rgba(74,124,89,.18); color:#9fd4a8;
      }

      .pc-footer-p {
        display:flex; justify-content:space-between; align-items:center;
        padding-top:16px; border-top:1px solid rgba(255,255,255,.06);
      }
      .pc-price-p { font-family:var(--serif); font-size:24px; font-weight:700; color:#e8c46a; }
      .pc-add-p {
        padding:9px 18px; border-radius:10px; font-size:13px; font-weight:700;
        background:linear-gradient(135deg,#bf7a33,#d4a43c); color:#0d1a08;
        border:none; cursor:pointer; transition:all .2s;
        box-shadow:0 4px 16px rgba(212,164,60,.25); font-family:var(--sans);
      }
      .pc-add-p:hover { filter:brightness(1.1); transform:translateY(-1px); }

      /* ── Marquee ── */
      .premium-strip {
        background:linear-gradient(135deg,#0d2016,#0f2318); overflow:hidden;
        border-top:1px solid rgba(106,170,120,.12); border-bottom:1px solid rgba(106,170,120,.12);
        padding:18px 0;
      }
      .marquee-row { display:flex; width:max-content; animation:marquee 28s linear infinite; }
      @keyframes marquee { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
      .m-item {
        display:inline-flex; align-items:center; gap:10px; padding:0 42px;
        font-size:13px; font-weight:500; color:rgba(240,237,232,.4);
        white-space:nowrap; border-right:1px solid rgba(255,255,255,.06);
      }
      .m-item strong { color:#9fd4a8; }

      /* ── Why section ── */
      .why-pt {
        display:flex; gap:16px; align-items:flex-start; padding:20px;
        border-radius:14px; background:rgba(13,32,22,.5); border:1px solid rgba(106,170,120,.1);
        transition:all .25s; margin-bottom:16px;
      }
      .why-pt:hover { background:rgba(26,61,43,.4); border-color:rgba(106,170,120,.22); transform:translateX(4px); }
      .why-icon-box {
        width:46px; height:46px; border-radius:12px; flex-shrink:0;
        background:linear-gradient(135deg,rgba(74,124,89,.25),rgba(106,170,120,.15));
        border:1px solid rgba(106,170,120,.2); display:flex; align-items:center; justify-content:center; font-size:22px;
      }
      .why-pt-title { font-size:15px; font-weight:600; color:#f0ede8; margin-bottom:5px; }
      .why-pt-desc  { font-size:13px; line-height:1.7; color:rgba(240,237,232,.45); }

      /* ── Process ── */
      .step-c {
        text-align:center; padding:32px 20px;
        background:rgba(13,32,22,.6); border:1px solid rgba(106,170,120,.1);
        border-radius:22px; transition:all .3s;
      }
      .step-c:hover { background:rgba(26,61,43,.4); border-color:rgba(106,170,120,.28); transform:translateY(-6px); }
      .step-num-c {
        width:54px; height:54px; border-radius:50%; margin:0 auto 18px;
        display:flex; align-items:center; justify-content:center;
        font-size:20px; font-weight:800; font-family:var(--serif);
        background:linear-gradient(135deg,#bf7a33,#d4a43c); color:#0d1a08;
        box-shadow:0 8px 28px rgba(212,164,60,.3);
      }
      .step-emoji-c { font-size:34px; margin-bottom:14px; display:block; }
      .step-title-c { font-family:var(--serif); font-size:17px; font-weight:700; color:#f0ede8; margin-bottom:10px; }
      .step-desc-c  { font-size:13px; line-height:1.7; color:rgba(240,237,232,.45); }

      /* ── Reviews ── */
      .rv-card {
        background:linear-gradient(145deg,rgba(13,32,22,.8),rgba(18,44,28,.7));
        border:1px solid rgba(106,170,120,.12); border-radius:22px; padding:28px;
        transition:all .3s; position:relative; overflow:hidden;
      }
      .rv-card::before {
        content:'"'; position:absolute; top:-10px; right:20px;
        font-family:var(--serif); font-size:100px; color:rgba(106,170,120,.05);
        line-height:1; pointer-events:none;
      }
      .rv-card:hover { transform:translateY(-6px); border-color:rgba(106,170,120,.28); box-shadow:0 20px 50px rgba(0,0,0,.4); }
      .rv-stars-c { color:#d4a43c; font-size:16px; letter-spacing:2px; margin-bottom:14px; }
      .rv-text-c  { font-size:14px; line-height:1.8; color:rgba(240,237,232,.6); margin-bottom:22px; font-style:italic; }
      .rv-foot-c  { display:flex; align-items:center; gap:12px; }
      .rv-av      {
        width:42px; height:42px; border-radius:50%; flex-shrink:0;
        background:linear-gradient(135deg,#2d5a3d,#4a7c59);
        display:flex; align-items:center; justify-content:center;
        font-size:17px; font-weight:700; color:#f0ede8;
        border:2px solid rgba(106,170,120,.2);
      }
      .rv-name-c { font-size:14px; font-weight:600; color:#f0ede8; }
      .rv-loc-c  { font-size:12px; color:rgba(240,237,232,.35); margin-top:2px; }
      .rv-badge-c {
        margin-left:auto; padding:3px 10px; border-radius:99px;
        font-size:10px; font-weight:700; background:rgba(106,170,120,.15);
        color:#9fd4a8; border:1px solid rgba(106,170,120,.2);
      }

      /* ── Eco banner ── */
      .eco-stat-c {
        background:rgba(0,0,0,.25); border:1px solid rgba(255,255,255,.1);
        border-radius:20px; padding:24px; text-align:center;
      }
      .eco-stat-c .icon { font-size:30px; margin-bottom:10px; display:block; }
      .eco-stat-c .val  { font-family:var(--serif); font-size:28px; font-weight:800; color:#e8c46a; display:block; }
      .eco-stat-c .lbl  { font-size:11.5px; color:rgba(255,255,255,.45); margin-top:4px; display:block; }
      .eco-badge-c {
        padding:6px 15px; border-radius:99px; font-size:12px; font-weight:600;
        background:rgba(255,255,255,.07); border:1px solid rgba(255,255,255,.14);
        color:rgba(255,255,255,.6); display:inline-block; margin:4px;
      }

      /* ── Newsletter ── */
      .nl-box-c {
        background:linear-gradient(135deg,rgba(26,61,43,.5),rgba(13,32,22,.8));
        border:1px solid rgba(106,170,120,.18); border-radius:32px; padding:64px;
        text-align:center; position:relative; overflow:hidden;
        box-shadow:0 32px 80px rgba(0,0,0,.4);
      }
      .nl-box-c::before {
        content:''; position:absolute; top:0;left:0;right:0;height:1px;
        background:linear-gradient(90deg,transparent,rgba(106,170,120,.4),rgba(212,164,60,.3),transparent);
      }
      .nl-title-c { font-family:var(--serif); font-size:clamp(26px,4vw,42px); font-weight:700; color:#f0ede8; margin-bottom:12px; }
      .nl-sub-c   { font-size:15px; color:rgba(240,237,232,.5); margin-bottom:34px; }
      .nl-inp-c {
        flex:1; background:rgba(255,255,255,.06); border:1.5px solid rgba(106,170,120,.18);
        border-radius:12px; padding:14px 18px; font-size:14px; color:#f0ede8; font-family:var(--sans);
        transition:border-color .2s;
      }
      .nl-inp-c:focus { outline:none; border-color:#4a7c59; background:rgba(255,255,255,.09); }
      .nl-inp-c::placeholder { color:rgba(240,237,232,.35); }

      /* ── Footer ── */
      .premium-footer { background:#061209; border-top:1px solid rgba(106,170,120,.1); }
      .ft-logo { font-family:var(--serif); font-size:28px; font-weight:800; color:#f0ede8; letter-spacing:1.5px; }
      .ft-tagline { font-size:10px; letter-spacing:3px; color:#e8c46a; font-style:italic; display:block; margin-bottom:16px; }
      .ft-desc { font-size:13.5px; line-height:1.8; color:rgba(240,237,232,.4); max-width:280px; margin-bottom:22px; }
      .social-c {
        width:38px; height:38px; border-radius:10px;
        background:rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.1);
        display:flex; align-items:center; justify-content:center; font-size:16px;
        transition:all .2s; cursor:pointer;
      }
      .social-c:hover { background:rgba(106,170,120,.15); border-color:rgba(106,170,120,.3); transform:translateY(-2px); }
      .ft-col-h { font-size:11.5px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:rgba(240,237,232,.5); margin-bottom:18px; }
      .ft-link { font-size:13.5px; color:rgba(240,237,232,.35); display:block; margin-bottom:11px; cursor:pointer; transition:color .2s; }
      .ft-link:hover { color:#f0ede8; }
      .ft-cert {
        padding:4px 12px; border-radius:99px; font-size:10px; font-weight:600;
        background:rgba(106,170,120,.1); border:1px solid rgba(106,170,120,.2); color:#9fd4a8;
        display:inline-block; margin:3px;
      }

      /* ── Nav premium ── */
      .p-nav {
        position:fixed; top:0; left:0; right:0; z-index:1000; height:70px;
        transition:all .4s cubic-bezier(.22,.9,.42,1);
      }
      .p-nav.scrolled {
        background:rgba(6,18,9,.9); backdrop-filter:blur(22px) saturate(1.6);
        border-bottom:1px solid rgba(106,170,120,.14);
        box-shadow:0 4px 32px rgba(0,0,0,.45);
      }
      .p-nav-inner {
        max-width:1220px; margin:0 auto; padding:0 28px; height:100%;
        display:flex; align-items:center; justify-content:space-between; gap:20px;
      }
      .p-nav-logo .n { font-family:var(--serif); font-size:25px; font-weight:800; letter-spacing:2px; color:#f0ede8; }
      .p-nav-logo .t { font-size:8px; letter-spacing:4px; color:#e8c46a; font-style:italic; display:block; margin-top:-3px; }
      .p-nav-link {
        font-size:13.5px; font-weight:500; color:rgba(240,237,232,.55);
        cursor:pointer; transition:color .2s; position:relative; padding-bottom:2px;
        background:none; border:none; font-family:var(--sans);
      }
      .p-nav-link::after {
        content:''; position:absolute; bottom:-2px; left:0; width:0; height:1.5px;
        background:#d4a43c; border-radius:2px; transition:width .25s;
      }
      .p-nav-link:hover { color:#f0ede8; }
      .p-nav-link:hover::after { width:100%; }
      .p-cart-btn {
        position:relative; width:44px; height:44px; border-radius:12px;
        background:rgba(106,170,120,.1); border:1px solid rgba(106,170,120,.18);
        display:flex; align-items:center; justify-content:center; font-size:19px;
        transition:all .2s; color:#f0ede8; cursor:pointer;
      }
      .p-cart-btn:hover { background:rgba(106,170,120,.2); transform:translateY(-1px); }

      @media(max-width:768px) {
        .p-nav-links { display:none !important; }
        .nl-box-c { padding:36px 22px; }
      }
    `}</style>
  );
}

/* ═══════════════════════════════════════════════════════════
   REVEAL HOOK — attaches IntersectionObserver to .reveal els
═══════════════════════════════════════════════════════════ */
function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ═══════════════════════════════════════════════════════════
   PREMIUM NAVIGATION
═══════════════════════════════════════════════════════════ */
export function PremiumNav({ user, cart, onCartOpen, onAuthOpen, onLogout }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const links = ['Products', 'Why Ahamla', 'Our Process', 'Reviews', 'Mission'];

  return (
    <nav className={`p-nav${scrolled ? ' scrolled' : ''}`}>
      <div className="p-nav-inner">
        {/* Logo */}
        <a href="#" className="p-nav-logo" style={{ textDecoration: 'none' }}>
          <span className="n">Ahamla</span>
          <span className="t">Pure Nature</span>
        </a>

        {/* Links */}
        <div className="p-nav-links" style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
          {links.map(l => (
            <button key={l} className="p-nav-link"
              onClick={() => {
                const map = { 'Products': '#products', 'Why Ahamla': '#why', 'Our Process': '#process', 'Reviews': '#reviews', 'Mission': '#eco' };
                document.querySelector(map[l])?.scrollIntoView({ behavior: 'smooth' });
              }}>
              {l}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {user
            ? <button className="btn-premium-glass" style={{ padding: '9px 18px', fontSize: 13 }} onClick={onLogout}>{user.name.split(' ')[0]} ↗</button>
            : <button className="btn-premium-glass" style={{ padding: '9px 18px', fontSize: 13 }} onClick={() => onAuthOpen('signin')}>Sign In</button>
          }
          <button className="p-cart-btn" onClick={onCartOpen}>
            🛒
            {cart.length > 0 && (
              <span style={{ position: 'absolute', top: -6, right: -6, width: 19, height: 19, borderRadius: '50%', background: 'linear-gradient(135deg,#bf7a33,#d4a43c)', fontSize: 10, fontWeight: 700, color: '#0d1a08', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}

/* ═══════════════════════════════════════════════════════════
   PREMIUM HERO
═══════════════════════════════════════════════════════════ */
export function PremiumHero({ onShop, featuredProduct, onAddToCart }) {
  const fp = featuredProduct || {
    name: 'Amla + Moringa Combo', sub: 'THE WELLNESS POWER DUO',
    emoji: '🌾', price: 1099,
    benefits: [
      { icon: '💪', text: '92 Nutrients & 46 Antioxidants' },
      { icon: '🔬', text: 'Lab Tested Every Batch' },
      { icon: '🌱', text: 'Zero Additives & Fillers' },
      { icon: '🚚', text: 'Free Shipping Over ₹499' },
    ]
  };

  return (
    <section className="premium-hero" style={{ paddingTop: 70 }} id="hero">
      {/* Orbs */}
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      {/* Rings */}
      <div className="hero-ring hero-ring-1" />
      <div className="hero-ring hero-ring-2" />
      {/* Grid */}
      <div className="hero-grid-overlay" />

      {/* Accent gradient */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 55% 65% at 85% 20%,rgba(191,122,51,.18) 0%,transparent 60%),radial-gradient(ellipse 40% 50% at 10% 90%,rgba(45,90,61,.35) 0%,transparent 60%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1220, margin: '0 auto', padding: '60px 28px', width: '100%', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          {/* Left */}
          <div>
            <div className="hero-eyebrow">
              <span className="eyebrow-dot" />
              100% Organic · Cold-Processed · Lab Tested
            </div>

            <h1 className="hero-h1">
              Harness the
              <span className="gold">Ancient Power</span>
              of Superfoods
            </h1>

            <p className="hero-desc">
              Two of nature's most potent superfoods — Amla &amp; Moringa — cold-processed and stone-ground on certified organic farms to preserve every nutrient. Pure. Potent. Proven.
            </p>

            <div className="hero-ctas">
              <button className="btn-premium-gold" onClick={onShop} style={{ fontSize: 16, padding: '17px 42px' }}>
                Shop Now →
              </button>
              <button className="btn-premium-glass" style={{ fontSize: 16, padding: '17px 42px' }}>
                Our Story
              </button>
            </div>

            <div className="hero-trust">
              <div className="trust-stat">
                <span className="val">50K+</span>
                <span className="lbl">Happy Customers</span>
              </div>
              <div className="trust-div" />
              <div className="trust-stat">
                <span className="val">2,400+</span>
                <span className="lbl">5-Star Reviews</span>
              </div>
              <div className="trust-div" />
              <div className="trust-stat">
                <span className="val">4+</span>
                <span className="lbl">Years Trusted</span>
              </div>
            </div>
          </div>

          {/* Right — Showcase Card */}
          <div className="showcase-wrap" style={{ position: 'relative' }}>
            <div className="float-tag float-tag-tl">
              <span className="ft-label">Customer Rating</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
                <span className="ft-stars">★★★★★</span>
                <span className="ft-val">4.9</span>
              </div>
            </div>
            <div className="float-tag float-tag-bl">
              <span className="ft-label">Orders this week</span>
              <span className="ft-val">1,247 🚀</span>
            </div>

            <div className="showcase-glass">
              <span className="sc-emoji">{fp.emoji}</span>
              <div className="sc-name">{fp.name}</div>
              <div className="sc-sub">{fp.sub}</div>
              {fp.benefits.map((b, i) => (
                <div key={i} className="sc-benefit">
                  <span style={{ fontSize: 17 }}>{b.icon}</span>
                  <span>{b.text}</span>
                  <span className="sc-check">✓</span>
                </div>
              ))}
              <div className="sc-price-row">
                <div className="sc-price"><sup style={{ fontSize: 15, verticalAlign: 'top', marginTop: 7, display: 'inline-block' }}>₹</sup>{fp.price.toLocaleString('en-IN')}</div>
                <button className="btn-premium-gold" style={{ padding: '11px 24px', fontSize: 14 }}
                  onClick={() => onAddToCart && onAddToCart(fp)}>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div style={{ position: 'absolute', bottom: 26, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: .4, animation: 'fadeIn 1s 1s both' }}>
        <span style={{ fontSize: 10.5, letterSpacing: 2, color: 'rgba(240,237,232,.5)', textTransform: 'uppercase' }}>Scroll</span>
        <div style={{ width: 1, height: 34, background: 'linear-gradient(to bottom,#4a7c59,transparent)' }} />
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   MARQUEE STRIP
═══════════════════════════════════════════════════════════ */
const STRIP_ITEMS = [
  { icon: '🌿', text: <><strong>100% Organic Certified</strong></> },
  { icon: '🔬', text: 'NABL Lab Tested Every Batch' },
  { icon: '🚚', text: <>Free Shipping Above <strong>₹499</strong></> },
  { icon: '♻️', text: 'Eco-Friendly Packaging' },
  { icon: '🌱', text: 'Zero Additives · Zero Fillers' },
  { icon: '💊', text: 'GMP Certified Facility' },
  { icon: '⭐', text: <><strong>50,000+</strong> Happy Customers</> },
  { icon: '🇮🇳', text: 'Made in India · With Pride' },
];
export function MarqueeStrip() {
  const items = [...STRIP_ITEMS, ...STRIP_ITEMS];
  return (
    <div className="premium-strip">
      <div className="marquee-row">
        {items.map((it, i) => (
          <div key={i} className="m-item">
            <span style={{ fontSize: 18 }}>{it.icon}</span>
            <span>{it.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PREMIUM PRODUCT CARD
═══════════════════════════════════════════════════════════ */
export function PremiumProductCard({ p, onAdd, onView }) {
  const [sel, setSel] = useState(0);
  const tagClass = { 'Bestseller': 'tag-best', 'New': 'tag-new', 'Most Popular': 'tag-pop', 'Superfood': 'tag-super' };
  const bgMap = {
    1: 'linear-gradient(135deg,rgba(26,61,43,.6),rgba(45,90,61,.4))',
    2: 'linear-gradient(135deg,rgba(13,32,22,.7),rgba(26,61,43,.45))',
    3: 'linear-gradient(135deg,rgba(80,50,20,.55),rgba(120,80,30,.35))',
    4: 'linear-gradient(135deg,rgba(26,61,43,.55),rgba(74,124,89,.35))',
  };
  return (
    <div className="p-card" onClick={() => onView(p)}>
      <div className="pc-image-premium" style={{ background: bgMap[p.id] || bgMap[1] }}>
        <span className="pc-emoji-premium">{p.emoji}</span>
        <span className={`pc-tag-premium ${tagClass[p.tag] || 'tag-new'}`}>{p.tag}</span>
      </div>
      <div className="pc-body-premium">
        <div className="pc-sub-p">{p.sub}</div>
        <div className="pc-name-p">{p.name}</div>
        <div className="pc-stars-p">
          <span className="s">★★★★★</span>
          <span className="c">({p.stock + 108} reviews)</span>
        </div>
        <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 18 }} onClick={e => e.stopPropagation()}>
          {p.sizes.map((s, i) => (
            <button key={i} className={`size-btn-p${sel === i ? ' active' : ''}`} onClick={() => setSel(i)}>
              {s.l}
            </button>
          ))}
        </div>
        <div className="pc-footer-p">
          <span className="pc-price-p">₹{p.sizes[sel].p.toLocaleString('en-IN')}</span>
          <button className="pc-add-p" onClick={e => { e.stopPropagation(); onAdd(p, sel); }}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   WHY AHAMLA
═══════════════════════════════════════════════════════════ */
const WHY_POINTS = [
  { icon: '🌿', title: 'Certified Organic Sourcing', desc: 'Every ingredient is sourced from FSSAI-certified organic farms in Rajasthan and Tamil Nadu — zero synthetic pesticides, zero GMO.' },
  { icon: '❄️', title: 'Cold-Processed to Preserve Nutrients', desc: 'Our proprietary low-heat stone-grinding process keeps temperature below 42°C, retaining up to 95% of natural enzymes, vitamins, and antioxidants.' },
  { icon: '🔬', title: 'Third-Party Lab Tested', desc: 'Every batch is independently tested at NABL-accredited labs for heavy metals, microbials, and nutrient potency. Certificates available on request.' },
  { icon: '♻️', title: 'Sustainable & Eco-Friendly', desc: 'Biodegradable packaging, carbon-neutral shipping, and direct farmer partnerships that ensure fair wages and regenerative land practices.' },
];
export function WhySection() {
  useReveal();
  return (
    <section id="why" style={{ padding: '100px 0', background: 'linear-gradient(180deg,#061209 0%,#0d2016 100%)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 800, height: 800, borderRadius: '50%', background: 'radial-gradient(circle,rgba(45,90,61,.1) 0%,transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 1220, margin: '0 auto', padding: '0 28px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
          {/* Visual */}
          <div className="reveal" style={{ position: 'relative', height: 480 }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 40, bottom: 40, background: 'linear-gradient(145deg,rgba(13,32,22,.9),rgba(18,44,28,.85))', border: '1px solid rgba(106,170,120,.18)', borderRadius: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, overflow: 'hidden' }}>
              <span style={{ fontSize: 96, animation: 'float 5.5s ease-in-out infinite' }}>🌱</span>
              <span style={{ fontFamily: 'var(--serif)', fontSize: 20, color: '#f0ede8', fontWeight: 700 }}>Farm to Shelf</span>
              <span style={{ fontSize: 12.5, color: 'rgba(240,237,232,.4)', textAlign: 'center', maxWidth: 200, lineHeight: 1.7 }}>From certified organic farms directly to your doorstep</span>
            </div>
            <div style={{ position: 'absolute', bottom: 0, right: 0, background: 'rgba(8,18,11,.92)', border: '1px solid rgba(106,170,120,.18)', borderRadius: 14, padding: '14px 18px', animation: 'floatSlow 6s ease-in-out infinite' }}>
              <div style={{ fontSize: 22, marginBottom: 6 }}>🔬</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 20, fontWeight: 700, color: '#e8c46a' }}>NABL</div>
              <div style={{ fontSize: 11, color: 'rgba(240,237,232,.4)' }}>Lab Certified</div>
            </div>
            <div style={{ position: 'absolute', top: 28, right: 10, background: 'rgba(8,18,11,.92)', border: '1px solid rgba(106,170,120,.18)', borderRadius: 14, padding: '14px 18px', animation: 'floatSlow 7s ease-in-out infinite .8s' }}>
              <div style={{ fontSize: 22, marginBottom: 6 }}>⭐</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 20, fontWeight: 700, color: '#e8c46a' }}>4.9/5</div>
              <div style={{ fontSize: 11, color: 'rgba(240,237,232,.4)' }}>Customer Rating</div>
            </div>
          </div>

          {/* Text */}
          <div className="reveal reveal-d2">
            <span className="sec-label">Why Choose Us</span>
            <h2 className="sec-title">Purity You Can<br /><em className="em">Trust, Always</em></h2>
            <div className="gold-rule" />
            <p style={{ color: 'rgba(240,237,232,.5)', fontSize: 15, lineHeight: 1.85, marginBottom: 30 }}>
              We believe nature already has the answer. Our job is simply to preserve it — no shortcuts, no compromises.
            </p>
            {WHY_POINTS.map((pt, i) => (
              <div key={i} className="why-pt">
                <div className="why-icon-box">{pt.icon}</div>
                <div>
                  <div className="why-pt-title">{pt.title}</div>
                  <div className="why-pt-desc">{pt.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   PROCESS
═══════════════════════════════════════════════════════════ */
const STEPS = [
  { num: '01', emoji: '🌱', title: 'Organic Farming', desc: 'Handpicked from 30-year-old trees on certified organic farms at 900m altitude — zero pesticides, zero GMO.' },
  { num: '02', emoji: '☀️', title: 'Sun Drying',      desc: 'Naturally shade-dried below 42°C to lock in all enzymes, vitamins, and bioactive compounds at peak potency.' },
  { num: '03', emoji: '⚙️', title: 'Cold Stone-Grinding', desc: 'Traditional granite stone mills grind the dried fruit into silky fine powder without heat or friction degradation.' },
  { num: '04', emoji: '🔬', title: 'Lab Testing & QC', desc: 'Every batch sent to NABL-certified independent labs. Passed = shipped. Failed = discarded. No exceptions.' },
];
export function ProcessSection() {
  return (
    <section id="process" style={{ padding: '100px 0', background: '#061209' }}>
      <div style={{ maxWidth: 1220, margin: '0 auto', padding: '0 28px' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }} className="reveal">
          <span className="sec-label">How We Do It</span>
          <h2 className="sec-title">From Farm to<br /><em className="em">Your Table</em></h2>
          <div className="gold-rule center" />
          <p style={{ color: 'rgba(240,237,232,.45)', fontSize: 15, maxWidth: 420, margin: '0 auto', lineHeight: 1.8 }}>
            A meticulous 4-step process that we never rush, because your health deserves nothing less.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 22, position: 'relative' }}>
          <div style={{ position: 'absolute', top: 44, left: '14%', right: '14%', height: 1, background: 'linear-gradient(90deg,transparent,rgba(106,170,120,.18),rgba(106,170,120,.18),transparent)' }} />
          {STEPS.map((s, i) => (
            <div key={i} className={`step-c reveal reveal-d${i + 1}`}>
              <div className="step-num-c">{s.num}</div>
              <span className="step-emoji-c">{s.emoji}</span>
              <div className="step-title-c">{s.title}</div>
              <div className="step-desc-c">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   REVIEWS
═══════════════════════════════════════════════════════════ */
const REVIEWS = [
  { stars: 5, text: '"I\'ve been using Ahamla\'s Amla powder for 4 months and the difference in my hair is unbelievable. Thick, shiny, and barely any hairfall. Will never switch to anything else!"', name: 'Priya Sharma', loc: 'Mumbai · Verified Purchase', badge: 'Hair Care', initial: 'P' },
  { stars: 5, text: '"As a nutritionist, I\'ve tried every Moringa brand. Ahamla\'s colour, aroma, and lab reports are in a league of their own. I now recommend it to all my clients."', name: 'Dr. Ananya Menon', loc: 'Bangalore · Nutritionist', badge: 'Professional', initial: 'A' },
  { stars: 5, text: '"Ordered the Combo pack for my whole family. Premium packaging, genuine product, excellent service. My 65-year-old mother says she feels more energetic already!"', name: 'Rahul Nair', loc: 'Kochi · Verified Purchase', badge: 'Family Pack', initial: 'R' },
];
export function ReviewsSection() {
  return (
    <section id="reviews" style={{ padding: '100px 0', background: 'linear-gradient(180deg,#0a180f 0%,#061209 100%)' }}>
      <div style={{ maxWidth: 1220, margin: '0 auto', padding: '0 28px' }}>
        <div style={{ textAlign: 'center', marginBottom: 52 }} className="reveal">
          <span className="sec-label">Customer Love</span>
          <h2 className="sec-title">2,400+ Stories of<br /><em className="em">Real Transformation</em></h2>
          <div className="gold-rule center" />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginTop: 6 }}>
            <span style={{ fontFamily: 'var(--serif)', fontSize: 40, fontWeight: 800, color: '#e8c46a' }}>4.9</span>
            <div>
              <div style={{ color: '#d4a43c', fontSize: 22, letterSpacing: 3 }}>★★★★★</div>
              <div style={{ fontSize: 12, color: 'rgba(240,237,232,.35)', marginTop: 3 }}>Based on 2,400+ verified reviews</div>
            </div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 22 }}>
          {REVIEWS.map((r, i) => (
            <div key={i} className={`rv-card reveal reveal-d${i + 1}`}>
              <div className="rv-stars-c">{'★'.repeat(r.stars)}</div>
              <p className="rv-text-c">{r.text}</p>
              <div className="rv-foot-c">
                <div className="rv-av">{r.initial}</div>
                <div>
                  <div className="rv-name-c">{r.name}</div>
                  <div className="rv-loc-c">{r.loc}</div>
                </div>
                <span className="rv-badge-c">{r.badge}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   ECO / SUSTAINABILITY
═══════════════════════════════════════════════════════════ */
export function EcoSection() {
  return (
    <section id="eco" style={{ background: 'linear-gradient(135deg,#1a3d2b 0%,#0d2016 40%,#1a3220 100%)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 120% at 80% 50%,rgba(191,122,51,.1) 0%,transparent 60%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 1220, margin: '0 auto', padding: '0 28px', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center', padding: '90px 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }} className="reveal">
            {[{ icon:'🌱', val:'200+', lbl:'Farmer Families' }, { icon:'♻️', val:'100%', lbl:'Biodegradable Packaging' }, { icon:'🌍', val:'Zero', lbl:'Carbon Shipping' }, { icon:'💧', val:'40%', lbl:'Less Water Used' }].map((s,i) => (
              <div key={i} className="eco-stat-c">
                <span className="icon">{s.icon}</span>
                <span className="val">{s.val}</span>
                <span className="lbl">{s.lbl}</span>
              </div>
            ))}
          </div>
          <div className="reveal reveal-d2">
            <span className="sec-label" style={{ color: '#e8c46a' }}>Our Mission</span>
            <h2 className="sec-title" style={{ color: '#fff' }}>Good for You.<br /><em className="em">Good for the Earth.</em></h2>
            <div className="gold-rule" />
            <p style={{ color: 'rgba(255,255,255,.55)', fontSize: 15, lineHeight: 1.85, marginBottom: 22 }}>
              Ahamla was founded on a simple belief: that the most powerful medicines grow in the earth. We partner directly with 200+ smallholder farming families across India, ensuring fair wages and regenerative agricultural practices.
            </p>
            <p style={{ color: 'rgba(255,255,255,.45)', fontSize: 14, lineHeight: 1.8, marginBottom: 26 }}>
              For every order placed, we plant one tree through our partnership with the Grow-Trees Foundation — 85,000+ trees planted and counting.
            </p>
            <div>
              {['🌿 FSSAI Certified','🔬 NABL Lab Tested','♻️ Eco-Packaged','🌳 Tree Planting Partner','🇮🇳 Made in India'].map(b => (
                <span key={b} className="eco-badge-c">{b}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   NEWSLETTER
═══════════════════════════════════════════════════════════ */
export function NewsletterSection({ onSubscribe }) {
  const [email, setEmail] = useState('');
  const [done, setDone]   = useState(false);
  const handle = (e) => {
    e.preventDefault();
    setDone(true); setEmail('');
    onSubscribe && onSubscribe();
  };
  return (
    <section id="newsletter" style={{ padding: '64px 0', background: '#061209' }}>
      <div style={{ maxWidth: 1220, margin: '0 auto', padding: '0 28px' }}>
        <div className="nl-box-c reveal">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', borderRadius: 99, background: 'rgba(106,170,120,.08)', border: '1px solid rgba(106,170,120,.2)', color: '#9fd4a8', fontSize: 11.5, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 20 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#6aaa78', animation: 'pulse 1.8s infinite', display: 'inline-block' }} />
            Exclusive Members Offer
          </div>
          <h2 className="nl-title-c">Get 15% Off Your First Order</h2>
          <p className="nl-sub-c">Join 50,000+ wellness enthusiasts. Weekly tips, recipes, and exclusive offers — no spam, ever.</p>
          {!done ? (
            <form onSubmit={handle} style={{ display: 'flex', gap: 12, maxWidth: 460, margin: '0 auto 22px' }}>
              <input className="nl-inp-c" type="email" placeholder="your@email.com" required value={email} onChange={e => setEmail(e.target.value)} />
              <button type="submit" className="btn-premium-gold" style={{ whiteSpace: 'nowrap' }}>Subscribe</button>
            </form>
          ) : (
            <div style={{ margin: '0 auto 22px', maxWidth: 460, padding: '14px 20px', background: 'rgba(106,170,120,.15)', border: '1px solid rgba(106,170,120,.3)', borderRadius: 12, color: '#9fd4a8', fontSize: 14 }}>
              🎉 Welcome to the family! Your 15% off code is on its way to your inbox.
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 24, flexWrap: 'wrap' }}>
            {['✓ 15% off coupon instantly','✓ Weekly wellness tips','✓ Unsubscribe anytime'].map(p => (
              <span key={p} style={{ fontSize: 13, color: 'rgba(240,237,232,.4)', display: 'flex', alignItems: 'center', gap: 6 }}>{p}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   PREMIUM FOOTER
═══════════════════════════════════════════════════════════ */
const FOOTER_LINKS = {
  Shop:    ['Amla Powder','Moringa Powder','Wellness Combo','Amla Capsules','Gift Sets'],
  Company: ['Our Story','How We Make It','Sustainability','Blog','Careers'],
  Support: ['FAQ','Track Your Order','Returns & Refunds','Contact Us','Privacy Policy'],
};
export function PremiumFooter() {
  return (
    <footer className="premium-footer">
      <div style={{ maxWidth: 1220, margin: '0 auto', padding: '0 28px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 52, padding: '70px 0 52px' }}>
          {/* Brand */}
          <div>
            <div className="ft-logo">Ahamla</div>
            <span className="ft-tagline">Pure Nature</span>
            <p className="ft-desc">Premium Amla &amp; Moringa superfoods from certified organic farms. Cold-processed. Lab tested. Loved by 50,000+ customers.</p>
            <div style={{ display: 'flex', gap: 10 }}>
              {['📸','📘','▶️','💬'].map((s,i) => <button key={i} className="social-c">{s}</button>)}
            </div>
          </div>
          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([col, links]) => (
            <div key={col}>
              <div className="ft-col-h">{col}</div>
              {links.map(l => <span key={l} className="ft-link">{l}</span>)}
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,.06)', padding: '22px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <p style={{ fontSize: 12.5, color: 'rgba(240,237,232,.3)' }}>© 2025 Ahamla Natural Foods Pvt. Ltd. All rights reserved.</p>
          <div>
            {['FSSAI Licensed','GMP Certified','Organic India'].map(c => <span key={c} className="ft-cert">{c}</span>)}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════════
   FULL PAGE ASSEMBLY — use this in App.jsx
   Replace your existing <CustSite /> with <PremiumCustSite />
═══════════════════════════════════════════════════════════ */
export function PremiumCustSite({ products, user, cart, onAddToCart, onViewProduct, onCartOpen, onAuthOpen, onLogout, onSubscribe }) {
  useReveal();
  const featured = products?.[2]; // Combo pack as featured

  return (
    <>
      <PremiumStyles />
      <PremiumNav user={user} cart={cart} onCartOpen={onCartOpen} onAuthOpen={onAuthOpen} onLogout={onLogout} />
      <PremiumHero onShop={() => document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' })} featuredProduct={featured} onAddToCart={(p) => onAddToCart && onAddToCart(p, 0)} />
      <MarqueeStrip />

      {/* Products */}
      <section id="products" style={{ padding: '100px 0', background: 'linear-gradient(180deg,#061209 0%,#0a180f 50%,#061209 100%)' }}>
        <div style={{ maxWidth: 1220, margin: '0 auto', padding: '0 28px' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }} className="reveal">
            <span className="sec-label">Our Collection</span>
            <h2 className="sec-title">Nature's Finest,<br /><em className="em">Crafted for You</em></h2>
            <div className="gold-rule center" />
            <p style={{ color: 'rgba(240,237,232,.45)', fontSize: 15, maxWidth: 460, margin: '0 auto', lineHeight: 1.8 }}>
              Every product sourced from organic farms, cold-processed to retain maximum nutrients, and third-party lab tested for purity.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(264px,1fr))', gap: 24 }}>
            {(products || []).map((p, i) => (
              <div key={p.id} className={`reveal reveal-d${Math.min(i + 1, 4)}`}>
                <PremiumProductCard p={p} onAdd={onAddToCart} onView={onViewProduct} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhySection />
      <ProcessSection />
      <ReviewsSection />
      <EcoSection />
      <NewsletterSection onSubscribe={onSubscribe} />
      <PremiumFooter />
    </>
  );
}
