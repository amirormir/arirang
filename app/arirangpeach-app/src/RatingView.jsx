import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TRACKLIST } from "./data";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } },
};

const rowVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function RatingView() {
  const [ratings, setRatings] = useState(() => {
    const init = {};
    TRACKLIST.forEach((t) => (init[t.id] = 0));
    return init;
  });

  const setRating = useCallback((trackId, value) => {
    setRatings((prev) => ({ ...prev, [trackId]: value }));
  }, []);

  const rated = Object.values(ratings).filter((r) => r > 0);
  const average =
    rated.length > 0
      ? (rated.reduce((a, b) => a + b, 0) / rated.length).toFixed(1)
      : null;

  return (
    <motion.section
      aria-label="Notes"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Average card */}
      <motion.div
        variants={rowVariants}
        style={{
          textAlign: "center",
          marginBottom: "32px",
          padding: "40px 24px",
          background: "var(--color-surface)",
          border: "1px solid var(--color-border-subtle)",
          borderRadius: "12px",
        }}
      >
        <p
          style={{
            fontSize: "11px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--color-text-tertiary)",
            marginBottom: "12px",
          }}
        >
          Note moyenne
        </p>

        <AnimatePresence mode="wait">
          <motion.p
            key={average || "empty"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              fontSize: "clamp(48px, 10vw, 64px)",
              fontWeight: 200,
              letterSpacing: "-0.03em",
              lineHeight: 1,
              color: average ? "var(--color-vermillon)" : "var(--color-text-tertiary)",
            }}
          >
            {average || "—"}
            {average && (
              <span
                style={{
                  fontSize: "20px",
                  fontWeight: 300,
                  color: "var(--color-text-tertiary)",
                  marginLeft: "4px",
                }}
              >
                /10
              </span>
            )}
          </motion.p>
        </AnimatePresence>

        <p
          style={{
            fontSize: "12px",
            marginTop: "12px",
            color: "var(--color-text-tertiary)",
          }}
        >
          {rated.length} sur {TRACKLIST.length} notés
        </p>
      </motion.div>

      {/* Track list */}
      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
        {TRACKLIST.map((track) => (
          <motion.div key={track.id} variants={rowVariants}>
            <TrackRatingRow
              track={track}
              rating={ratings[track.id]}
              setRating={setRating}
            />
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

function TrackRatingRow({ track, rating, setRating }) {
  const [hovered, setHovered] = useState(0);

  return (
    <div
      className="group"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "16px",
        padding: "12px 16px",
        borderRadius: "10px",
        background: "transparent",
        transition: "background 0.15s ease",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.background = "var(--color-surface)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.background = "transparent")
      }
    >
      {/* Track number */}
      <span
        style={{
          fontSize: "11px",
          fontWeight: 500,
          fontVariantNumeric: "tabular-nums",
          color: "var(--color-text-tertiary)",
          width: "20px",
          textAlign: "right",
          flexShrink: 0,
        }}
      >
        {String(track.id).padStart(2, "0")}
      </span>

      {/* Title */}
      <span
        style={{
          flex: 1,
          fontSize: "14px",
          fontWeight: 500,
          color: rating > 0
            ? "var(--color-text-primary)"
            : "var(--color-text-secondary)",
          transition: "color 0.15s ease",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {track.title}
      </span>

      {/* Stars */}
      <div
        style={{ display: "flex", gap: "2px" }}
        onMouseLeave={() => setHovered(0)}
        role="radiogroup"
        aria-label={`Note pour ${track.title}`}
      >
        {Array.from({ length: 10 }, (_, i) => i + 1).map((star) => {
          const filled = star <= (hovered || rating);
          return (
            <button
              key={star}
              onClick={() => setRating(track.id, star === rating ? 0 : star)}
              onMouseEnter={() => setHovered(star)}
              className="cursor-pointer"
              style={{
                width: "20px",
                height: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "none",
                border: "none",
                padding: 0,
              }}
              role="radio"
              aria-checked={star === rating}
              aria-label={`${star} sur 10`}
            >
              <svg
                viewBox="0 0 20 20"
                style={{
                  width: "12px",
                  height: "12px",
                  fill: filled ? "var(--color-vermillon)" : "transparent",
                  stroke: filled ? "var(--color-vermillon)" : "rgba(255,255,255,0.12)",
                  strokeWidth: 1.5,
                  transition: "fill 0.1s ease, stroke 0.1s ease",
                }}
              >
                <path d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.49L10 14.26 5.06 16.7 6 11.21l-4-3.9 5.53-.8L10 1.5z" />
              </svg>
            </button>
          );
        })}
      </div>

      {/* Score */}
      <AnimatePresence mode="wait">
        <motion.span
          key={rating}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          style={{
            width: "24px",
            textAlign: "right",
            fontSize: "13px",
            fontWeight: 600,
            fontVariantNumeric: "tabular-nums",
            flexShrink: 0,
            color: rating > 0 ? "var(--color-vermillon)" : "var(--color-text-tertiary)",
          }}
        >
          {rating > 0 ? rating : ""}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
