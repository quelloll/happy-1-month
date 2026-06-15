import { useState, useEffect, useRef } from "react";

const COLORS = {
  bg: "#FFF5F7",
  bgCard: "#FFFFFF",
  rose: "#E8728A",
  roseDark: "#C4506A",
  roseLight: "#F9D0DA",
  rosePale: "#FFF0F3",
  mauve: "#9B7FA6",
  mauveLight: "#E8DFF0",
  gold: "#D4A574",
  text: "#3D2535",
  textSoft: "#7A5A68",
  textMuted: "#B8909E",
  white: "#FFFFFF",
};

const styles = {
  app: {
    minHeight: "100vh",
    background: `linear-gradient(135deg, #FFF5F7 0%, #F5EEF8 50%, #FFF0F3 100%)`,
    fontFamily: "'Georgia', 'Times New Roman', serif",
    position: "relative",
    overflow: "hidden",
  },
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem 1.5rem",
    position: "relative",
    zIndex: 1,
  },
};

// ─── Floating Petals ──────────────────────────────────────────
function Petals() {
  const petals = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    animDuration: `${6 + Math.random() * 8}s`,
    animDelay: `${Math.random() * 10}s`,
    size: `${10 + Math.random() * 14}px`,
    opacity: 0.25 + Math.random() * 0.35,
    rotate: Math.random() * 360,
  }));

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
      <style>{`
        @keyframes petalFall {
          0% { transform: translateY(-30px) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 0.6; }
          100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(28px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.92); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.04); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.1); }
          50% { transform: scale(1.05); }
          75% { transform: scale(1.08); }
        }
        @keyframes revealLetter {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes polaroidIn {
          from { opacity: 0; transform: translateY(30px) rotate(var(--tilt)); }
          to { opacity: 1; transform: translateY(0) rotate(var(--tilt)); }
        }
        .anim-fade-up { animation: fadeInUp 0.7s ease forwards; }
        .anim-scale { animation: fadeInScale 0.6s ease forwards; }
        .anim-float { animation: float 3s ease-in-out infinite; }
        .anim-pulse { animation: pulse 2s ease-in-out infinite; }
        .anim-heartbeat { animation: heartbeat 1.5s ease-in-out infinite; }

        .card-hover {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          cursor: pointer;
        }
        .card-hover:hover {
          transform: translateY(-6px) scale(1.02);
          box-shadow: 0 16px 40px rgba(232, 114, 138, 0.25) !important;
        }
        .btn-primary {
          background: linear-gradient(135deg, #E8728A, #C4506A);
          color: white;
          border: none;
          padding: 14px 36px;
          border-radius: 50px;
          font-size: 16px;
          font-family: Georgia, serif;
          cursor: pointer;
          letter-spacing: 0.5px;
          transition: all 0.2s ease;
          box-shadow: 0 6px 20px rgba(232, 114, 138, 0.35);
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(232, 114, 138, 0.45);
        }
        .btn-primary:active { transform: scale(0.97); }
        .btn-ghost {
          background: transparent;
          color: #9B7FA6;
          border: 1.5px solid #9B7FA6;
          padding: 12px 28px;
          border-radius: 50px;
          font-size: 15px;
          font-family: Georgia, serif;
          cursor: pointer;
          transition: all 0.2s ease;
          letter-spacing: 0.5px;
        }
        .btn-ghost:hover {
          background: #E8DFF0;
          color: #6B5080;
        }
        .btn-return {
          background: rgba(255,255,255,0.8);
          color: #B8909E;
          border: 1px solid #F9D0DA;
          padding: 10px 24px;
          border-radius: 50px;
          font-size: 13px;
          font-family: Georgia, serif;
          cursor: pointer;
          transition: all 0.2s ease;
          backdrop-filter: blur(8px);
          letter-spacing: 0.5px;
        }
        .btn-return:hover { background: #FFF0F3; color: #C4506A; border-color: #E8728A; }

        .thank-item {
          animation: revealLetter 0.5s ease forwards;
          opacity: 0;
        }

        /* Polaroid styles */
        .polaroid {
          background: white;
          padding: 10px 10px 28px 10px;
          box-shadow: 0 6px 20px rgba(61, 37, 53, 0.15), 0 2px 6px rgba(61,37,53,0.08);
          cursor: pointer;
          transition: box-shadow 0.25s ease, z-index 0s;
          animation: polaroidIn 0.5s ease forwards;
          opacity: 0;
          position: relative;
        }
        .polaroid:hover {
          box-shadow: 0 14px 36px rgba(232,114,138,0.3), 0 4px 12px rgba(61,37,53,0.12);
          z-index: 10 !important;
        }
        .polaroid:hover .polaroid-inner {
          transform: scale(1.02) rotate(var(--tilt)) !important;
        }
        .polaroid img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .polaroid-caption {
          position: absolute;
          bottom: 6px;
          left: 0;
          right: 0;
          text-align: center;
          font-family: 'Georgia', serif;
          font-size: 10px;
          color: #B8909E;
          letter-spacing: 0.5px;
        }

        .polaroid-inner {
          transition: transform 0.3s ease;
        }
      `}</style>
      {petals.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: p.left,
            top: "-20px",
            width: p.size,
            height: p.size,
            animation: `petalFall ${p.animDuration} ${p.animDelay} linear infinite`,
            opacity: p.opacity,
          }}
        >
          <svg viewBox="0 0 24 24" fill="#E8728A">
            <ellipse cx="12" cy="12" rx="5" ry="10" transform="rotate(30 12 12)" opacity="0.8" />
            <ellipse cx="12" cy="12" rx="5" ry="10" transform="rotate(90 12 12)" opacity="0.6" />
          </svg>
        </div>
      ))}
    </div>
  );
}

// ─── SVG Graphics ──────────────────────────────────────────────
function GraphicPhoto() {
  return (
    <svg viewBox="0 0 120 120" width="72" height="72">
      <rect x="8" y="8" width="104" height="104" rx="16" fill="#FFF0F3" stroke="#F9D0DA" strokeWidth="2" />
      <rect x="18" y="18" width="84" height="64" rx="10" fill="#F9D0DA" />
      <circle cx="38" cy="36" r="10" fill="#E8728A" opacity="0.5" />
      <path d="M18 68 L42 46 L62 62 L78 50 L102 68 Z" fill="#E8728A" opacity="0.7" />
      <rect x="26" y="92" width="28" height="5" rx="2.5" fill="#D4A574" />
      <rect x="66" y="92" width="28" height="5" rx="2.5" fill="#D4A574" />
      <circle cx="60" cy="96" r="4" fill="#E8728A" />
      <circle cx="60" cy="96" r="2" fill="white" />
    </svg>
  );
}

function GraphicFlower() {
  return (
    <svg viewBox="0 0 120 120" width="72" height="72">
      {[0, 60, 120, 180, 240, 300].map((deg, i) => (
        <ellipse
          key={i}
          cx="60" cy="60" rx="10" ry="22"
          fill={i % 2 === 0 ? "#E8728A" : "#F9D0DA"}
          opacity="0.85"
          transform={`rotate(${deg} 60 60) translate(0 -22)`}
        />
      ))}
      <circle cx="60" cy="60" r="14" fill="#D4A574" />
      <circle cx="60" cy="60" r="9" fill="#E8728A" />
      <circle cx="60" cy="60" r="4" fill="white" />
    </svg>
  );
}

function GraphicMusic() {
  return (
    <svg viewBox="0 0 120 120" width="72" height="72">
      <circle cx="60" cy="60" r="48" fill="#F5EEF8" stroke="#E8DFF0" strokeWidth="2" />
      <circle cx="60" cy="60" r="32" fill="#E8DFF0" />
      <circle cx="60" cy="60" r="16" fill="#9B7FA6" />
      <circle cx="60" cy="60" r="5" fill="white" />
      <path d="M72 28 L84 24 L84 40 L72 44 Z" fill="#9B7FA6" />
      <line x1="72" y1="44" x2="72" y2="28" stroke="#9B7FA6" strokeWidth="2" />
      <circle cx="70" cy="46" r="5" fill="#9B7FA6" />
      <circle cx="82" cy="42" r="5" fill="#9B7FA6" />
    </svg>
  );
}

function GraphicLetter() {
  return (
    <svg viewBox="0 0 120 120" width="72" height="72">
      <rect x="10" y="28" width="100" height="70" rx="8" fill="#FFF0F3" stroke="#F9D0DA" strokeWidth="2" />
      <path d="M10 36 L60 64 L110 36" stroke="#E8728A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <line x1="24" y1="80" x2="96" y2="80" stroke="#F9D0DA" strokeWidth="2" />
      <line x1="24" y1="90" x2="80" y2="90" stroke="#F9D0DA" strokeWidth="2" />
      <path d="M52 20 C52 14 68 14 68 20 C68 24 60 28 60 28 C60 28 52 24 52 20 Z" fill="#E8728A" />
      <circle cx="60" cy="19" r="3" fill="#FFF0F3" />
    </svg>
  );
}

// ─── Page 1: Landing ──────────────────────────────────────────
function PageLanding({ onYes, onNo }) {
  return (
    <div style={styles.page}>
      <div className="anim-float" style={{ marginBottom: "2rem" }}>
        <svg viewBox="0 0 80 80" width="64" height="64">
          <path d="M40 68 C20 52 8 38 8 26 C8 16 16 8 26 8 C32 8 37 11 40 16 C43 11 48 8 54 8 C64 8 72 16 72 26 C72 38 60 52 40 68 Z"
            fill="#E8728A" className="anim-heartbeat" />
        </svg>
      </div>

      <div className="anim-fade-up" style={{ textAlign: "center", marginBottom: "2.5rem" }}>
        <h1 style={{ fontSize: "clamp(2rem, 6vw, 3rem)", color: COLORS.text, fontWeight: "normal", marginBottom: "0.5rem", letterSpacing: "-0.5px" }}>
          Hello, Lovely.
        </h1>
        <p style={{ fontSize: "clamp(1rem, 3vw, 1.25rem)", color: COLORS.textSoft, lineHeight: 1.7, margin: 0 }}>
          Do you want to see<br />something special?
        </p>
      </div>

      <div className="anim-fade-up" style={{ display: "flex", gap: "1rem", animationDelay: "0.2s", opacity: 0 }}>
        <button className="btn-primary" onClick={onYes}>Yes 🤍</button>
        <button className="btn-ghost" onClick={onNo}>No</button>
      </div>

      <div style={{ marginTop: "3rem", color: COLORS.textMuted, fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase" }}>
        ✦ ✦ ✦
      </div>
    </div>
  );
}

// ─── Page 2: Sad ──────────────────────────────────────────────
function PageSad({ onBack }) {
  return (
    <div style={styles.page}>
      <div className="anim-scale" style={{ textAlign: "center" }}>
        <div style={{ fontSize: "72px", marginBottom: "1rem", lineHeight: 1 }}>
          ৻(  •̀ ﹏ •́  ৻)
        </div>
        <h2 style={{ fontSize: "clamp(1.5rem, 5vw, 2.2rem)", color: COLORS.rose, fontWeight: "normal", marginBottom: "1rem" }}>
          Kokk gamauuuu?
        </h2>
        <p style={{ fontSize: "1rem", color: COLORS.textSoft, lineHeight: 1.8, marginBottom: "2rem" }}>
          Akuu yakinn kamuu pastii sukaaa kokk 🥺<br />
          <span style={{ fontSize: "0.9em", color: COLORS.textMuted }}>Coba dulu yaa sayangg...</span>
        </p>
        <button className="btn-primary" onClick={onBack}>
          Try Again ✨
        </button>
      </div>
    </div>
  );
}

// ─── Page 3: Menu ─────────────────────────────────────────────
function PageMenu({ onCard }) {
  const cards = [
    { id: "gallery", label: "Foto Kita", sublabel: "memories", Icon: GraphicPhoto },
    { id: "flower", label: "Untuk Kamu", sublabel: "thank you", Icon: GraphicFlower },
    { id: "music", label: "Lagu Kamu", sublabel: "a song for you", Icon: GraphicMusic },
    { id: "letter", label: "Surat", sublabel: "from my heart", Icon: GraphicLetter },
  ];

  return (
    <div style={styles.page}>
      <div className="anim-fade-up" style={{ textAlign: "center", marginBottom: "2.5rem" }}>
        <p style={{ fontSize: "12px", letterSpacing: "3px", textTransform: "uppercase", color: COLORS.textMuted, marginBottom: "0.75rem" }}>
          ✦ happy 1 month ✦
        </p>
        <h1 style={{ fontSize: "clamp(1.6rem, 5vw, 2.4rem)", color: COLORS.text, fontWeight: "normal", marginBottom: "0.5rem" }}>
          Ada sesuatuu untuk kamuu
        </h1>
        <p style={{ color: COLORS.textSoft, fontSize: "1rem", lineHeight: 1.7, margin: 0 }}>
          i hope you love it<br />
          <em style={{ color: COLORS.rose }}>love you sayangg 🤍</em>
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", width: "100%", maxWidth: "400px" }}>
        {cards.map((c, i) => (
          <div
            key={c.id}
            className="card-hover anim-fade-up"
            style={{
              background: COLORS.white,
              borderRadius: "20px",
              border: `1.5px solid #F9D0DA`,
              padding: "1.5rem 1rem",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.75rem",
              boxShadow: "0 4px 20px rgba(232,114,138,0.1)",
              animationDelay: `${0.1 + i * 0.1}s`,
              opacity: 0,
            }}
            onClick={() => onCard(c.id)}
          >
            <div className="anim-float" style={{ animationDelay: `${i * 0.4}s` }}>
              <c.Icon />
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "15px", color: COLORS.text, fontWeight: "normal" }}>{c.label}</div>
              <div style={{ fontSize: "11px", color: COLORS.textMuted, letterSpacing: "1.5px", textTransform: "uppercase", marginTop: "2px" }}>{c.sublabel}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "2.5rem", color: COLORS.textMuted, fontSize: "20px", letterSpacing: "8px" }}>
        🌸 💐 🌸
      </div>
    </div>
  );
}

// ─── Page: Gallery (Polaroid Style) ───────────────────────────
function PageGallery({ onBack }) {
  const srcMap = {
    1: "/foto1.jpeg", 2: "/foto2.jpeg", 3: "/foto3.jpeg", 4: "/foto4.jpeg",
    5: "/foto5.jpeg", 6: "/foto6.jpeg", 7: "/foto7.jpeg", 8: "/foto8.jpeg",
    9: "/foto9.jpeg", 10: "/foto10.jpeg", 11: "/foto11.jpeg", 12: "/foto12.jpeg",
    13: "/foto13.jpeg", 14: "/foto15.jpeg",
  };

  // Each polaroid: { src, caption, tilt (deg), size (px width), col, row-ish }
  // Layout inspired by scattered scrapbook — mix of portrait and square, various tilts
  const polaroids = [
    { id: 1, src: srcMap[1],  caption: "our first date 🤍",       tilt: -6,  w: 130, h: 130 },
    { id: 2, src: srcMap[2],  caption: "💐",           tilt:  4,  w: 110, h: 130 },
    { id: 3, src: srcMap[3],  caption: "study date 📚",   tilt: -3,  w: 120, h: 150 },
    { id: 4, src: srcMap[4],  caption: "🌸",           tilt:  7,  w: 125, h: 125 },
    { id: 5, src: srcMap[5],  caption: "hehe 🥺",     tilt: -5,  w: 115, h: 140 },
    { id: 6, src: srcMap[6],  caption: "sweet chaos ✨",  tilt:  3,  w: 130, h: 130 },
    { id: 7, src: srcMap[7],  caption: "kita 💕",     tilt: -8,  w: 120, h: 145 },
    { id: 8, src: srcMap[8],  caption: "🩷",           tilt:  5,  w: 110, h: 110 },
    { id: 9, src: srcMap[9],  caption: "lovely",  tilt: -4,  w: 125, h: 130 },
    { id:10, src: srcMap[10], caption: "✌️✌️", tilt:  6,  w: 130, h: 150 },
    { id:11, src: srcMap[11], caption: "💌",           tilt: -7,  w: 115, h: 130 },
    { id:12, src: srcMap[12], caption: "sayang 🌷",   tilt:  4,  w: 120, h: 120 },
    { id:13, src: srcMap[13], caption: "your eyes say it all",    tilt: -3,  w: 130, h: 140 },
    { id:14, src: srcMap[14], caption: "1 month 🎀",  tilt:  8,  w: 125, h: 125 },
  ];

  const [hovered, setHovered] = useState(null);

  return (
    <div style={{ ...styles.page, justifyContent: "flex-start", paddingTop: "3rem", paddingBottom: "4rem" }}>
      {/* Header */}
      <div className="anim-fade-up" style={{ textAlign: "center", marginBottom: "2.5rem" }}>
        <p style={{ fontSize: "11px", letterSpacing: "3px", color: COLORS.textMuted, textTransform: "uppercase", margin: "0 0 6px" }}>
          our memories
        </p>
        <h1 style={{ fontSize: "clamp(1.6rem, 5vw, 2.2rem)", color: COLORS.text, fontWeight: "normal", margin: 0 }}>
          Foto Kita 🤍
        </h1>
        <p style={{ fontSize: "12px", color: COLORS.textMuted, marginTop: "6px", letterSpacing: "0.5px" }}>
          tap a photo to see it closer ✨
        </p>
      </div>

      {/* Polaroid scattered grid */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "18px",
          maxWidth: "560px",
          width: "100%",
          marginBottom: "2.5rem",
          padding: "0 0.5rem",
        }}
      >
        {polaroids.map((p, i) => (
          <div
            key={p.id}
            className="polaroid"
            onClick={() => setHovered(hovered === p.id ? null : p.id)}
            style={{
              "--tilt": `${p.tilt}deg`,
              width: `${p.w}px`,
              transform: hovered === p.id
                ? `rotate(0deg) scale(1.12)`
                : `rotate(${p.tilt}deg)`,
              transition: "transform 0.3s ease, box-shadow 0.3s ease, z-index 0s",
              zIndex: hovered === p.id ? 20 : i % 3 + 1,
              animationDelay: `${i * 0.06}s`,
              flexShrink: 0,
              boxShadow: hovered === p.id
                ? "0 20px 48px rgba(232,114,138,0.35), 0 6px 16px rgba(61,37,53,0.15)"
                : "0 4px 16px rgba(61,37,53,0.13), 0 2px 4px rgba(61,37,53,0.08)",
            }}
          >
            <img
              src={p.src}
              alt={p.caption}
              style={{ width: "100%", height: `${p.h}px`, objectFit: "cover", display: "block" }}
            />
            <div className="polaroid-caption">{p.caption}</div>
          </div>
        ))}
      </div>

      {/* Decorative divider */}
      <div style={{ color: COLORS.textMuted, fontSize: "16px", letterSpacing: "10px", marginBottom: "1.5rem" }}>
        🌸 🤍 🌸
      </div>

      <button className="btn-return" onClick={onBack}>← Kembali</button>
    </div>
  );
}

// ─── Page: Flower ─────────────────────────────────────────────
function PageFlower({ onBack }) {
  const lefts = [
    "Thank you for always reminding me to take care of myself.",
    "Thank you for being patient with me.",
    "Thank you for always making time for me.",
    "Thank you for always supporting me.",
    "Thank you for making me feel loved.",
  ];
  const rights = [
    "Thank you for making my bad days better.",
    "Thank you for every good morning and good night text.",
    "Thank you for every smile you've brought into my life.",
    "Thank you for loving me.",
    "Thank you for showing me what genuine love feels like.",
  ];

  return (
    <div style={{ ...styles.page, justifyContent: "flex-start", paddingTop: "3rem" }}>
      <div className="anim-fade-up" style={{ textAlign: "center", marginBottom: "2rem" }}>
        <p style={{ fontSize: "11px", letterSpacing: "3px", color: COLORS.textMuted, textTransform: "uppercase" }}>untuk kamu</p>
        <h1 style={{ fontSize: "clamp(1.6rem, 5vw, 2.2rem)", color: COLORS.text, fontWeight: "normal", margin: "0.25rem 0 0" }}>
          Thank You 🌸
        </h1>
      </div>

      <div style={{ display: "flex", gap: "1rem", alignItems: "center", width: "100%", maxWidth: "600px", marginBottom: "2rem" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
          {lefts.map((t, i) => (
            <div
              key={i}
              className="thank-item"
              style={{
                background: COLORS.white,
                border: "1px solid #F9D0DA",
                borderRadius: "12px",
                padding: "10px 14px",
                fontSize: "12px",
                color: COLORS.textSoft,
                lineHeight: 1.5,
                textAlign: "right",
                animationDelay: `${i * 0.12}s`,
              }}
            >
              {t}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", flexShrink: 0 }}>
          <img
            src="/foto14.jpeg"
            alt="kita"
            style={{
              width: "100px",
              height: "140px",
              objectFit: "cover",
              borderRadius: "100px",
              border: "3px solid #F9D0DA",
              boxShadow: "0 8px 24px rgba(232,114,138,0.2)",
            }}
          />
          <div style={{ fontSize: "18px" }}>💐</div>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
          {rights.map((t, i) => (
            <div
              key={i}
              className="thank-item"
              style={{
                background: COLORS.white,
                border: "1px solid #F9D0DA",
                borderRadius: "12px",
                padding: "10px 14px",
                fontSize: "12px",
                color: COLORS.textSoft,
                lineHeight: 1.5,
                textAlign: "left",
                animationDelay: `${0.6 + i * 0.12}s`,
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>

      <button className="btn-return" onClick={onBack}>← Kembali</button>
    </div>
  );
}

// ─── Page: Music ─────────────────────────────────────────────
function PageMusic({ onBack, onEnter }) {
  useEffect(() => {
    onEnter?.();
  }, []);

  return (
    <div style={styles.page}>
      <div className="anim-fade-up" style={{ textAlign: "center", marginBottom: "2rem" }}>
        <p style={{ fontSize: "11px", letterSpacing: "3px", color: COLORS.textMuted, textTransform: "uppercase" }}>for you</p>
        <h1 style={{ fontSize: "clamp(1.4rem, 5vw, 2rem)", color: COLORS.text, fontWeight: "normal", margin: "0.25rem 0 0.5rem" }}>
          This song reminds me of you
        </h1>
        <p style={{ color: COLORS.textSoft, fontSize: "0.95rem" }}>after we officially 🤍</p>
      </div>

      <div
        className="anim-scale"
        style={{
          background: COLORS.white,
          borderRadius: "20px",
          border: "1.5px solid #F9D0DA",
          overflow: "hidden",
          width: "100%",
          maxWidth: "480px",
          boxShadow: "0 8px 32px rgba(232,114,138,0.15)",
          marginBottom: "1.5rem",
        }}
      >
        <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
          <iframe
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
            src="https://www.youtube.com/embed/SA-pnobXSJg"
            title="Karunia Semesta"
            allowFullScreen
          />
        </div>
      </div>

      <div
        className="anim-fade-up"
        style={{
          textAlign: "center",
          background: COLORS.white,
          border: "1px solid #F9D0DA",
          borderRadius: "16px",
          padding: "1.25rem 2rem",
          width: "100%",
          maxWidth: "320px",
          marginBottom: "1.5rem",
        }}
      >
        <div style={{ fontSize: "1rem", color: COLORS.text, marginBottom: "4px" }}>Karunia Semesta</div>
        <div style={{ fontSize: "0.85rem", color: COLORS.textMuted, letterSpacing: "1px" }}>The Changcuters</div>
        <div style={{ marginTop: "0.75rem", padding: "0.5rem 1rem", background: COLORS.rosePale, borderRadius: "50px", display: "inline-block" }}>
          <span style={{ fontSize: "12px", color: COLORS.rose, letterSpacing: "1px" }}>✨ Secret message: 0:10 – 0:35</span>
        </div>
      </div>

      <button className="btn-return" onClick={onBack}>← Kembali</button>
    </div>
  );
}

// ─── Page: Letter ─────────────────────────────────────────────
function PageLetter({ onBack }) {
  const paragraphs = [
    "happy 1 month ya sayanggg 🤍",
    "jujur, akuu ga nyangka ternyata kitaa udaa satu bulan bareng. mungkin kedengerannya masih sebentar, tapi banyak banget hal yang udah kita lewatin selama waktu itu. dan jujur ajaa, aku bersyukur banget karena semua itu aku jalaninnya sama kamu.",
    "thank you for being part of my life. makasiii yaa udah hadir dan jadi salah satu alasan kenapa hari-hari aku terasa lebih menyenangkan. makasiii karena selalu ada buat dengerin cerita-cerita akuu, nemenin aku di hari-hari baik maupun yang ga terlalu baik, dan selalu berusaha ngertiin aku.",
    "aku juga bersyukur banget bisa kenal kamu. kamu punya cara sendiri buat bikin aku nyaman, bikin aku merasa dihargai, dan bikin aku selalu nunggu momen buat ngobrol atau ketemu sama kamu lagi. mungkin aku ga selalu bilang, tapi aku beneran menghargai setiap waktu, perhatian, dan effort yang kamu kasih ke aku 🥹🤍",
    "dan seperti yang selalu aku bilang, aku juga masih banyak belajar. belajar buat komunikasi lebih baik, belajar buat lebih ngerti kamu, dan belajar buat jadi pasangan yang lebih baik setiap harinya. semoga kita bisa terus tumbuh bareng, saling dukung, saling ngerti, dan terus jadi tempat pulang satu sama lain 💐🩷",
    "happy 1 month once again, sayanggg. thank you for all the memories we've made so far, and thank you for being you.",
    "love u alwayss 🩷💐",
  ];

  return (
    <div style={{ ...styles.page, justifyContent: "flex-start", paddingTop: "3rem" }}>
      <div className="anim-fade-up" style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        <p style={{ fontSize: "11px", letterSpacing: "3px", color: COLORS.textMuted, textTransform: "uppercase" }}>from my heart</p>
        <h1 style={{ fontSize: "clamp(1.6rem, 5vw, 2.2rem)", color: COLORS.text, fontWeight: "normal", margin: "0.25rem 0 0" }}>
          Dear My Lovely 🤍
        </h1>
      </div>

      <div
        className="anim-scale"
        style={{
          background: COLORS.white,
          borderRadius: "24px",
          border: "1.5px solid #F9D0DA",
          padding: "2rem 1.75rem",
          maxWidth: "520px",
          width: "100%",
          marginBottom: "1.5rem",
          boxShadow: "0 8px 32px rgba(232,114,138,0.12)",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: "-14px", left: "50%", transform: "translateX(-50%)", fontSize: "28px" }}>💌</div>
        <div style={{ marginTop: "0.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          {paragraphs.map((p, i) => (
            <p
              key={i}
              className="thank-item"
              style={{
                margin: 0,
                fontSize: i === 0 || i === paragraphs.length - 1 ? "1rem" : "0.9rem",
                color: i === 0 ? COLORS.rose : i === paragraphs.length - 1 ? COLORS.mauve : COLORS.textSoft,
                lineHeight: 1.85,
                fontStyle: i === 0 || i === paragraphs.length - 1 ? "italic" : "normal",
                animationDelay: `${i * 0.1}s`,
              }}
            >
              {p}
            </p>
          ))}
        </div>
      </div>

      <button className="btn-return" onClick={onBack}>← Kembali</button>
    </div>
  );
}

// ─── App Root ─────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("landing");
  const audioRef = useRef(null);

  return (
    <div style={styles.app}>
      <audio ref={audioRef} src="/lagu-cant.mp3" loop />
      <Petals />
      {page === "landing" && (
        <PageLanding
          onYes={() => {
            audioRef.current?.play();
            setPage("menu");
          }}
          onNo={() => setPage("sad")}
        />
      )}
      {page === "landing" && <PageLanding onYes={() => setPage("menu")} onNo={() => setPage("sad")} />}
      {page === "sad" && <PageSad onBack={() => setPage("landing")} />}
      {page === "menu" && <PageMenu onCard={(id) => setPage(id)} />}
      {page === "gallery" && <PageGallery onBack={() => setPage("menu")} />}
      {page === "flower" && <PageFlower onBack={() => setPage("menu")} />}
      {page === "music" && <PageMusic onBack={() => { audioRef.current?.play(); setPage("menu"); }} onEnter={() => audioRef.current?.pause()} />}
      {page === "letter" && <PageLetter onBack={() => setPage("menu")} />}
    </div>
  );
}