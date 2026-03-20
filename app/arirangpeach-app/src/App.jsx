import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "./Header";
import TierList from "./TierList";
import RatingView from "./RatingView";

const MARQUEE_SEGMENT =
  "ARIRANG \u00b7 BTS \u00b7 2026 \u00b7 SWIM \u00b7 \ubc29\ud0c4\uc18c\ub144\ub2e8 \u00b7 INTO THE SUN \u00b7 \uc544\ub9ac\ub791 \u00b7 ";

const MARQUEE_TEXT = MARQUEE_SEGMENT.repeat(12);

const floatAnimation = {
  animate: { y: [0, -6, 0] },
  transition: { duration: 5, ease: "easeInOut", repeat: Infinity },
};

const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
};

/* ─── Left decorative panel (fixed, ≥1280px only) ─── */
function LeftDecoPanel() {
  return (
    <div
      className="fixed hidden xl:block pointer-events-none"
      style={{
        left: "calc((50vw - 450px) / 2)",
        top: "50%",
        transform: "translate(-50%, -50%)",
        zIndex: 0,
      }}
    >
      {/* Vertical Korean text */}
      <div
        style={{
          writingMode: "vertical-rl",
          fontSize: "32px",
          fontWeight: 100,
          color: "rgba(200,16,46,0.45)",
          letterSpacing: "0.5em",
          userSelect: "none",
        }}
      >
        방탄소년단
      </div>

      {/* Decorative lines */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          marginTop: "32px",
        }}
      >
        {[40, 65, 30].map((w, i) => (
          <div
            key={i}
            style={{
              width: `${w}px`,
              height: "1px",
              background: "rgba(200,16,46,0.35)",
            }}
          />
        ))}
      </div>

      {/* Vol label */}
      <p
        style={{
          fontSize: "9px",
          letterSpacing: "0.3em",
          color: "rgba(200,16,46,0.5)",
          textTransform: "uppercase",
          marginTop: "24px",
          userSelect: "none",
        }}
      >
        Vol. 5
      </p>
    </div>
  );
}

/* ─── Right decorative panel (fixed, ≥1280px only) ─── */
function RightDecoPanel() {
  return (
    <div
      className="fixed hidden xl:block pointer-events-none"
      style={{
        right: "calc((50vw - 450px) / 2)",
        top: "50%",
        transform: "translate(50%, -50%)",
        zIndex: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Giant track number */}
      <div
        style={{
          fontSize: "200px",
          fontWeight: 100,
          lineHeight: 1,
          color: "rgba(200,16,46,0.25)",
          userSelect: "none",
        }}
      >
        07
      </div>

      {/* Vertical ARIRANG */}
      <div
        style={{
          writingMode: "vertical-rl",
          fontSize: "44px",
          fontWeight: 100,
          letterSpacing: "0.5em",
          color: "rgba(200,16,46,0.35)",
          userSelect: "none",
          marginTop: "-20px",
        }}
      >
        ARIRANG
      </div>

      {/* Orbs + quote container */}
      <div style={{ position: "relative", width: "200px", height: "280px", marginTop: "24px" }}>
        {/* Red orb */}
        <div
          style={{
            position: "absolute",
            width: "200px",
            height: "200px",
            top: "0",
            left: "50%",
            transform: "translateX(-50%)",
            background:
              "radial-gradient(circle, rgba(230,55,38,0.25) 0%, transparent 70%)",
            filter: "blur(50px)",
            animation: "orbBreathe 6s ease-in-out infinite",
          }}
        />

        {/* Floating quote */}
        <motion.div
          {...floatAnimation}
          style={{
            position: "absolute",
            top: "50px",
            left: "50%",
            transform: "translateX(-50%)",
            textAlign: "center",
            maxWidth: "220px",
            width: "max-content",
          }}
        >
          <p
            style={{
              fontSize: "13px",
              fontWeight: 300,
              fontStyle: "italic",
              color: "rgba(200,16,46,0.6)",
              lineHeight: 1.8,
            }}
          >
            아리랑 아리랑 아라리요
          </p>
          <p
            style={{
              fontSize: "10px",
              color: "rgba(200,16,46,0.45)",
              marginTop: "8px",
            }}
          >
            — Traditional Korean folk song
          </p>
        </motion.div>

        {/* Blue orb */}
        <div
          style={{
            position: "absolute",
            width: "120px",
            height: "120px",
            bottom: "0",
            left: "50%",
            transform: "translateX(-50%)",
            background:
              "radial-gradient(circle, rgba(59,130,246,0.18) 0%, transparent 70%)",
            filter: "blur(50px)",
            animation: "orbBreathe 6s ease-in-out infinite",
            animationDelay: "3s",
          }}
        />
      </div>

      {/* Year */}
      <p
        style={{
          fontSize: "9px",
          letterSpacing: "0.4em",
          color: "rgba(200,16,46,0.5)",
          marginTop: "32px",
          userSelect: "none",
        }}
      >
        2026
      </p>
    </div>
  );
}

/* ─── App ─── */
function App() {
  const [activeTab, setActiveTab] = useState("tierlist");

  return (
    <div className="min-h-screen relative">
      {/* Single subtle ambient gradient — top center only */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: -1,
          background:
            "radial-gradient(ellipse 70% 40% at 50% 0%, rgba(200,16,46,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Marquee vertical — desktop only */}
      <div
        className="fixed top-0 bottom-0 overflow-hidden pointer-events-none hidden lg:block"
        style={{ left: "16px", width: "14px", zIndex: 1 }}
      >
        <div
          style={{
            writingMode: "vertical-rl",
            fontSize: "10px",
            fontWeight: 400,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(200,16,46,0.3)",
            whiteSpace: "nowrap",
            lineHeight: 1,
            animation: "marqueeUp 40s linear infinite",
          }}
        >
          {MARQUEE_TEXT}
          {MARQUEE_TEXT}
        </div>
      </div>
      <div
        className="fixed top-0 bottom-0 overflow-hidden pointer-events-none hidden lg:block"
        style={{ right: "16px", width: "14px", zIndex: 1 }}
      >
        <div
          style={{
            writingMode: "vertical-rl",
            fontSize: "10px",
            fontWeight: 400,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(200,16,46,0.3)",
            whiteSpace: "nowrap",
            lineHeight: 1,
            animation: "marqueeUp 40s linear infinite",
            animationDelay: "-20s",
          }}
        >
          {MARQUEE_TEXT}
          {MARQUEE_TEXT}
        </div>
      </div>

      {/* Fixed decorative panels — ≥1280px only */}
      <LeftDecoPanel />
      <RightDecoPanel />

      {/* Main content — centered, in document flow, z-index 1 */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />

        <main
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            padding: "0 24px 80px",
          }}
        >
          <AnimatePresence mode="wait">
            {activeTab === "tierlist" ? (
              <motion.div key="tierlist" {...pageTransition}>
                <TierList />
              </motion.div>
            ) : (
              <motion.div key="notes" {...pageTransition}>
                <RatingView />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="text-center" style={{ padding: "48px 0" }}>
          <p
            style={{
              fontSize: "10px",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "var(--color-text-tertiary)",
            }}
          >
            ARIRANG &middot; BTS &middot; 2026
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
