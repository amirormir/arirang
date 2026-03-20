import { motion } from "framer-motion";
import arirangLogo from "./image/logo arirang.png";

const TABS = [
  { id: "tierlist", label: "Tierlist" },
  { id: "notes", label: "Notes" },
];

export default function Header({ activeTab, setActiveTab }) {
  return (
    <header
      className="flex flex-col items-center text-center"
      style={{
        maxWidth: "880px",
        margin: "0 auto",
        padding: "56px 24px 40px",
      }}
    >
      {/* Kicker */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        style={{
          fontSize: "11px",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "var(--color-text-tertiary)",
          marginBottom: "16px",
        }}
      >
        BTS &middot; 2026
      </motion.p>

      {/* Logo */}
      <motion.img
        src={arirangLogo}
        alt="ARIRANG"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: "clamp(160px, 28vw, 240px)",
          height: "auto",
          marginBottom: "32px",
        }}
      />

      {/* Tabs — contained pill, not underline */}
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="relative flex items-center"
        style={{
          gap: "4px",
          padding: "4px",
          borderRadius: "10px",
          background: "var(--color-surface)",
          border: "1px solid var(--color-border-subtle)",
        }}
        role="tablist"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="relative cursor-pointer border-none"
            style={{
              fontSize: "13px",
              fontWeight: 500,
              letterSpacing: "0.01em",
              padding: "8px 24px",
              borderRadius: "7px",
              color:
                activeTab === tab.id
                  ? "var(--color-blanc)"
                  : "var(--color-text-secondary)",
              background: "transparent",
              transition: "color 0.2s ease",
            }}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="tab-pill"
                className="absolute inset-0"
                style={{
                  borderRadius: "7px",
                  background: "var(--color-surface-elevated)",
                  border: "1px solid var(--color-border)",
                }}
                transition={{
                  type: "spring",
                  stiffness: 500,
                  damping: 35,
                }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </motion.nav>
    </header>
  );
}
