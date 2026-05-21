import { useState, useEffect, useRef, useCallback, createContext, useContext } from "react";

/* ═══════════════════════════════════════════════
   GLOBAL STYLES
═══════════════════════════════════════════════ */
function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      :root {
        --cream:#faf6ef; --ivory:#f2ebe0; --white:#fff;
        --forest:#1a3d2b; --moss:#2d5a3d; --sage:#4a7c59; --leaf:#6aaa78; --mint:#a5d4ae; --pale:#d8edd9;
        --amber:#bf7a33; --gold:#d4a43c; --honey:#e8c46a;
        --earth:#3d2416; --bark:#5c3d28; --sand:#c4a882;
        --text:#1e1a16; --muted:#7a6e62; --border:rgba(74,124,89,.14);
        --a-bg:#080f0b; --a-surf:#0e1a11; --a-card:#121f15;
        --a-brd:rgba(74,154,98,.22); --a-txt:#c8e6cc; --a-mut:#4e6e56;
        --a-gold:#c8883a; --a-leaf:#3d9455; --a-red:#d94f4f; --a-blue:#4a8fd4;
        --r:16px; --sh:0 2px 18px rgba(26,61,43,.07); --shL:0 8px 40px rgba(26,61,43,.14);
        --serif:'Playfair Display',Georgia,serif; --sans:'DM Sans',system-ui,sans-serif;
      }
      html { scroll-behavior:smooth; }
      body { font-family:var(--sans); background:var(--cream); color:var(--text); overflow-x:hidden; }
      input,select,textarea,button { font-family:var(--sans); }
      ::-webkit-scrollbar { width:5px; }
      ::-webkit-scrollbar-track { background:transparent; }
      ::-webkit-scrollbar-thumb { background:var(--mint); border-radius:99px; }

      @keyframes fadeUp  { from{opacity:0;transform:translateY(22px)} to{opacity:1;transform:translateY(0)} }
      @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
      @keyframes slideL  { from{transform:translateX(110%);opacity:0} to{transform:translateX(0);opacity:1} }
      @keyframes slideOut{ from{transform:translateX(0);opacity:1} to{transform:translateX(110%);opacity:0} }
      @keyframes spin    { to{transform:rotate(360deg)} }
      @keyframes float   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
      @keyframes popIn   { 0%{transform:scale(0)} 70%{transform:scale(1.2)} 100%{transform:scale(1)} }
      @keyframes orderDrop{from{opacity:0;transform:translateY(-14px)} to{opacity:1;transform:translateY(0)} }
      @keyframes growBar { from{width:0} to{} }
      @keyframes pulse   { 0%,100%{opacity:1} 50%{opacity:.4} }
      @keyframes ringPop { 0%{transform:scale(.8);opacity:0} 60%{transform:scale(1.15)} 100%{transform:scale(1);opacity:1} }

      .fu  { animation:fadeUp  .5s cubic-bezier(.22,.9,.42,1) both; }
      .fi  { animation:fadeIn  .35s ease both; }
      .gold-grad  { background:linear-gradient(135deg,var(--amber),var(--gold)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }

      /* ── Buttons ── */
      .btn { display:inline-flex; align-items:center; gap:8px; padding:11px 22px; border-radius:11px; border:none; font-size:14px; font-weight:600; cursor:pointer; transition:all .2s ease; }
      .btn-forest { background:var(--forest); color:var(--cream); }
      .btn-forest:hover { background:var(--moss); transform:translateY(-1px); box-shadow:0 5px 18px rgba(26,61,43,.28); }
      .btn-amber  { background:linear-gradient(135deg,var(--amber),#d4883f); color:#fff; }
      .btn-amber:hover  { filter:brightness(1.07); transform:translateY(-1px); box-shadow:0 5px 18px rgba(192,120,50,.3); }
      .btn-outline{ background:transparent; color:var(--forest); border:1.5px solid var(--forest); }
      .btn-outline:hover{ background:var(--forest); color:var(--cream); }
      .btn-sm { padding:7px 16px; font-size:13px; }
      .btn-lg { padding:14px 34px; font-size:15.5px; }

      /* ── Customer card ── */
      .c-card { background:var(--white); border:1px solid var(--border); border-radius:var(--r); box-shadow:var(--sh); transition:box-shadow .25s,transform .25s; }
      .c-card:hover { box-shadow:var(--shL); transform:translateY(-3px); }

      /* ── Inputs ── */
      .inp   { width:100%; background:var(--ivory); border:1.5px solid var(--border); border-radius:11px; padding:11px 15px; font-size:14px; color:var(--text); transition:border-color .2s,background .2s; }
      .inp:focus { outline:none; border-color:var(--sage); background:var(--white); }
      .inp::placeholder { color:var(--muted); }
      .a-inp { width:100%; background:rgba(255,255,255,.04); border:1px solid var(--a-brd); border-radius:10px; padding:10px 14px; color:var(--a-txt); font-size:13.5px; transition:border-color .2s; }
      .a-inp:focus { outline:none; border-color:var(--a-leaf); }
      .a-inp::placeholder { color:var(--a-mut); }

      /* ── Badge ── */
      .badge { display:inline-flex; align-items:center; gap:4px; padding:3px 10px; border-radius:99px; font-size:11px; font-weight:600; letter-spacing:.3px; }
      .bg-forest  { background:rgba(26,61,43,.1);    color:var(--forest); }
      .bg-amber   { background:rgba(191,122,51,.12); color:var(--amber); }
      .bg-success { background:rgba(74,124,89,.13);  color:var(--sage); }
      .bg-danger  { background:rgba(200,60,60,.12);  color:#c83c3c; }
      .bg-warning { background:rgba(192,123,53,.12); color:#c07b35; }
      .bg-muted   { background:rgba(122,110,98,.1);  color:var(--muted); }
      .bg-blue    { background:rgba(74,143,212,.12); color:var(--a-blue); }

      hr { border:none; border-top:1px solid var(--border); }
      .a-hr { border:none; border-top:1px solid var(--a-brd); }

      /* ── Admin cards ── */
      .a-card { background:var(--a-card); border:1px solid var(--a-brd); border-radius:var(--r); transition:border-color .2s; }
      .a-card:hover { border-color:rgba(74,154,98,.38); }

      /* ── Sidebar link ── */
      .sl { display:flex; align-items:center; gap:11px; padding:10px 13px; border-radius:10px; font-size:13.5px; color:var(--a-mut); cursor:pointer; transition:all .18s; border:1px solid transparent; margin:1px 0; }
      .sl:hover { color:var(--a-txt); background:rgba(61,148,85,.08); }
      .sl.on { color:#7fd68c; background:rgba(61,148,85,.12); border-color:rgba(61,148,85,.22); }

      /* ── Table ── */
      .tbl { width:100%; border-collapse:collapse; }
      .tbl th { text-align:left; padding:10px 13px; font-size:11px; font-weight:600; color:var(--a-mut); text-transform:uppercase; letter-spacing:.8px; border-bottom:1px solid var(--a-brd); white-space:nowrap; }
      .tbl td { padding:13px 13px; font-size:13.5px; color:var(--a-txt); border-bottom:1px solid rgba(61,148,85,.08); vertical-align:middle; }
      .tbl tr:hover td { background:rgba(61,148,85,.04); }
      .tbl tr:last-child td { border-bottom:none; }

      /* ── Toast ── */
      .toast-wrap { position:fixed; top:18px; right:18px; z-index:9999; display:flex; flex-direction:column; gap:9px; pointer-events:none; }
      .toast { width:320px; border-radius:14px; padding:14px 16px; display:flex; gap:11px; align-items:flex-start; pointer-events:all; cursor:pointer; }
      .toast.tin  { animation:slideL  .32s cubic-bezier(.22,.9,.42,1) both; }
      .toast.tout { animation:slideOut .26s ease both; }

      /* ── Order ring popup ── */
      .order-ring { animation:ringPop .45s cubic-bezier(.22,.9,.42,1) both; }
      .order-row  { animation:orderDrop .4s cubic-bezier(.22,.9,.42,1) both; }

      /* ── Progress ── */
      .prog { height:5px; border-radius:99px; overflow:hidden; background:rgba(61,148,85,.14); }
      .prog-fill { height:100%; border-radius:99px; background:linear-gradient(90deg,var(--a-leaf),#5dba7a); animation:growBar .9s ease; }

      /* ── Misc ── */
      .stars { color:#d4a43c; font-size:14px; letter-spacing:1px; }
      .live-dot { width:8px; height:8px; border-radius:50%; background:#3dba5a; animation:pulse 1.4s infinite; display:inline-block; }
      .notif-badge { position:absolute; top:-4px; right:-4px; width:18px; height:18px; background:var(--a-red); border-radius:50%; font-size:10px; display:flex; align-items:center; justify-content:center; color:#fff; font-weight:700; animation:popIn .3s ease; }
      .hero-bg { background:linear-gradient(155deg,rgba(26,61,43,.93) 0%,rgba(45,90,61,.86) 45%,rgba(191,122,51,.4) 100%),linear-gradient(to right,#1a3d2b 0%,#2d5a3d 60%,#4a7c59 100%); }
      .leaf-pattern { background-image:radial-gradient(ellipse 70% 50% at 5% 10%,rgba(74,124,89,.07) 0%,transparent 55%),radial-gradient(ellipse 50% 70% at 95% 90%,rgba(191,122,51,.05) 0%,transparent 55%); }

      /* ── Empty state ── */
      .empty-state { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:60px 24px; color:var(--a-mut); text-align:center; gap:14px; }
      .empty-state .e-icon { font-size:52px; opacity:.5; }
      .empty-state .e-title { font-family:var(--serif); font-size:20px; color:var(--a-txt); opacity:.6; }
      .empty-state .e-sub   { font-size:13px; max-width:260px; line-height:1.7; opacity:.7; }

      @media(max-width:768px) { .hide-mob { display:none !important; } }
    `}</style>
  );
}

/* ═══════════════════════════════════════════════
   REAL-TIME ORDER STORE (shared context)
   This is the single source of truth.
   Customer checkout → writes here.
   Admin panel       → reads here in real time.
═══════════════════════════════════════════════ */
const OrderStore = createContext(null);

function OrderProvider({ children }) {
  const [orders, setOrders]               = useState([]);
  const [newOrderAlert, setNewOrderAlert] = useState(null);
  const [products, setProducts]           = useState(PRODUCTS); // admin-controlled catalog
  const orderIdRef = useRef(1000);

  const placeOrder = useCallback((orderData) => {
    const id = `#AH${++orderIdRef.current}`;
    const now = new Date();
    const order = {
      ...orderData, id,
      status: "processing",
      placedAt: now,
      month: now.getMonth(),
      year: now.getFullYear(),
      dateLabel: now.toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"numeric" }),
      timeLabel: now.toLocaleTimeString("en-IN", { hour:"2-digit", minute:"2-digit" }),
      isNew: true,
    };
    setOrders(prev => [order, ...prev]);
    // deduct stock for ordered items
    setProducts(prev => prev.map(p => {
      const ordered = orderData.items?.filter(i => i.id === p.id).reduce((s,i) => s+i.qty, 0) || 0;
      return ordered > 0 ? { ...p, stock: Math.max(0, p.stock - ordered) } : p;
    }));
    setNewOrderAlert(order);
    setTimeout(() => setNewOrderAlert(null), 100);
    return order;
  }, []);

  const updateStatus = useCallback((orderId, status) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status, isNew: false } : o));
  }, []);

  const clearNew = useCallback((orderId) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, isNew: false } : o));
  }, []);

  return (
    <OrderStore.Provider value={{ orders, placeOrder, updateStatus, clearNew, newOrderAlert, products, setProducts }}>
      {children}
    </OrderStore.Provider>
  );
}

/* ═══════════════════════════════════════════════
   NOTIFICATION HOOK
═══════════════════════════════════════════════ */
function useNotif() {
  const [toasts, setToasts] = useState([]);
  const [bell, setBell]     = useState([]);
  const ref = useRef(0);
  const push = useCallback((n) => {
    const id = ++ref.current;
    const item = { ...n, id, exiting:false, time:new Date() };
    setToasts(t => [item, ...t].slice(0, 5));
    setBell(b  => [item, ...b].slice(0, 40));
    setTimeout(() => dismiss(id), 5000);
  }, []);
  const dismiss = useCallback((id) => {
    setToasts(t => t.map(x => x.id === id ? { ...x, exiting:true } : x));
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 280);
  }, []);
  const [unread, setUnread] = useState(0);
  useEffect(() => { setUnread(bell.filter(b => !b.read).length); }, [bell]);
  const markRead = () => { setBell(b => b.map(x => ({ ...x, read:true }))); setUnread(0); };
  return { toasts, push, dismiss, bell, unread, markRead };
}

/* ═══════════════════════════════════════════════
   TOAST + BELL
═══════════════════════════════════════════════ */
function ToastWrap({ toasts, dismiss }) {
  const colors = {
    order:   { bg:"rgba(18,42,24,.97)", bdr:"rgba(61,148,85,.35)" },
    payment: { bg:"rgba(18,42,24,.97)", bdr:"rgba(74,143,212,.35)" },
    info:    { bg:"rgba(18,42,24,.97)", bdr:"rgba(61,148,85,.25)" },
    error:   { bg:"rgba(80,20,20,.97)", bdr:"rgba(200,60,60,.35)" },
  };
  const icons = { order:"🛍️", payment:"💳", info:"🌿", error:"⚠️" };
  return (
    <div className="toast-wrap">
      {toasts.map(t => {
        const c = colors[t.type] || colors.info;
        return (
          <div key={t.id} className={`toast ${t.exiting ? "tout" : "tin"}`}
            style={{ background:c.bg, border:`1px solid ${c.bdr}`, backdropFilter:"blur(14px)" }}
            onClick={() => dismiss(t.id)}>
            <span style={{ fontSize:22, flexShrink:0 }}>{icons[t.type] || "🔔"}</span>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:600, color:"#e8f5eb", marginBottom:2 }}>{t.title}</div>
              <div style={{ fontSize:12, color:"#7aaa82" }}>{t.body}</div>
            </div>
            <span style={{ color:"#4a6a52", fontSize:18, lineHeight:1 }}>×</span>
          </div>
        );
      })}
    </div>
  );
}

function BellBtn({ unread, bell, markRead }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();
  useEffect(() => {
    const fn = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", fn); return () => document.removeEventListener("mousedown", fn);
  }, []);
  return (
    <div ref={ref} style={{ position:"relative" }}>
      <button onClick={() => { setOpen(o => !o); markRead(); }}
        style={{ background:"rgba(255,255,255,.05)", border:"1px solid var(--a-brd)", borderRadius:10, width:40, height:40, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", fontSize:17, position:"relative" }}>
        🔔
        {unread > 0 && <span className="notif-badge" key={unread}>{unread > 9 ? "9+" : unread}</span>}
      </button>
      {open && (
        <div className="fi" style={{ position:"absolute", right:0, top:48, width:310, background:"var(--a-surf)", border:"1px solid var(--a-brd)", borderRadius:14, overflow:"hidden", zIndex:300 }}>
          <div style={{ padding:"11px 16px", borderBottom:"1px solid var(--a-brd)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <span style={{ fontSize:13, fontWeight:600, color:"var(--a-txt)" }}>Order Alerts</span>
            <div style={{ display:"flex", alignItems:"center", gap:6 }}>
              <span className="live-dot" /><span style={{ fontSize:11, color:"#3dba5a" }}>LIVE</span>
            </div>
          </div>
          <div style={{ maxHeight:300, overflowY:"auto" }}>
            {bell.length === 0
              ? <div style={{ padding:"24px", textAlign:"center", color:"var(--a-mut)", fontSize:13 }}>
                  No orders yet.<br /><span style={{ fontSize:12 }}>Orders from your store will appear here.</span>
                </div>
              : bell.map(n => (
                <div key={n.id} style={{ padding:"10px 15px", borderBottom:"1px solid rgba(61,148,85,.07)", display:"flex", gap:10, background: n.read ? "transparent" : "rgba(61,148,85,.05)" }}>
                  <span style={{ fontSize:18 }}>{n.type === "order" ? "🛍️" : n.type === "payment" ? "💳" : "🌿"}</span>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:12.5, fontWeight:500, color:"var(--a-txt)" }}>{n.title}</div>
                    <div style={{ fontSize:11.5, color:"var(--a-mut)", marginTop:2 }}>{n.body}</div>
                    <div style={{ fontSize:11, color:"rgba(74,154,98,.5)", marginTop:3 }}>{n.time?.toLocaleTimeString()}</div>
                  </div>
                  {!n.read && <div style={{ width:7, height:7, background:"#3dba5a", borderRadius:"50%", marginTop:4, flexShrink:0 }} />}
                </div>
              ))
            }
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   PRODUCTS DATA
═══════════════════════════════════════════════ */
const PRODUCTS = [
  {
    id:1, name:"Amla Powder", sub:"Wild-Harvested Indian Gooseberry",
    desc:"Pure cold-ground Amla from certified organic farms in Rajasthan. 20× more Vitamin C than oranges, rich in tannins and gallic acid. Zero additives, zero fillers.",
    detail:"Sourced from 30+ year old Amla trees at 900m altitude. Sun-dried, stone-ground. Lab tested every batch.",
    emoji:"🫐", color:"#2d5a3d", bg:"linear-gradient(135deg,#d8edd9,#eef7ef)",
    sizes:[{l:"100g",p:299},{l:"250g",p:649},{l:"500g",p:1149}],
    tag:"Bestseller", benefits:["Vitamin C 600mg/100g","Immunity Boost","Hair & Scalp","Anti-ageing"],
    inStock:true, stock:234, category:"Amla",
  },
  {
    id:2, name:"Moringa Powder", sub:"Drumstick Leaf Superfood",
    desc:"Premium Moringa oleifera leaf powder from Thoothukudi, Tamil Nadu. 92 nutrients, 46 antioxidants, all 9 essential amino acids. Nature's multivitamin.",
    detail:"Leaves hand-harvested at dawn, shade-dried at <40°C to retain chlorophyll. 4× calcium of milk, 7× Vit C of oranges.",
    emoji:"🌿", color:"#1a3d2b", bg:"linear-gradient(135deg,#c8e6cc,#dff0e2)",
    sizes:[{l:"100g",p:249},{l:"250g",p:549},{l:"500g",p:999}],
    tag:"Superfood", benefits:["92 Nutrients","Complete Protein","Energy & Focus","Detox & Cleanse"],
    inStock:true, stock:187, category:"Moringa",
  },
  {
    id:3, name:"Amla + Moringa Combo", sub:"The Wellness Power Duo",
    desc:"250g Amla + 250g Moringa. Amla's Vitamin C enhances Moringa's iron absorption by 3×. The synergy is scientifically proven and customer-loved.",
    detail:"Free linen storage pouch included. Recommended: ½ tsp Amla + ½ tsp Moringa in warm water or smoothie daily.",
    emoji:"🌾", color:"#bf7a33", bg:"linear-gradient(135deg,#f5e6c8,#faefd8)",
    sizes:[{l:"250g each",p:1099},{l:"500g each",p:1999}],
    tag:"Most Popular", benefits:["Best Value","Iron + Vit C Synergy","Hair, Skin & Gut","Complete Wellness"],
    inStock:true, stock:89, category:"Combo",
  },
  {
    id:4, name:"Amla Capsules", sub:"Standardised Extract · 500mg",
    desc:"500mg standardised Amla extract per veg capsule with guaranteed 45% natural Vitamin C. No fillers, no binders. Convenient daily wellness.",
    detail:"HPMC vegetarian capsules. 60 or 120 count. Shelf stable 24 months.",
    emoji:"💊", color:"#4a7c59", bg:"linear-gradient(135deg,#e2f0e5,#eef6ef)",
    sizes:[{l:"60 Caps",p:449},{l:"120 Caps",p:849}],
    tag:"New", benefits:["45% Vit C","No Additives","Vegan Capsule","Lab Certified"],
    inStock:true, stock:156, category:"Capsules",
  },
];

/* ═══════════════════════════════════════════════
   CUSTOMER SITE
═══════════════════════════════════════════════ */
function CustNav({ user, cart, onCartOpen, onAuthOpen, onLogout }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn); return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav style={{ position:"sticky", top:0, zIndex:100,
      background: scrolled ? "rgba(250,246,239,.96)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      transition:"all .3s ease" }}>
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px", height:64, display:"flex", alignItems:"center", justifyContent:"space-between", gap:16 }}>
        <div style={{ fontFamily:"var(--serif)", fontSize:25, fontWeight:700, letterSpacing:1.5, color: scrolled ? "var(--forest)" : "var(--cream)", transition:"color .3s", cursor:"pointer" }}>
          Ahamla<span style={{ color:scrolled?"var(--amber)":"var(--honey)", fontSize:8, letterSpacing:3, fontStyle:"italic", display:"block", fontWeight:400, marginTop:-5 }}>PURE NATURE</span>
        </div>
        <div className="hide-mob" style={{ display:"flex", gap:26, alignItems:"center" }}>
          {["Products","Benefits","Our Story","Reviews"].map(l => (
            <span key={l} style={{ fontSize:14, cursor:"pointer", fontWeight:500, color: scrolled ? "var(--muted)" : "rgba(255,255,255,.75)", transition:"color .2s" }}
              onMouseEnter={e=>e.target.style.color=scrolled?"var(--forest)":"#fff"}
              onMouseLeave={e=>e.target.style.color=scrolled?"var(--muted)":"rgba(255,255,255,.75)"}>{l}</span>
          ))}
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          {user
            ? <button className="btn btn-sm" style={{ background: scrolled?"rgba(26,61,43,.08)":"rgba(255,255,255,.14)", color: scrolled?"var(--forest)":"#fff", border: scrolled?"1px solid var(--border)":"1px solid rgba(255,255,255,.2)" }} onClick={onLogout}>
                {user.name.split(" ")[0]} ↗
              </button>
            : <button className="btn btn-sm" style={{ background: scrolled?"rgba(26,61,43,.08)":"rgba(255,255,255,.14)", color: scrolled?"var(--forest)":"#fff", border: scrolled?"1px solid var(--border)":"1px solid rgba(255,255,255,.2)" }} onClick={()=>onAuthOpen("signin")}>
                Sign In
              </button>
          }
          <button onClick={onCartOpen} style={{ background: scrolled?"var(--forest)":"rgba(255,255,255,.18)", border:"none", borderRadius:10, width:42, height:42, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, position:"relative", color:"#fff", transition:"background .3s" }}>
            🛒
            {cart.length > 0 && <span className="notif-badge" style={{ background:"var(--amber)", color:"#fff" }}>{cart.length}</span>}
          </button>
        </div>
      </div>
    </nav>
  );
}

function Hero({ onShop }) {
  return (
    <section className="hero-bg" style={{ minHeight:"90vh", display:"flex", alignItems:"center", marginTop:-64, paddingTop:64, position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:"-20%", right:"-8%", width:560, height:560, borderRadius:"50%", border:"1px solid rgba(255,255,255,.06)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", bottom:"10%", left:"-5%", width:300, height:300, borderRadius:"50%", border:"1px solid rgba(255,255,255,.04)", pointerEvents:"none" }} />
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"60px 24px", width:"100%", position:"relative", zIndex:1 }}>
        <div style={{ maxWidth:620 }}>
          <div className="fu" style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(255,255,255,.1)", border:"1px solid rgba(255,255,255,.18)", borderRadius:99, padding:"6px 16px", fontSize:12.5, color:"var(--honey)", letterSpacing:.7, marginBottom:26, backdropFilter:"blur(8px)" }}>
            🌿 100% Natural · Certified Organic · Lab Tested
          </div>
          <h1 className="fu" style={{ animationDelay:".08s", fontFamily:"var(--serif)", fontSize:"clamp(42px,5.5vw,74px)", lineHeight:1.08, fontWeight:700, color:"#fff", marginBottom:20, letterSpacing:-.5 }}>
            Harness the<br /><em>Ancient Power</em> of<br />
            <span style={{ color:"var(--honey)" }}>Amla & Moringa</span>
          </h1>
          <p className="fu" style={{ animationDelay:".15s", fontSize:16.5, color:"rgba(255,255,255,.72)", lineHeight:1.78, maxWidth:490, marginBottom:36 }}>
            Two of nature's most potent superfoods — cold-processed and stone-ground to preserve every nutrient. Pure. Potent. Proven.
          </p>
          <div className="fu" style={{ animationDelay:".22s", display:"flex", gap:13, flexWrap:"wrap" }}>
            <button className="btn btn-lg" style={{ background:"var(--honey)", color:"var(--earth)", fontWeight:700 }} onClick={onShop}>Shop Now →</button>
            <button className="btn btn-lg" style={{ background:"rgba(255,255,255,.12)", color:"#fff", border:"1px solid rgba(255,255,255,.22)", backdropFilter:"blur(8px)" }}>Our Story</button>
          </div>
          <div className="fu" style={{ animationDelay:".3s", display:"flex", gap:28, marginTop:42 }}>
            {[["50,000+","Happy Customers"],["2,400+","5-Star Reviews"],["4+","Years Trusted"]].map(([v,l]) => (
              <div key={l}>
                <div style={{ fontFamily:"var(--serif)", fontSize:24, fontWeight:700, color:"var(--honey)" }}>{v}</div>
                <div style={{ fontSize:13, color:"rgba(255,255,255,.55)", marginTop:2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ p, onAdd, onView }) {
  const [sel, setSel] = useState(0);
  return (
    <div className="c-card" style={{ overflow:"hidden", cursor:"pointer" }} onClick={() => onView(p)}>
      <div style={{ background:p.bg, aspectRatio:"1", display:"flex", alignItems:"center", justifyContent:"center", position:"relative", fontSize:80 }}>
        <span style={{ animation:"float 4s ease-in-out infinite" }}>{p.emoji}</span>
        <span className="badge bg-amber" style={{ position:"absolute", top:14, left:14 }}>{p.tag}</span>
      </div>
      <div style={{ padding:"20px 18px 18px" }}>
        <div style={{ fontSize:11, color:"var(--muted)", letterSpacing:.5, marginBottom:4 }}>{p.sub}</div>
        <h3 style={{ fontFamily:"var(--serif)", fontSize:20, fontWeight:700, color:"var(--forest)", marginBottom:8 }}>{p.name}</h3>
        <div style={{ display:"flex", gap:4, alignItems:"center", marginBottom:14 }}>
          <span className="stars">★★★★★</span>
          <span style={{ fontSize:12, color:"var(--muted)", marginLeft:4 }}>({p.stock + 108} reviews)</span>
        </div>
        <div style={{ display:"flex", gap:7, marginBottom:16 }} onClick={e=>e.stopPropagation()}>
          {p.sizes.map((s,i) => (
            <button key={i} onClick={()=>setSel(i)}
              style={{ padding:"5px 12px", borderRadius:8, border:`1.5px solid ${sel===i?"var(--forest)":"var(--border)"}`, background: sel===i?"var(--forest)":"transparent", color: sel===i?"var(--cream)":"var(--muted)", fontSize:12.5, fontWeight:600, cursor:"pointer", transition:"all .18s" }}>
              {s.l}
            </button>
          ))}
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontFamily:"var(--serif)", fontSize:22, fontWeight:700, color:"var(--forest)" }}>₹{p.sizes[sel].p}</span>
          <button className="btn btn-amber btn-sm" onClick={e => { e.stopPropagation(); onAdd(p, sel); }}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

function ProductModal({ p, open, onClose, onAdd }) {
  const [sel, setSel] = useState(0);
  if (!open || !p) return null;
  return (
    <>
      <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.55)", zIndex:400, backdropFilter:"blur(6px)" }} onClick={onClose} />
      <div className="fi" style={{ position:"fixed", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:"min(860px,95vw)", background:"var(--white)", borderRadius:22, zIndex:401, display:"flex", overflow:"hidden", maxHeight:"90vh" }}>
        <div style={{ flex:"0 0 300px", background:p.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:96 }}>{p.emoji}</div>
        <div style={{ flex:1, padding:"34px 30px", overflowY:"auto" }}>
          <button onClick={onClose} style={{ float:"right", background:"none", border:"none", fontSize:22, color:"var(--muted)", cursor:"pointer" }}>×</button>
          <span className="badge bg-amber" style={{ marginBottom:14 }}>{p.tag}</span>
          <h2 style={{ fontFamily:"var(--serif)", fontSize:28, fontWeight:700, color:"var(--forest)", marginBottom:6 }}>{p.name}</h2>
          <div style={{ fontSize:13, color:"var(--muted)", marginBottom:14 }}>{p.sub}</div>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:20 }}>
            <span className="stars">★★★★★</span>
            <span style={{ fontSize:13, color:"var(--muted)" }}>{p.stock + 108} reviews</span>
          </div>
          <p style={{ fontSize:14.5, color:"var(--text)", lineHeight:1.78, marginBottom:18 }}>{p.desc}</p>
          <p style={{ fontSize:13.5, color:"var(--muted)", lineHeight:1.7, marginBottom:22, padding:"13px 15px", background:"var(--ivory)", borderRadius:12 }}>💡 {p.detail}</p>
          <div style={{ marginBottom:20 }}>
            <div style={{ fontSize:13, fontWeight:600, color:"var(--forest)", marginBottom:10 }}>Key Benefits</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
              {p.benefits.map(b => <span key={b} className="badge bg-forest">{b}</span>)}
            </div>
          </div>
          <div style={{ marginBottom:22 }}>
            <div style={{ fontSize:13, fontWeight:600, color:"var(--forest)", marginBottom:10 }}>Choose Size</div>
            <div style={{ display:"flex", gap:8 }}>
              {p.sizes.map((s,i) => (
                <button key={i} onClick={()=>setSel(i)} style={{ padding:"10px 18px", borderRadius:10, border:`1.5px solid ${sel===i?"var(--forest)":"var(--border)"}`, background: sel===i?"var(--forest)":"transparent", color: sel===i?"var(--cream)":"var(--muted)", fontWeight:600, fontSize:13, cursor:"pointer", transition:"all .18s" }}>
                  {s.l}<br /><span style={{ fontSize:14, color: sel===i?"var(--honey)":"var(--text)" }}>₹{s.p}</span>
                </button>
              ))}
            </div>
          </div>
          <button className="btn btn-forest btn-lg" style={{ width:"100%", justifyContent:"center" }} onClick={() => { onAdd(p, sel); onClose(); }}>
            Add to Cart — ₹{p.sizes[sel].p}
          </button>
        </div>
      </div>
    </>
  );
}

function CartDrawer({ cart, open, onClose, onRemove, onCheckout }) {
  const total = cart.reduce((s,c) => s + c.price * c.qty, 0);
  const [step, setStep]     = useState("cart"); // cart | details | confirm
  const [details, setDetails] = useState({ name:"", phone:"", address:"", city:"", pincode:"" });
  const [loading, setLoading] = useState(false);

  const handleOrder = async () => {
    if (!details.name || !details.phone || !details.address || !details.city || !details.pincode) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);
    onCheckout({ ...details, cart, total });
    setStep("cart");
    setDetails({ name:"", phone:"", address:"", city:"", pincode:"" });
  };

  return (
    <>
      {open && <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.5)", zIndex:300, backdropFilter:"blur(4px)" }} onClick={onClose} />}
      <div style={{ position:"fixed", top:0, right:0, height:"100vh", width:"min(400px,100vw)", background:"var(--white)", borderLeft:"1px solid var(--border)", zIndex:301, transform: open?"translateX(0)":"translateX(100%)", transition:"transform .3s cubic-bezier(.22,.9,.42,1)", display:"flex", flexDirection:"column" }}>
        <div style={{ padding:"18px 22px", borderBottom:"1px solid var(--border)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <h3 style={{ fontFamily:"var(--serif)", fontSize:21, color:"var(--forest)" }}>
            {step === "cart" ? `Your Bag (${cart.reduce((s,c)=>s+c.qty,0)})` : step === "details" ? "Delivery Details" : "Order Confirmed!"}
          </h3>
          <button onClick={() => { onClose(); setStep("cart"); }} style={{ background:"none", border:"none", color:"var(--muted)", cursor:"pointer", fontSize:24 }}>×</button>
        </div>

        {step === "cart" && (
          <>
            <div style={{ flex:1, overflowY:"auto", padding:"16px 22px" }}>
              {cart.length === 0
                ? <div style={{ textAlign:"center", padding:"60px 0", color:"var(--muted)" }}>
                    <div style={{ fontSize:52, marginBottom:14 }}>🛒</div>
                    <div style={{ fontStyle:"italic" }}>Your bag is empty</div>
                  </div>
                : cart.map(item => (
                  <div key={item.cid} style={{ display:"flex", gap:13, marginBottom:18, paddingBottom:18, borderBottom:"1px solid var(--border)" }}>
                    <div style={{ width:70, height:86, borderRadius:12, background:item.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:36, flexShrink:0 }}>{item.emoji}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:14, fontWeight:600, color:"var(--forest)", marginBottom:3 }}>{item.name}</div>
                      <div style={{ fontSize:12, color:"var(--muted)", marginBottom:7 }}>Size: {item.size}</div>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                        <span style={{ fontFamily:"var(--serif)", fontSize:17, fontWeight:700, color:"var(--forest)" }}>₹{item.price} {item.qty > 1 && <span style={{ fontSize:12, color:"var(--muted)" }}>×{item.qty}</span>}</span>
                        <button onClick={() => onRemove(item.cid)} style={{ background:"none", border:"1px solid var(--border)", borderRadius:8, padding:"3px 10px", color:"#c83c3c", cursor:"pointer", fontSize:12 }}>Remove</button>
                      </div>
                    </div>
                  </div>
                ))
              }
            </div>
            {cart.length > 0 && (
              <div style={{ padding:"18px 22px", borderTop:"1px solid var(--border)" }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:"var(--muted)", marginBottom:5 }}><span>Subtotal</span><span>₹{total}</span></div>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:"var(--muted)", marginBottom:10 }}><span>Shipping</span><span style={{ color:"var(--sage)" }}>Free</span></div>
                <hr style={{ margin:"0 0 14px" }} />
                <div style={{ display:"flex", justifyContent:"space-between", fontWeight:700, fontSize:17, marginBottom:18 }}>
                  <span style={{ fontFamily:"var(--serif)" }}>Total</span>
                  <span style={{ color:"var(--forest)", fontFamily:"var(--serif)" }}>₹{total}</span>
                </div>
                <button className="btn btn-forest btn-lg" style={{ width:"100%", justifyContent:"center" }} onClick={() => setStep("details")}>
                  Proceed to Checkout →
                </button>
              </div>
            )}
          </>
        )}

        {step === "details" && (
          <>
            <div style={{ flex:1, overflowY:"auto", padding:"18px 22px" }}>
              <div style={{ background:"var(--ivory)", borderRadius:12, padding:"12px 15px", marginBottom:18, fontSize:13, color:"var(--muted)" }}>
                Order total: <strong style={{ color:"var(--forest)" }}>₹{total}</strong> · {cart.reduce((s,c)=>s+c.qty,0)} items
              </div>
              {[["name","Full Name","Your full name"],["phone","Phone Number","10-digit mobile number"],["address","Delivery Address","House / Street / Area"],["city","City","City name"],["pincode","PIN Code","6-digit PIN code"]].map(([k,l,ph]) => (
                <div key={k} style={{ marginBottom:14 }}>
                  <label style={{ fontSize:12, color:"var(--muted)", display:"block", marginBottom:6 }}>{l}</label>
                  <input className="inp" placeholder={ph} value={details[k]} onChange={e=>setDetails(p=>({...p,[k]:e.target.value}))} />
                </div>
              ))}
            </div>
            <div style={{ padding:"16px 22px", borderTop:"1px solid var(--border)", display:"flex", gap:10 }}>
              <button className="btn btn-outline btn-sm" onClick={() => setStep("cart")}>← Back</button>
              <button className="btn btn-forest" style={{ flex:1, justifyContent:"center", padding:13 }} onClick={handleOrder} disabled={loading}>
                {loading ? <><div style={{ width:16, height:16, border:"2px solid rgba(255,255,255,.3)", borderTopColor:"#fff", borderRadius:"50%", animation:"spin .7s linear infinite" }} />Placing Order...</> : "Place Order ✓"}
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

function AuthModal({ mode, open, onClose, onLogin }) {
  const [m, setM] = useState(mode || "signin");
  const [f, setF] = useState({ name:"", email:"", password:"", confirm:"" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  if (!open) return null;
  const submit = async () => {
    setErr("");
    if (!f.email || !f.password) { setErr("Please fill in all fields."); return; }
    if (m === "signup" && f.password !== f.confirm) { setErr("Passwords do not match."); return; }
    if (f.password.length < 6) { setErr("Password must be at least 6 characters."); return; }
    setLoading(true); await new Promise(r=>setTimeout(r,800)); setLoading(false);
    onLogin({ name: f.name || f.email.split("@")[0], email: f.email });
  };
  return (
    <>
      <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.55)", zIndex:500, backdropFilter:"blur(6px)" }} onClick={onClose} />
      <div className="fi" style={{ position:"fixed", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:"min(420px,95vw)", background:"var(--white)", borderRadius:22, padding:34, zIndex:501 }}>
        <div style={{ textAlign:"center", marginBottom:26 }}>
          <div style={{ fontFamily:"var(--serif)", fontSize:26, fontWeight:700, color:"var(--forest)" }}>Ahamla</div>
          <div style={{ fontSize:13, color:"var(--muted)", marginTop:4 }}>{m==="signin"?"Welcome back":"Join the wellness journey"}</div>
        </div>
        {m==="signup" && <div style={{ marginBottom:14 }}><label style={{ fontSize:12, color:"var(--muted)", display:"block", marginBottom:5 }}>Full Name</label><input className="inp" placeholder="Your name" value={f.name} onChange={e=>setF(p=>({...p,name:e.target.value}))} /></div>}
        <div style={{ marginBottom:14 }}><label style={{ fontSize:12, color:"var(--muted)", display:"block", marginBottom:5 }}>Email</label><input className="inp" type="email" placeholder="you@email.com" value={f.email} onChange={e=>setF(p=>({...p,email:e.target.value}))} /></div>
        <div style={{ marginBottom: m==="signup"?14:20 }}><label style={{ fontSize:12, color:"var(--muted)", display:"block", marginBottom:5 }}>Password</label><input className="inp" type="password" placeholder="••••••••" value={f.password} onChange={e=>setF(p=>({...p,password:e.target.value}))} /></div>
        {m==="signup" && <div style={{ marginBottom:20 }}><label style={{ fontSize:12, color:"var(--muted)", display:"block", marginBottom:5 }}>Confirm Password</label><input className="inp" type="password" placeholder="••••••••" value={f.confirm} onChange={e=>setF(p=>({...p,confirm:e.target.value}))} /></div>}
        {err && <div style={{ fontSize:13, color:"#c83c3c", background:"rgba(200,60,60,.07)", border:"1px solid rgba(200,60,60,.2)", borderRadius:10, padding:"9px 14px", marginBottom:14 }}>{err}</div>}
        <button className="btn btn-forest" style={{ width:"100%", justifyContent:"center", padding:13, fontSize:15 }} onClick={submit} disabled={loading}>
          {loading ? <><div style={{ width:17, height:17, border:"2px solid rgba(255,255,255,.3)", borderTopColor:"#fff", borderRadius:"50%", animation:"spin .7s linear infinite" }} />Processing...</> : m==="signin"?"Sign In":"Create Account"}
        </button>
        <div style={{ textAlign:"center", fontSize:13, color:"var(--muted)", marginTop:15 }}>
          {m==="signin"?"New here? ":"Have an account? "}<span style={{ color:"var(--forest)", fontWeight:600, cursor:"pointer" }} onClick={() => setM(m==="signin"?"signup":"signin")}>{m==="signin"?"Sign up":"Sign in"}</span>
        </div>
      </div>
    </>
  );
}

function CustomerApp({ push }) {
  const { placeOrder, products } = useContext(OrderStore);
  const [user, setUser]         = useState(null);
  const [cart, setCart]         = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("signin");
  const [viewProd, setViewProd] = useState(null);

  const addToCart = (p, sizeIdx) => {
    const cid = `${p.id}-${sizeIdx}`;
    setCart(c => {
      const ex = c.find(x => x.cid === cid);
      if (ex) return c.map(x => x.cid === cid ? { ...x, qty:x.qty+1 } : x);
      return [...c, { ...p, cid, size:p.sizes[sizeIdx].l, price:p.sizes[sizeIdx].p, qty:1 }];
    });
    push({ type:"info", title:"Added to Bag", body:`${p.name} (${p.sizes[sizeIdx].l}) added.` });
    setCartOpen(true);
  };

  const handleCheckout = (orderData) => {
    // THIS is the ONLY place a real order is created
    const placed = placeOrder({
      customerName:  orderData.name,
      customerPhone: orderData.phone,
      address:       `${orderData.address}, ${orderData.city} - ${orderData.pincode}`,
      city:          orderData.city,
      items:         orderData.cart,
      total:         orderData.total,
      itemCount:     orderData.cart.reduce((s,c)=>s+c.qty,0),
      productNames:  orderData.cart.map(c=>c.name).join(", "),
    });
    setCartOpen(false);
    setCart([]);
    push({ type:"payment", title:"Order Placed! 🎉", body:`${placed.id} confirmed. You'll receive an SMS shortly.` });
  };

  const TESTIMONIALS = [
    { name:"Priya S.",   loc:"Mumbai",    text:"Hair fall reduced by 60% in 3 months. Absolutely life-changing!", stars:5, prod:"Amla Powder",          av:"P" },
    { name:"Kavitha R.", loc:"Chennai",   text:"Moringa powder gives me energy I never had. Daily fuel for 6 months.", stars:5, prod:"Moringa Powder",   av:"K" },
    { name:"Arjun N.",   loc:"Kochi",     text:"Combo pack transformed my digestion, skin, and energy levels.", stars:5, prod:"Amla + Moringa Combo", av:"A" },
    { name:"Deepa M.",   loc:"Bangalore", text:"You can smell the freshness. Far superior to pharmacy brands.", stars:5, prod:"Amla Powder",          av:"D" },
  ];

  return (
    <div>
      <CustNav user={user} cart={cart} onCartOpen={()=>setCartOpen(true)} onAuthOpen={m=>{setAuthMode(m);setAuthOpen(true);}} onLogout={()=>setUser(null)} />
      <Hero onShop={()=>document.getElementById("products")?.scrollIntoView({behavior:"smooth"})} />

      {/* Benefits */}
      <section style={{ padding:"72px 24px", background:"var(--cream)" }} className="leaf-pattern">
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div className="fu" style={{ textAlign:"center", marginBottom:48 }}>
            <div style={{ fontSize:11.5, fontWeight:700, letterSpacing:2, color:"var(--amber)", marginBottom:8, textTransform:"uppercase" }}>Why Ahamla</div>
            <h2 style={{ fontFamily:"var(--serif)", fontSize:"clamp(28px,4vw,44px)", fontWeight:700, color:"var(--forest)" }}>The <em>difference</em> is in the details</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))", gap:20 }}>
            {[["🌞","Vitamin C Powerhouse","Amla contains 20× more Vitamin C than oranges, enhancing immunity and collagen synthesis naturally."],["💪","Complete Nutrition","Moringa packs 92 nutrients and 46 antioxidants — protein, calcium, iron, and omega-3 in every spoon."],["🌿","Cold-Processed","Stone-ground at <40°C preserves heat-sensitive vitamins and enzymes that conventional brands destroy."],["🔬","Lab Certified","Every batch tested for heavy metals, pesticides, and nutrient potency. Certificate of Analysis available."],["🌱","Certified Organic","Zero synthetic fertilizers or pesticides. Regenerative agriculture from our partner farms."],["📦","Farm to Doorstep","Direct relationships with farmers in Rajasthan & Tamil Nadu. Freshness guaranteed within 90 days."]].map(([icon,t,d],i) => (
              <div key={i} className="c-card fu" style={{ padding:"26px 24px", animationDelay:`${i*.06}s` }}>
                <div style={{ fontSize:30, marginBottom:13 }}>{icon}</div>
                <h3 style={{ fontFamily:"var(--serif)", fontSize:18, fontWeight:700, color:"var(--forest)", marginBottom:9 }}>{t}</h3>
                <p style={{ fontSize:14, color:"var(--muted)", lineHeight:1.7 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" style={{ padding:"72px 24px", background:"var(--ivory)" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div className="fu" style={{ marginBottom:38 }}>
            <div style={{ fontSize:11.5, fontWeight:700, letterSpacing:2, color:"var(--amber)", marginBottom:8, textTransform:"uppercase" }}>Our Products</div>
            <h2 style={{ fontFamily:"var(--serif)", fontSize:"clamp(28px,3.5vw,42px)", fontWeight:700, color:"var(--forest)" }}>Pure. Potent. <em>Proven.</em></h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(265px,1fr))", gap:22 }}>
            {PRODUCTS.map((p,i) => <ProductCard key={p.id} p={p} onAdd={addToCart} onView={setViewProd} />)}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding:"72px 24px", background:"var(--cream)" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div className="fu" style={{ textAlign:"center", marginBottom:44 }}>
            <div style={{ fontSize:11.5, fontWeight:700, letterSpacing:2, color:"var(--amber)", marginBottom:8, textTransform:"uppercase" }}>Real Stories</div>
            <h2 style={{ fontFamily:"var(--serif)", fontSize:"clamp(28px,3.5vw,42px)", fontWeight:700, color:"var(--forest)" }}>What our community says</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(255px,1fr))", gap:20 }}>
            {TESTIMONIALS.map((t,i) => (
              <div key={i} className="c-card fu" style={{ padding:24, animationDelay:`${i*.07}s` }}>
                <div style={{ display:"flex", alignItems:"center", gap:13, marginBottom:14 }}>
                  <div style={{ width:44, height:44, borderRadius:"50%", background:`hsl(${[140,160,120,100][i]},52%,28%)`, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"var(--serif)", fontSize:19, fontWeight:700, color:"#fff", flexShrink:0 }}>{t.av}</div>
                  <div><div style={{ fontWeight:600, fontSize:14 }}>{t.name}</div><div style={{ fontSize:12, color:"var(--muted)" }}>{t.loc}</div></div>
                </div>
                <div className="stars" style={{ marginBottom:11 }}>★★★★★</div>
                <p style={{ fontSize:14, color:"var(--text)", lineHeight:1.72, fontStyle:"italic" }}>"{t.text}"</p>
                <span className="badge bg-forest" style={{ marginTop:13, fontSize:11 }}>{t.prod}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <div style={{ background:"var(--forest)", padding:"34px 24px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", display:"flex", justifyContent:"space-around", flexWrap:"wrap", gap:20 }}>
          {[["🚚","Free Shipping","Orders above ₹499"],["🔬","Lab Tested","Every batch certified"],["↩️","30-Day Returns","No questions asked"],["💬","WhatsApp Support","Reply within 1 hour"]].map(([icon,title,sub]) => (
            <div key={title} style={{ textAlign:"center" }}>
              <div style={{ fontSize:26, marginBottom:7 }}>{icon}</div>
              <div style={{ fontWeight:600, fontSize:14, color:"rgba(255,255,255,.9)" }}>{title}</div>
              <div style={{ fontSize:12, color:"rgba(255,255,255,.5)", marginTop:3 }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={{ background:"var(--forest)", borderTop:"1px solid rgba(255,255,255,.07)", padding:"52px 24px 28px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))", gap:32, marginBottom:44 }}>
            <div>
              <div style={{ fontFamily:"var(--serif)", fontSize:22, fontWeight:700, color:"#fff", marginBottom:8, letterSpacing:1 }}>Ahamla</div>
              <p style={{ fontSize:13, color:"rgba(255,255,255,.55)", lineHeight:1.75, maxWidth:220 }}>Pure Amla & Moringa powders crafted with reverence for ancient wellness traditions.</p>
            </div>
            {[["Products",["Amla Powder","Moringa Powder","Combo Pack","Capsules"]],["Company",["Our Story","Sourcing","Lab Reports","Blog"]],["Support",["FAQ","Shipping","Track Order","Contact Us"]]].map(([title,links]) => (
              <div key={title}>
                <div style={{ fontSize:11.5, fontWeight:700, letterSpacing:1.5, color:"var(--honey)", marginBottom:14, textTransform:"uppercase" }}>{title}</div>
                {links.map(l => <div key={l} style={{ fontSize:13, color:"rgba(255,255,255,.55)", marginBottom:9, cursor:"pointer" }}>{l}</div>)}
              </div>
            ))}
          </div>
          <hr style={{ borderColor:"rgba(255,255,255,.08)", margin:"0 0 22px" }} />
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
            <span style={{ fontSize:12, color:"rgba(255,255,255,.4)" }}>© 2026 Ahamla Natural Foods Pvt. Ltd.</span>
            <span style={{ fontSize:12, color:"rgba(255,255,255,.4)" }}>FSSAI · ISO 22000 · Organic India Certified</span>
          </div>
        </div>
      </footer>

      <CartDrawer cart={cart} open={cartOpen} onClose={()=>setCartOpen(false)} onRemove={cid=>setCart(c=>c.filter(x=>x.cid!==cid))} onCheckout={handleCheckout} />
      <ProductModal p={viewProd} open={!!viewProd} onClose={()=>setViewProd(null)} onAdd={addToCart} />
      <AuthModal mode={authMode} open={authOpen} onClose={()=>setAuthOpen(false)} onLogin={u=>{setUser(u);setAuthOpen(false);push({type:"info",title:`Welcome, ${u.name}!`,body:"You're signed in to Ahamla."});}} />
    </div>
  );
}

/* ═══════════════════════════════════════════════
   ADMIN — NEW ORDER POPUP (real orders only)
═══════════════════════════════════════════════ */
function NewOrderPopup({ order, onClose }) {
  useEffect(() => {
    if (!order) return;
    const t = setTimeout(onClose, 7000);
    return () => clearTimeout(t);
  }, [order]);
  if (!order) return null;
  return (
    <>
      <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.6)", zIndex:8000, backdropFilter:"blur(4px)" }} onClick={onClose} />
      <div className="order-ring" style={{ position:"fixed", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:"min(440px,95vw)", background:"var(--a-surf)", border:"2px solid rgba(61,148,85,.5)", borderRadius:22, padding:32, zIndex:8001, textAlign:"center" }}>
        <div style={{ fontSize:52, marginBottom:14, animation:"float 2s ease-in-out infinite" }}>🛍️</div>
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(61,186,90,.12)", border:"1px solid rgba(61,186,90,.3)", borderRadius:99, padding:"5px 14px", marginBottom:16 }}>
          <span className="live-dot" /><span style={{ fontSize:12, color:"#3dba5a", fontWeight:700 }}>NEW ORDER RECEIVED</span>
        </div>
        <div style={{ fontFamily:"var(--serif)", fontSize:28, color:"var(--a-gold)", marginBottom:6 }}>{order.id}</div>
        <div style={{ fontSize:16, fontWeight:600, color:"var(--a-txt)", marginBottom:4 }}>{order.customerName}</div>
        <div style={{ fontSize:13, color:"var(--a-mut)", marginBottom:16 }}>{order.city}</div>
        <div style={{ background:"var(--a-card)", borderRadius:14, padding:"14px 18px", marginBottom:20, textAlign:"left" }}>
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:"var(--a-txt)", marginBottom:8 }}>
            <span>Products</span><span style={{ color:"var(--a-mut)" }}>{order.productNames}</span>
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:"var(--a-txt)", marginBottom:8 }}>
            <span>Items</span><span style={{ color:"var(--a-mut)" }}>{order.itemCount}</span>
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:15, fontWeight:700, color:"var(--a-txt)" }}>
            <span>Order Value</span><span style={{ color:"var(--a-gold)" }}>₹{order.total}</span>
          </div>
        </div>
        <div style={{ fontSize:12, color:"var(--a-mut)", marginBottom:18 }}>Placed at {order.timeLabel} · {order.dateLabel}</div>
        <button onClick={onClose} style={{ background:"linear-gradient(135deg,var(--a-leaf),#4ab868)", color:"#fff", border:"none", borderRadius:12, padding:"12px 28px", fontWeight:700, fontSize:14, cursor:"pointer", width:"100%" }}>
          ✓ Got it — Mark for Processing
        </button>
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════
   ADMIN DASHBOARD — real data only
═══════════════════════════════════════════════ */
function AdminDash({ orders, products, setProducts, push }) {
  const [insight, setInsight]     = useState("");
  const [loadingAI, setLoadingAI] = useState(false);
  const [showAddProd, setShowAddProd] = useState(false);
  const [newProd, setNewProd] = useState({ name:"", sub:"", price:"", stock:"", category:"", emoji:"🌿" });
  const [editingStock, setEditingStock] = useState({});

  const now        = new Date();
  const curMonth   = now.getMonth();
  const curYear    = now.getFullYear();

  const totalRevenue  = orders.filter(o=>o.status!=="cancelled").reduce((s,o)=>s+o.total,0);
  const monthOrders   = orders.filter(o=>o.month===curMonth && o.year===curYear);
  const monthRevenue  = monthOrders.filter(o=>o.status!=="cancelled").reduce((s,o)=>s+o.total,0);
  const delivered     = orders.filter(o=>o.status==="delivered").length;
  const processing    = orders.filter(o=>o.status==="processing").length;
  const shipped       = orders.filter(o=>o.status==="shipped").length;
  const totalItems    = orders.reduce((s,o)=>s+(o.itemCount||0),0);

  // Total sales per product (units sold from real orders)
  const _psMap = {};
  orders.forEach(o => { o.items?.forEach(i => { _psMap[i.name] = (_psMap[i.name]||0)+i.qty; }); });
  const productSales = Object.entries(_psMap).sort((a,b)=>b[1]-a[1]);
  const totalUnitsSold = productSales.reduce((s,[,v])=>s+v,0);

  // Monthly revenue — last 6 months
  const _buckets = {};
  for (let i=5; i>=0; i--) {
    const d = new Date(curYear, curMonth-i, 1);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    _buckets[key] = { label: d.toLocaleString("en-IN",{month:"short"}), rev: 0 };
  }
  orders.filter(o=>o.status!=="cancelled").forEach(o => {
    const key = `${o.year}-${o.month}`;
    if (_buckets[key]) _buckets[key].rev += o.total;
  });
  const monthlyData = Object.values(_buckets);
  const maxMonthRev = Math.max(...monthlyData.map(m=>m.rev), 1);

  // Stock status
  const lowStock    = products.filter(p=>p.stock>0 && p.stock<20).length;
  const outOfStock  = products.filter(p=>p.stock===0).length;
  const totalStock  = products.reduce((s,p)=>s+p.stock,0);

  const getInsight = async () => {
    if (orders.length === 0) { push({ type:"info", title:"No Data Yet", body:"Place some orders first." }); return; }
    setLoadingAI(true);
    try {
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514", max_tokens:200,
          messages:[{ role:"user", content:`You are a business analyst for Ahamla, a premium Amla & Moringa brand. Data: Total Revenue ₹${totalRevenue}, Monthly ₹${monthRevenue}, Orders ${orders.length}, Units Sold ${totalUnitsSold}, Top product: ${productSales[0]?.[0]||"—"}, Low stock: ${lowStock} products. Give ONE concise actionable insight in 2-3 sentences.` }]
        })
      });
      const d = await resp.json();
      setInsight(d.content?.[0]?.text || "AI insight unavailable.");
    } catch { setInsight("Connect to the internet to enable AI insights."); }
    setLoadingAI(false);
  };

  const handleAddProd = () => {
    if (!newProd.name || !newProd.price) {
      push({ type:"error", title:"Missing Fields", body:"Product Name and Price are required." });
      return;
    }
    const p = {
      id: Date.now(),
      name: newProd.name.trim(),
      sub: newProd.sub.trim() || "Ahamla Premium Product",
      desc: newProd.sub.trim() || "Premium quality product from Ahamla.",
      detail: "Lab tested. No additives.",
      emoji: newProd.emoji || "🌿",
      color: "#2d5a3d",
      bg: "linear-gradient(135deg,#d8edd9,#eef7ef)",
      sizes: [{ l: "250g", p: +newProd.price }],
      tag: "New",
      benefits: ["Natural", "Pure", "Lab Tested"],
      inStock: true,
      stock: +newProd.stock || 0,
      category: newProd.category.trim() || "General",
      price: +newProd.price,
    };
    setProducts(prev => [p, ...prev]);
    setNewProd({ name:"", sub:"", price:"", stock:"", category:"", emoji:"🌿" });
    setShowAddProd(false);
    push({ type:"info", title:"Product Added ✓", body:`${p.name} is now live on your store.` });
  };

  const handleStockUpdate = (id, val) => {
    setProducts(prev => prev.map(x => x.id === id ? { ...x, stock: Math.max(0, +val || 0) } : x));
  };

  const handleDeleteProd = (p) => {
    setProducts(prev => prev.filter(x => x.id !== p.id));
    push({ type:"info", title:"Product Removed", body:`${p.name} removed from your store.` });
  };

  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  return (
    <div>
      <div style={{ marginBottom:24 }}>
        <h2 style={{ fontFamily:"var(--serif)", fontSize:28, color:"var(--a-txt)", marginBottom:4 }}>Dashboard</h2>
        <p style={{ fontSize:13, color:"var(--a-mut)" }}>
          {orders.length === 0
            ? "Waiting for orders — place an order from the store to see live data"
            : `Live data · ${orders.length} real order${orders.length!==1?"s":""} · ${MONTHS[curMonth]} ${curYear}`}
        </p>
      </div>

      {/* ── Row 1: Key metrics ── */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(175px,1fr))", gap:16, marginBottom:22 }}>
        {[
          { l:"Total Revenue",    v:`₹${totalRevenue.toLocaleString("en-IN")}`, icon:"💰", c:"var(--a-gold)" },
          { l:"Monthly Revenue",  v:`₹${monthRevenue.toLocaleString("en-IN")}`, icon:"📅", c:"#4ab868", sub:`${MONTHS[curMonth]}` },
          { l:"Total Sales",      v:`${totalUnitsSold} units`,                  icon:"🛒", c:"#4ab868" },
          { l:"Total Orders",     v:orders.length,                              icon:"📦", c:"var(--a-blue)" },
          { l:"Delivered",        v:delivered,                                  icon:"✅", c:"#4ab868" },
          { l:"Processing",       v:processing,                                 icon:"⏳", c:"var(--a-gold)" },
        ].map(s => (
          <div key={s.l} className="a-card" style={{ padding:20, position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:-18, right:-18, width:70, height:70, borderRadius:"50%", background:`radial-gradient(circle,${s.c}1a 0%,transparent 70%)` }} />
            <span style={{ fontSize:22 }}>{s.icon}</span>
            <div style={{ fontFamily:"var(--serif)", fontSize:26, fontWeight:700, color:s.c, margin:"9px 0 2px", lineHeight:1 }}>{s.v}</div>
            <div style={{ fontSize:12, color:"var(--a-mut)" }}>{s.l}</div>
            {s.sub && <div style={{ fontSize:11, color:s.c, opacity:.7, marginTop:2 }}>{s.sub}</div>}
          </div>
        ))}
      </div>

      {/* ── Row 2: Monthly Revenue chart + Total Sales breakdown ── */}
      <div style={{ display:"grid", gridTemplateColumns:"3fr 2fr", gap:18, marginBottom:18 }}>

        {/* Monthly Revenue Bar Chart */}
        <div className="a-card" style={{ padding:24 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
            <h3 style={{ fontFamily:"var(--serif)", fontSize:18, color:"var(--a-txt)" }}>Monthly Revenue</h3>
            <span style={{ fontSize:12, color:"var(--a-gold)", fontWeight:600 }}>₹{monthRevenue.toLocaleString("en-IN")} this month</span>
          </div>
          <p style={{ fontSize:12, color:"var(--a-mut)", marginBottom:18 }}>Last 6 months — from real orders only</p>
          {orders.length === 0
            ? <div className="empty-state" style={{ padding:"24px 0" }}><div className="e-sub">No order data yet</div></div>
            : <div style={{ display:"flex", alignItems:"flex-end", gap:8, height:120 }}>
                {monthlyData.map((m,i) => (
                  <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
                    {m.rev > 0 && (
                      <div style={{ fontSize:10, color:"var(--a-gold)", fontWeight:600, whiteSpace:"nowrap" }}>
                        ₹{m.rev >= 1000 ? (m.rev/1000).toFixed(1)+"k" : m.rev}
                      </div>
                    )}
                    <div style={{ width:"100%", borderRadius:"5px 5px 0 0", minHeight:4,
                      height:`${(m.rev/maxMonthRev)*96}px`,
                      background: i===5
                        ? "linear-gradient(180deg,#4ab868,#2d7a45)"
                        : "linear-gradient(180deg,rgba(61,148,85,.6),rgba(61,148,85,.25))",
                      transition:"height .7s ease",
                      boxShadow: i===5 ? "0 0 12px rgba(74,184,104,.3)" : "none"
                    }} />
                    <span style={{ fontSize:10, color: i===5?"#7fd68c":"var(--a-mut)", fontWeight: i===5?600:400 }}>{m.label}</span>
                  </div>
                ))}
              </div>
          }
        </div>

        {/* Total Sales by product */}
        <div className="a-card" style={{ padding:24 }}>
          <h3 style={{ fontFamily:"var(--serif)", fontSize:18, color:"var(--a-txt)", marginBottom:6 }}>Total Sales</h3>
          <p style={{ fontSize:12, color:"var(--a-mut)", marginBottom:18 }}>{totalUnitsSold} units sold in total</p>
          {productSales.length === 0
            ? <div className="empty-state" style={{ padding:"16px 0" }}><div className="e-sub">No sales yet</div></div>
            : productSales.map(([name,qty]) => (
              <div key={name} style={{ marginBottom:14 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:12.5, color:"var(--a-txt)", marginBottom:5 }}>
                  <span style={{ maxWidth:130, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{name}</span>
                  <span style={{ color:"var(--a-gold)", fontWeight:700 }}>{qty}</span>
                </div>
                <div className="prog"><div className="prog-fill" style={{ width:`${(qty/productSales[0][1])*100}%` }} /></div>
              </div>
            ))
          }
        </div>
      </div>

      {/* ── Row 3: Stock Availability + AI Insight ── */}
      <div style={{ display:"grid", gridTemplateColumns:"3fr 2fr", gap:18, marginBottom:18 }}>

        {/* Stock Availability */}
        <div className="a-card" style={{ padding:24 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
            <h3 style={{ fontFamily:"var(--serif)", fontSize:18, color:"var(--a-txt)" }}>Stock Availability</h3>
            <div style={{ display:"flex", gap:10, fontSize:12 }}>
              <span style={{ color:"#4ab868" }}>✅ {products.filter(p=>p.stock>=20).length} Healthy</span>
              {lowStock>0 && <span style={{ color:"var(--a-gold)" }}>⚠️ {lowStock} Low</span>}
              {outOfStock>0 && <span style={{ color:"#d96060" }}>❌ {outOfStock} Out</span>}
            </div>
          </div>
          <p style={{ fontSize:12, color:"var(--a-mut)", marginBottom:16 }}>Total inventory: {totalStock} units across {products.length} products</p>
          {products.length === 0
            ? <div className="empty-state" style={{ padding:"16px 0" }}><div className="e-sub">No products added yet. Go to Products → Add Product.</div></div>
            : <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {products.map(p => {
                  const pct   = Math.min((p.stock/200)*100, 100);
                  const color = p.stock === 0 ? "#d96060" : p.stock < 20 ? "var(--a-gold)" : "#4ab868";
                  const label = p.stock === 0 ? "OUT" : p.stock < 20 ? "LOW" : "OK";
                  return (
                    <div key={p.id} style={{ display:"flex", alignItems:"center", gap:12 }}>
                      <div style={{ width:32, height:32, borderRadius:8, background:p.bg||"rgba(74,154,98,.12)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:17, flexShrink:0 }}>{p.emoji}</div>
                      <div style={{ flex:1, minWidth:0 }}>
                        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                          <span style={{ fontSize:12.5, fontWeight:600, color:"var(--a-txt)", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", maxWidth:140 }}>{p.name}</span>
                          <div style={{ display:"flex", alignItems:"center", gap:8, flexShrink:0 }}>
                            <span style={{ fontSize:12, fontWeight:700, color }}>
                              {p.stock === 0 ? "0" : p.stock} units
                            </span>
                            <span style={{ fontSize:10, fontWeight:700, color, background:`${color}18`, borderRadius:99, padding:"2px 7px" }}>{label}</span>
                          </div>
                        </div>
                        <div style={{ height:5, borderRadius:99, background:"rgba(255,255,255,.06)", overflow:"hidden" }}>
                          <div style={{ height:"100%", borderRadius:99, width:`${pct}%`, background:`linear-gradient(90deg,${color},${color}aa)`, transition:"width .7s ease" }} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
          }
        </div>

        {/* AI Insight */}
        <div className="a-card" style={{ padding:24, display:"flex", flexDirection:"column" }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:14 }}>
            <span style={{ fontSize:20 }}>🤖</span>
            <h3 style={{ fontFamily:"var(--serif)", fontSize:18, color:"var(--a-txt)" }}>AI Insight</h3>
          </div>
          {!insight
            ? <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:12 }}>
                <div style={{ fontSize:36 }}>🌿</div>
                <p style={{ fontSize:13, color:"var(--a-mut)", textAlign:"center", lineHeight:1.6 }}>Claude analyses your live order & stock data</p>
                <button onClick={getInsight} disabled={loadingAI} style={{ background:"linear-gradient(135deg,var(--a-leaf),#4ab868)", color:"#fff", border:"none", borderRadius:10, padding:"10px 18px", fontSize:13, fontWeight:600, cursor:"pointer", display:"flex", alignItems:"center", gap:8 }}>
                  {loadingAI
                    ? <><div style={{ width:14, height:14, border:"2px solid rgba(255,255,255,.3)", borderTopColor:"#fff", borderRadius:"50%", animation:"spin .7s linear infinite" }} />Analysing...</>
                    : "✨ Analyse Now"}
                </button>
              </div>
            : <div style={{ flex:1 }}>
                <p style={{ fontSize:13.5, color:"var(--a-txt)", lineHeight:1.75, fontStyle:"italic" }}>"{insight}"</p>
                <button onClick={getInsight} disabled={loadingAI} style={{ marginTop:14, background:"rgba(61,148,85,.1)", color:"#7fd68c", border:"none", borderRadius:8, padding:"7px 14px", fontSize:12, cursor:"pointer" }}>↻ Refresh</button>
              </div>
          }
        </div>
      </div>

      {/* ── Row 4: Product Control Panel ── */}
      <div className="a-card" style={{ overflow:"hidden", marginBottom:18 }}>
        <div style={{ padding:"14px 20px", borderBottom:"1px solid var(--a-brd)", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10 }}>
          <div>
            <h3 style={{ fontFamily:"var(--serif)", fontSize:17, color:"var(--a-txt)" }}>🏷️ Product Control</h3>
            <p style={{ fontSize:12, color:"var(--a-mut)", marginTop:2 }}>
              {products.length === 0 ? "No products — add one to go live" : `${products.length} product${products.length!==1?"s":""} live on your store · you control what customers see`}
            </p>
          </div>
          <button
            onClick={() => setShowAddProd(v => !v)}
            style={{ background: showAddProd ? "rgba(200,60,60,.15)" : "linear-gradient(135deg,var(--a-leaf),#4ab868)", color: showAddProd ? "#d96060" : "#fff", border: showAddProd ? "1px solid rgba(200,60,60,.3)" : "none", borderRadius:10, padding:"8px 18px", fontWeight:600, fontSize:13, cursor:"pointer", transition:"all .2s" }}>
            {showAddProd ? "✕ Cancel" : "+ Add Product"}
          </button>
        </div>

        {/* ── Inline Add Form ── */}
        {showAddProd && (
          <div style={{ padding:"18px 20px", borderBottom:"1px solid var(--a-brd)", background:"rgba(61,148,85,.04)" }}>
            <p style={{ fontSize:12, color:"var(--a-leaf)", marginBottom:14, fontWeight:500 }}>
              ✍️ Fill in the details — the product will appear on your store immediately after saving.
            </p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:12, marginBottom:16 }}>
              {[["name","Product Name *"],["sub","Subtitle / Description"],["price","Price ₹ *"],["stock","Stock Quantity"],["category","Category"],["emoji","Emoji Icon"]].map(([k,l]) => (
                <div key={k}>
                  <label style={{ fontSize:11, color:"var(--a-mut)", display:"block", marginBottom:4 }}>{l}</label>
                  <input
                    className="a-inp"
                    placeholder={k==="emoji" ? "🌿" : k==="price" ? "e.g. 499" : k==="stock" ? "e.g. 100" : ""}
                    value={newProd[k]}
                    onChange={e => setNewProd(p => ({ ...p, [k]: e.target.value }))}
                    style={{ padding:"8px 11px", fontSize:13 }}
                  />
                </div>
              ))}
            </div>
            {/* Preview */}
            {newProd.name && (
              <div style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 14px", background:"rgba(61,148,85,.08)", borderRadius:10, marginBottom:14, border:"1px solid rgba(61,148,85,.2)" }}>
                <span style={{ fontSize:28 }}>{newProd.emoji||"🌿"}</span>
                <div>
                  <div style={{ fontWeight:600, color:"var(--a-txt)", fontSize:13 }}>{newProd.name}</div>
                  <div style={{ fontSize:11, color:"var(--a-mut)" }}>{newProd.sub || "No subtitle"} · ₹{newProd.price||"—"} · Stock: {newProd.stock||0}</div>
                </div>
                <span style={{ marginLeft:"auto", fontSize:11, color:"#4ab868", background:"rgba(74,184,104,.12)", borderRadius:99, padding:"3px 10px", fontWeight:600 }}>Preview</span>
              </div>
            )}
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={handleAddProd} style={{ background:"linear-gradient(135deg,var(--a-leaf),#4ab868)", color:"#fff", border:"none", borderRadius:9, padding:"10px 24px", fontWeight:600, fontSize:13, cursor:"pointer", display:"flex", alignItems:"center", gap:8 }}>
                ✓ Add to Store
              </button>
              <button onClick={() => setShowAddProd(false)} style={{ background:"rgba(255,255,255,.04)", color:"var(--a-mut)", border:"1px solid var(--a-brd)", borderRadius:9, padding:"10px 16px", fontSize:13, cursor:"pointer" }}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* ── Product List ── */}
        {products.length === 0 ? (
          <div className="empty-state" style={{ padding:"32px 0" }}>
            <div className="e-icon">🏷️</div>
            <div className="e-title">No products on your store</div>
            <div className="e-sub">Click "+ Add Product" above to add your first product. It will go live on the customer store immediately.</div>
          </div>
        ) : (
          <div style={{ overflowX:"auto" }}>
            <table className="tbl">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock (editable)</th>
                  <th>Visible on Store</th>
                  <th>Units Sold</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => {
                  const sold = productSales.find(([n]) => n === p.name)?.[1] || 0;
                  return (
                    <tr key={p.id}>
                      <td>
                        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                          <div style={{ width:38, height:38, borderRadius:9, background:p.bg||"rgba(74,154,98,.12)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>{p.emoji}</div>
                          <div>
                            <div style={{ fontWeight:600, fontSize:13, color:"var(--a-txt)" }}>{p.name}</div>
                            <div style={{ fontSize:11, color:"var(--a-mut)" }}>{p.sub}</div>
                          </div>
                        </div>
                      </td>
                      <td><span className="badge bg-muted">{p.category}</span></td>
                      <td style={{ color:"var(--a-gold)", fontWeight:700 }}>₹{p.sizes?.[0]?.p || p.price}</td>
                      <td>
                        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                          <input
                            type="number" min="0"
                            value={editingStock[p.id] !== undefined ? editingStock[p.id] : p.stock}
                            onChange={e => setEditingStock(s => ({ ...s, [p.id]: e.target.value }))}
                            onBlur={e => { handleStockUpdate(p.id, e.target.value); setEditingStock(s => { const n={...s}; delete n[p.id]; return n; }); }}
                            style={{ width:70, background:"rgba(255,255,255,.05)", border:`1px solid ${p.stock<20?"rgba(200,60,60,.4)":"var(--a-brd)"}`, borderRadius:8, padding:"5px 9px", color: p.stock===0 ? "#d96060" : p.stock<20 ? "#e8a83a" : "#4ab868", fontSize:13, fontWeight:700 }}
                          />
                          <span style={{ fontSize:10, fontWeight:700, padding:"2px 7px", borderRadius:99,
                            background: p.stock===0?"rgba(200,60,60,.15)":p.stock<20?"rgba(232,168,58,.15)":"rgba(74,184,104,.12)",
                            color: p.stock===0?"#d96060":p.stock<20?"#e8a83a":"#4ab868" }}>
                            {p.stock===0?"OUT":p.stock<20?"LOW":"OK"}
                          </span>
                        </div>
                      </td>
                      <td>
                        <div
                          onClick={() => setProducts(prev => prev.map(x => x.id===p.id ? { ...x, inStock:!x.inStock } : x))}
                          style={{ width:40, height:22, borderRadius:99, background:p.inStock?"var(--a-leaf)":"rgba(255,255,255,.1)", position:"relative", cursor:"pointer", transition:"background .2s", flexShrink:0 }}>
                          <div style={{ position:"absolute", top:3, left:p.inStock?21:3, width:16, height:16, background:"#fff", borderRadius:"50%", transition:"left .2s", boxShadow:"0 1px 4px rgba(0,0,0,.3)" }} />
                        </div>
                      </td>
                      <td style={{ color:"var(--a-gold)", fontWeight:700 }}>{sold}</td>
                      <td>
                        <button
                          onClick={() => handleDeleteProd(p)}
                          style={{ background:"rgba(200,60,60,.1)", color:"#d96060", border:"1px solid rgba(200,60,60,.2)", borderRadius:8, padding:"5px 13px", fontSize:12, fontWeight:600, cursor:"pointer" }}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Row 5: Recent Orders ── */}
      <div className="a-card" style={{ overflow:"hidden" }}>
        <div style={{ padding:"14px 20px", borderBottom:"1px solid var(--a-brd)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <h3 style={{ fontFamily:"var(--serif)", fontSize:17, color:"var(--a-txt)" }}>Recent Orders</h3>
          <span style={{ fontSize:12, color:"var(--a-mut)" }}>{orders.length} total</span>
        </div>
        {orders.length === 0
          ? <div className="empty-state"><div className="e-icon">📦</div><div className="e-title">No orders yet</div><div className="e-sub">Add products from the Products tab, then place an order from the store.</div></div>
          : <div style={{ overflowX:"auto" }}>
              <table className="tbl">
                <thead><tr><th>Order ID</th><th>Customer</th><th>City</th><th>Products</th><th>Total</th><th>Status</th><th>Time</th></tr></thead>
                <tbody>
                  {orders.slice(0,6).map(o => (
                    <tr key={o.id} className={o.isNew?"order-row":""} style={{ background:o.isNew?"rgba(61,148,85,.06)":"" }}>
                      <td style={{ color:"var(--a-gold)", fontWeight:700 }}>
                        {o.id} {o.isNew&&<span style={{ fontSize:9, background:"rgba(61,186,90,.2)", color:"#3dba5a", borderRadius:99, padding:"2px 6px", marginLeft:3 }}>NEW</span>}
                      </td>
                      <td style={{ fontWeight:500 }}>{o.customerName}</td>
                      <td style={{ color:"var(--a-mut)", fontSize:12.5 }}>{o.city}</td>
                      <td style={{ color:"var(--a-mut)", fontSize:12, maxWidth:150 }}>{o.productNames}</td>
                      <td style={{ fontWeight:700, color:"var(--a-gold)" }}>₹{o.total}</td>
                      <td><span className={`badge ${o.status==="delivered"?"bg-success":o.status==="shipped"?"bg-blue":o.status==="processing"?"bg-warning":"bg-danger"}`} style={{ textTransform:"capitalize" }}>{o.status}</span></td>
                      <td style={{ fontSize:12, color:"var(--a-mut)" }}>{o.timeLabel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
        }
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   ADMIN ORDER MANAGEMENT
═══════════════════════════════════════════════ */
function AdminOrders({ orders, updateStatus }) {
  const [filter, setFilter] = useState("all");
  const shown = filter === "all" ? orders : orders.filter(o=>o.status===filter);

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <h2 style={{ fontFamily:"var(--serif)", fontSize:28, color:"var(--a-txt)", marginBottom:4 }}>Order Management</h2>
          <p style={{ fontSize:13, color:"var(--a-mut)" }}>{orders.length} real orders · all from your customer store</p>
        </div>
      </div>

      {/* Filter tabs */}
      <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
        {[["all","All",""],["processing","Processing","bg-warning"],["shipped","Shipped","bg-blue"],["delivered","Delivered","bg-success"],["cancelled","Cancelled","bg-danger"]].map(([k,l,cls]) => {
          const count = k==="all"?orders.length:orders.filter(o=>o.status===k).length;
          return (
            <button key={k} onClick={()=>setFilter(k)} className="btn btn-sm" style={{ background: filter===k?"var(--a-leaf)":"rgba(255,255,255,.04)", color: filter===k?"#fff":"var(--a-mut)", border:`1px solid ${filter===k?"var(--a-leaf)":"var(--a-brd)"}`, textTransform:"capitalize" }}>
              {l} <span style={{ opacity:.7, marginLeft:4 }}>({count})</span>
            </button>
          );
        })}
      </div>

      {orders.length === 0 ? (
        <div className="a-card">
          <div className="empty-state">
            <div className="e-icon">📦</div>
            <div className="e-title">No orders yet</div>
            <div className="e-sub">Customer orders from your store will appear here in real time. Try placing an order from the store.</div>
          </div>
        </div>
      ) : (
        <div className="a-card" style={{ overflow:"hidden" }}>
          <div style={{ overflowX:"auto" }}>
            <table className="tbl">
              <thead>
                <tr><th>Order</th><th>Customer</th><th>Phone</th><th>Address</th><th>Products</th><th>Items</th><th>Total</th><th>Status</th><th>Update</th><th>Placed</th></tr>
              </thead>
              <tbody>
                {shown.map(o => (
                  <tr key={o.id} className={o.isNew?"order-row":""} style={{ background:o.isNew?"rgba(61,148,85,.05)":"" }}>
                    <td style={{ color:"var(--a-gold)", fontWeight:700, whiteSpace:"nowrap" }}>
                      {o.id}
                      {o.isNew && <div style={{ fontSize:10, background:"rgba(61,186,90,.18)", color:"#3dba5a", borderRadius:99, padding:"2px 8px", marginTop:3, display:"inline-block" }}>NEW</div>}
                    </td>
                    <td style={{ fontWeight:600 }}>{o.customerName}</td>
                    <td style={{ color:"var(--a-mut)", fontSize:12.5, whiteSpace:"nowrap" }}>{o.customerPhone}</td>
                    <td style={{ color:"var(--a-mut)", fontSize:12, maxWidth:180 }}>{o.address}</td>
                    <td style={{ color:"var(--a-mut)", fontSize:12.5, maxWidth:160 }}>{o.productNames}</td>
                    <td style={{ textAlign:"center", fontWeight:600 }}>{o.itemCount}</td>
                    <td style={{ fontWeight:700, color:"var(--a-gold)", whiteSpace:"nowrap" }}>₹{o.total}</td>
                    <td><span className={`badge ${o.status==="delivered"?"bg-success":o.status==="shipped"?"bg-blue":o.status==="processing"?"bg-warning":"bg-danger"}`} style={{ textTransform:"capitalize" }}>{o.status}</span></td>
                    <td>
                      <select value={o.status} onChange={e=>updateStatus(o.id,e.target.value)}
                        style={{ background:"rgba(255,255,255,.06)", border:"1px solid var(--a-brd)", borderRadius:8, padding:"6px 10px", color:"var(--a-txt)", fontSize:12.5, cursor:"pointer" }}>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td style={{ fontSize:12, color:"var(--a-mut)", whiteSpace:"nowrap" }}>{o.timeLabel}<br />{o.dateLabel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   ADMIN PRODUCTS
═══════════════════════════════════════════════ */
function AdminProducts({ products, setProducts, push, orders }) {
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm]       = useState({ name:"", sub:"", price:"", stock:"", category:"", emoji:"🌿" });

  const _salesMap = {};
  orders.forEach(o => { o.items?.forEach(item => { _salesMap[item.name] = (_salesMap[item.name]||0) + item.qty; }); });
  const productSales = _salesMap;

  const add = () => {
    if (!form.name || !form.price) return;
    const p = { ...form, id:Date.now(), price:+form.price, stock:+form.stock||0, sizes:[{l:"250g",p:+form.price}], tag:"New", inStock:true, benefits:[], bg:"linear-gradient(135deg,#e2f0e5,#eef6ef)", desc:form.sub };
    setProducts(prev=>[p,...prev]);
    setShowAdd(false); setForm({ name:"", sub:"", price:"", stock:"", category:"", emoji:"🌿" });
    push({ type:"info", title:"Product Added", body:`${p.name} added to catalog` });
  };

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <h2 style={{ fontFamily:"var(--serif)", fontSize:28, color:"var(--a-txt)", marginBottom:4 }}>Product Catalog</h2>
          <p style={{ fontSize:13, color:"var(--a-mut)" }}>{products.length} products · Sales data from real orders</p>
        </div>
        <button onClick={()=>setShowAdd(true)} style={{ background:"linear-gradient(135deg,var(--a-leaf),#4ab868)", color:"#fff", border:"none", borderRadius:11, padding:"10px 22px", fontWeight:600, fontSize:14, cursor:"pointer" }}>+ Add Product</button>
      </div>

      {showAdd && (
        <>
          <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.7)", zIndex:400, backdropFilter:"blur(4px)" }} onClick={()=>setShowAdd(false)} />
          <div className="fi" style={{ position:"fixed", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:"min(440px,95vw)", background:"var(--a-surf)", border:"1px solid var(--a-brd)", borderRadius:20, padding:30, zIndex:401 }}>
            <h3 style={{ fontFamily:"var(--serif)", fontSize:20, color:"var(--a-txt)", marginBottom:20 }}>Add New Product</h3>
            {[["name","Product Name"],["sub","Short Description"],["price","Price (₹)"],["stock","Stock Quantity"],["category","Category"],["emoji","Emoji"]].map(([k,l]) => (
              <div key={k} style={{ marginBottom:13 }}>
                <label style={{ fontSize:12, color:"var(--a-mut)", display:"block", marginBottom:5 }}>{l}</label>
                <input className="a-inp" value={form[k]} onChange={e=>setForm(p=>({...p,[k]:e.target.value}))} />
              </div>
            ))}
            <div style={{ display:"flex", gap:10, marginTop:18 }}>
              <button onClick={add} style={{ flex:1, background:"linear-gradient(135deg,var(--a-leaf),#4ab868)", color:"#fff", border:"none", borderRadius:10, padding:"11px 0", fontWeight:600, cursor:"pointer" }}>Add Product</button>
              <button onClick={()=>setShowAdd(false)} style={{ background:"rgba(255,255,255,.05)", color:"var(--a-txt)", border:"1px solid var(--a-brd)", borderRadius:10, padding:"11px 16px", cursor:"pointer" }}>Cancel</button>
            </div>
          </div>
        </>
      )}

      <div className="a-card" style={{ overflow:"hidden" }}>
        <table className="tbl">
          <thead><tr><th>Product</th><th>Category</th><th>Base Price</th><th>Stock</th><th>Real Sales</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>
                  <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                    <div style={{ width:42, height:42, borderRadius:10, background:p.bg||"rgba(74,154,98,.12)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>{p.emoji}</div>
                    <div><div style={{ fontWeight:600 }}>{p.name}</div><div style={{ fontSize:11.5, color:"var(--a-mut)" }}>{p.sub}</div></div>
                  </div>
                </td>
                <td><span className="badge bg-muted">{p.category}</span></td>
                <td style={{ color:"var(--a-gold)", fontWeight:600 }}>₹{p.sizes?.[0]?.p || p.price}</td>
                <td style={{ color: p.stock<20?"#d96060":"#4ab868", fontWeight:600 }}>{p.stock} {p.stock<20&&"⚠️"}</td>
                <td style={{ fontWeight:600, color:"var(--a-gold)" }}>{productSales[p.name]||0} units</td>
                <td><span className={`badge ${p.inStock?"bg-success":"bg-danger"}`}>{p.inStock?"In Stock":"Out of Stock"}</span></td>
                <td>
                  <div style={{ display:"flex", gap:8 }}>
                    <button onClick={()=>setProducts(prev=>prev.map(x=>x.id===p.id?{...x,inStock:!x.inStock}:x))} style={{ background:"rgba(61,148,85,.1)", color:"#7fd68c", border:"none", borderRadius:8, padding:"6px 12px", fontSize:12, fontWeight:600, cursor:"pointer" }}>Toggle</button>
                    <button onClick={()=>{setProducts(prev=>prev.filter(x=>x.id!==p.id));push({type:"info",title:"Removed",body:`${p.name} removed from catalog`});}} style={{ background:"rgba(200,60,60,.1)", color:"#d96060", border:"none", borderRadius:8, padding:"6px 12px", fontSize:12, fontWeight:600, cursor:"pointer" }}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   ADMIN ANALYTICS (real data only)
═══════════════════════════════════════════════ */
function AdminAnalytics({ orders }) {
  const revenue   = orders.filter(o=>o.status!=="cancelled").reduce((s,o)=>s+o.total,0);
  const avgOrder  = orders.length ? Math.round(revenue/orders.length) : 0;
  const delivered = orders.filter(o=>o.status==="delivered").length;
  const dlvRate   = orders.length ? Math.round((delivered/orders.length)*100) : 0;

  const _aMap = {};
  orders.forEach(o => { o.items?.forEach(item => { _aMap[item.name] = (_aMap[item.name]||0) + item.qty; }); });
  const productSales = Object.entries(_aMap).sort((a,b)=>b[1]-a[1]);
  const totalItems = productSales.reduce((s,[,v])=>s+v,0);

  const _cMap = {};
  orders.forEach(o => { _cMap[o.city] = (_cMap[o.city]||0)+1; });
  const cityMap = Object.entries(_cMap).sort((a,b)=>b[1]-a[1]).slice(0,5);

  if (orders.length === 0) return (
    <div>
      <h2 style={{ fontFamily:"var(--serif)", fontSize:28, color:"var(--a-txt)", marginBottom:24 }}>Analytics</h2>
      <div className="a-card"><div className="empty-state"><div className="e-icon">📈</div><div className="e-title">No data yet</div><div className="e-sub">Analytics populate automatically as real orders come in from your store.</div></div></div>
    </div>
  );

  return (
    <div>
      <div style={{ marginBottom:24 }}>
        <h2 style={{ fontFamily:"var(--serif)", fontSize:28, color:"var(--a-txt)", marginBottom:4 }}>Analytics</h2>
        <p style={{ fontSize:13, color:"var(--a-mut)" }}>Based on {orders.length} real orders</p>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))", gap:18, marginBottom:24 }}>
        {[["Total Revenue",`₹${revenue.toLocaleString("en-IN")}`,"💰"],["Total Orders",orders.length,"📦"],["Avg Order Value",`₹${avgOrder}`,"📊"],["Delivery Rate",`${dlvRate}%`,"✅"],["Total Items Sold",totalItems,"🌿"],["Cities Reached",cityMap.length,"🗺️"]].map(([l,v,icon]) => (
          <div key={l} className="a-card" style={{ padding:20 }}>
            <span style={{ fontSize:22 }}>{icon}</span>
            <div style={{ fontFamily:"var(--serif)", fontSize:26, color:"var(--a-gold)", margin:"8px 0 3px" }}>{v}</div>
            <div style={{ fontSize:12.5, color:"var(--a-mut)" }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
        <div className="a-card" style={{ padding:24 }}>
          <h3 style={{ fontFamily:"var(--serif)", fontSize:18, color:"var(--a-txt)", marginBottom:18 }}>Product Sales</h3>
          {productSales.length === 0
            ? <div style={{ color:"var(--a-mut)", fontSize:13 }}>No sales data</div>
            : productSales.map(([name,qty]) => (
              <div key={name} style={{ marginBottom:14 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:"var(--a-txt)", marginBottom:6 }}><span>{name}</span><span style={{ color:"var(--a-gold)", fontWeight:600 }}>{qty} units</span></div>
                <div className="prog"><div className="prog-fill" style={{ width:`${(qty/productSales[0][1])*100}%` }} /></div>
              </div>
            ))
          }
        </div>
        <div className="a-card" style={{ padding:24 }}>
          <h3 style={{ fontFamily:"var(--serif)", fontSize:18, color:"var(--a-txt)", marginBottom:18 }}>Orders by City</h3>
          {cityMap.length === 0
            ? <div style={{ color:"var(--a-mut)", fontSize:13 }}>No city data</div>
            : cityMap.map(([city,count]) => (
              <div key={city} style={{ marginBottom:14 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:"var(--a-txt)", marginBottom:6 }}><span>📍 {city}</span><span style={{ color:"var(--a-gold)", fontWeight:600 }}>{count} orders</span></div>
                <div className="prog"><div className="prog-fill" style={{ width:`${(count/cityMap[0][1])*100}%` }} /></div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   ADMIN APP
═══════════════════════════════════════════════ */
const ADMIN_CREDS = { email:"admin@ahamla.in", password:"ahamla2026" };

function AdminLogin({ onLogin }) {
  const [f, setF] = useState({ email:"", password:"" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const submit = async () => {
    setErr("");
    if (!f.email || !f.password) { setErr("Enter credentials."); return; }
    setLoading(true); await new Promise(r=>setTimeout(r,800)); setLoading(false);
    if (f.email===ADMIN_CREDS.email && f.password===ADMIN_CREDS.password) onLogin();
    else setErr("Invalid credentials. Hint: admin@ahamla.in / ahamla2026");
  };
  return (
    <div style={{ minHeight:"100vh", background:"var(--a-bg)", display:"flex", alignItems:"center", justifyContent:"center", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 70% 60% at 30% 40%, rgba(29,77,58,.22) 0%, transparent 60%)", pointerEvents:"none" }} />
      <div className="fu" style={{ width:"100%", maxWidth:400, padding:"0 20px" }}>
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ fontSize:42, marginBottom:10, animation:"float 3s ease-in-out infinite" }}>🌿</div>
          <div style={{ fontFamily:"var(--serif)", fontSize:30, fontWeight:700, color:"var(--a-txt)", letterSpacing:1.5 }}>Ahamla</div>
          <div style={{ fontSize:13, color:"var(--a-mut)", marginTop:4 }}>Admin Control Centre</div>
        </div>
        <div style={{ background:"var(--a-surf)", border:"1px solid var(--a-brd)", borderRadius:20, padding:34 }}>
          <h2 style={{ fontFamily:"var(--serif)", fontSize:21, color:"var(--a-txt)", marginBottom:5 }}>Secure Login</h2>
          <p style={{ fontSize:13, color:"var(--a-mut)", marginBottom:24 }}>Authorised personnel only</p>
          <div style={{ marginBottom:14 }}><label style={{ fontSize:12, color:"var(--a-mut)", display:"block", marginBottom:5 }}>Admin Email</label><input className="a-inp" type="email" placeholder="admin@ahamla.in" value={f.email} onChange={e=>setF(p=>({...p,email:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&submit()} /></div>
          <div style={{ marginBottom:20 }}><label style={{ fontSize:12, color:"var(--a-mut)", display:"block", marginBottom:5 }}>Password</label><input className="a-inp" type="password" placeholder="••••••••" value={f.password} onChange={e=>setF(p=>({...p,password:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&submit()} /></div>
          {err && <div style={{ fontSize:13, color:"#d96060", background:"rgba(200,60,60,.1)", border:"1px solid rgba(200,60,60,.2)", borderRadius:8, padding:"9px 13px", marginBottom:14 }}>{err}</div>}
          <button onClick={submit} disabled={loading} style={{ width:"100%", background:"linear-gradient(135deg,var(--a-leaf),#4ab868)", color:"#fff", border:"none", borderRadius:12, padding:"13px 0", fontSize:15, fontWeight:600, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
            {loading ? <><div style={{ width:17, height:17, border:"2px solid rgba(255,255,255,.3)", borderTopColor:"#fff", borderRadius:"50%", animation:"spin .7s linear infinite" }} />Verifying...</> : "🔐 Enter Admin Panel"}
          </button>
        </div>
        <div style={{ textAlign:"center", marginTop:13, fontSize:12, color:"var(--a-mut)", background:"rgba(74,154,98,.05)", border:"1px solid var(--a-brd)", borderRadius:8, padding:"9px 14px" }}>
          🔒 Restricted area. Unauthorised access is prohibited.
        </div>
      </div>
    </div>
  );
}

function AdminApp({ notifProps, push, onExit }) {
  const { orders, products, setProducts, updateStatus, newOrderAlert, clearNew } = useContext(OrderStore);
  const [authed, setAuthed]   = useState(false);
  const [section, setSection] = useState("dashboard");
  const [popup, setPopup]     = useState(null);

  // Real order popup — fires ONLY when a real order is placed
  useEffect(() => {
    if (!newOrderAlert || !authed) return;
    setPopup(newOrderAlert);
    push({ type:"order", title:`New Order ${newOrderAlert.id}`, body:`${newOrderAlert.customerName} — ₹${newOrderAlert.total}` });
  }, [newOrderAlert, authed]);

  if (!authed) return <AdminLogin onLogin={()=>setAuthed(true)} />;

  const navItems = [
    { k:"dashboard", icon:"🌿", label:"Dashboard" },
    { k:"orders",    icon:"📦", label:"Orders", badge: orders.filter(o=>o.isNew).length||null },
    { k:"products",  icon:"🏷️", label:"Products" },
    { k:"analytics", icon:"📈", label:"Analytics" },
  ];

  return (
    <div style={{ display:"flex", minHeight:"100vh", background:"var(--a-bg)" }}>
      {popup && <NewOrderPopup order={popup} onClose={()=>{ clearNew(popup.id); setPopup(null); }} />}

      {/* Sidebar */}
      <aside style={{ width:220, background:"var(--a-surf)", borderRight:"1px solid var(--a-brd)", display:"flex", flexDirection:"column", position:"sticky", top:0, height:"100vh", flexShrink:0 }}>
        <div style={{ padding:"20px 16px 16px", borderBottom:"1px solid var(--a-brd)" }}>
          <div style={{ fontFamily:"var(--serif)", fontSize:19, fontWeight:700, color:"var(--a-txt)", letterSpacing:1 }}>Ahamla</div>
          <div style={{ fontSize:11, color:"var(--a-mut)", marginTop:2 }}>Admin Control Centre</div>
          <div style={{ display:"flex", alignItems:"center", gap:6, marginTop:8 }}>
            <span className="live-dot" /><span style={{ fontSize:11, color:"#3dba5a" }}>Live · Real Orders Only</span>
          </div>
        </div>
        <nav style={{ padding:"10px 8px", flex:1 }}>
          {navItems.map(n => (
            <div key={n.k} className={`sl ${section===n.k?"on":""}`} onClick={()=>setSection(n.k)}>
              <span>{n.icon}</span><span>{n.label}</span>
              {n.badge&&<span style={{ marginLeft:"auto", background:"rgba(200,60,60,.2)", color:"#d96060", borderRadius:99, fontSize:11, padding:"2px 7px", fontWeight:700 }}>{n.badge}</span>}
            </div>
          ))}
        </nav>
        <div style={{ padding:"12px 8px", borderTop:"1px solid var(--a-brd)" }}>
          <div className="sl" onClick={onExit} style={{ color:"#d96060" }}><span>↩️</span><span>Exit Admin</span></div>
        </div>
      </aside>

      {/* Main */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", minWidth:0 }}>
        <div style={{ background:"var(--a-surf)", borderBottom:"1px solid var(--a-brd)", padding:"0 24px", height:58, display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:40 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <h1 style={{ fontFamily:"var(--serif)", fontSize:18, color:"var(--a-txt)", textTransform:"capitalize" }}>{section === "dashboard" ? "Dashboard" : section.charAt(0).toUpperCase()+section.slice(1)}</h1>
            <div style={{ display:"flex", alignItems:"center", gap:6, background:"rgba(61,186,90,.08)", border:"1px solid rgba(61,186,90,.18)", borderRadius:99, padding:"4px 11px" }}>
              <span className="live-dot" /><span style={{ fontSize:11.5, color:"#3dba5a", fontWeight:600 }}>LIVE</span>
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <BellBtn {...notifProps} />
            <div style={{ display:"flex", alignItems:"center", gap:9 }}>
              <div style={{ width:32, height:32, borderRadius:"50%", background:"linear-gradient(135deg,var(--a-leaf),#4ab868)", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"var(--serif)", fontSize:15, fontWeight:700, color:"#fff" }}>A</div>
              <div style={{ lineHeight:1.25 }}>
                <div style={{ fontSize:13, fontWeight:600, color:"var(--a-txt)" }}>Admin</div>
                <div style={{ fontSize:11, color:"var(--a-leaf)" }}>ahamla.in</div>
              </div>
            </div>
          </div>
        </div>
        <main style={{ flex:1, padding:26, overflowY:"auto" }}>
          {section==="dashboard" && <AdminDash orders={orders} products={products} setProducts={setProducts} push={push} />}
          {section==="orders"    && <AdminOrders orders={orders} updateStatus={updateStatus} />}
          {section==="products"  && <AdminProducts products={products} setProducts={setProducts} push={push} orders={orders} />}
          {section==="analytics" && <AdminAnalytics orders={orders} />}
        </main>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   ROOT
═══════════════════════════════════════════════ */
export default function App() {
  const [mode, setMode] = useState("customer");
  const notif = useNotif();

  useEffect(() => {
    const fn = e => { if (e.ctrlKey && e.shiftKey && e.key==="A") setMode("admin"); };
    document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
  }, []);

  return (
    <OrderProvider>
      <GlobalStyles />
      <ToastWrap toasts={notif.toasts} dismiss={notif.dismiss} />

      {mode==="customer" && <CustomerApp push={notif.push} />}
      {mode==="admin"    && (
        <AdminApp
          notifProps={{ unread:notif.unread, bell:notif.bell, markRead:notif.markRead }}
          push={notif.push}
          onExit={()=>setMode("customer")}
        />
      )}

      {/* Invisible admin entry — tiny dot, bottom-right, only on customer site */}
      {mode==="customer" && (
        <div onClick={()=>setMode("admin")} title="Admin"
          style={{ position:"fixed", bottom:12, right:14, fontSize:11, color:"rgba(74,124,89,.2)", cursor:"pointer", userSelect:"none", zIndex:50, transition:"color .3s", lineHeight:1 }}
          onMouseEnter={e=>e.currentTarget.style.color="rgba(74,124,89,.65)"}
          onMouseLeave={e=>e.currentTarget.style.color="rgba(74,124,89,.2)"}>⬡</div>
      )}
    </OrderProvider>
  );
}
