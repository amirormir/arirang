import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  useDroppable,
  useDraggable,
  rectIntersection,
} from "@dnd-kit/core";
import { TRACKLIST } from "./data";

const TIERS = [
  { id: "S", color: "#c8102e" },
  { id: "A", color: "#d4592e" },
  { id: "B", color: "#c4882a" },
  { id: "C", color: "#3b82a0" },
  { id: "D", color: "#2a5f7a" },
  { id: "F", color: "#505050" },
];

function createInitialState() {
  const state = {};
  TIERS.forEach((t) => (state[t.id] = []));
  state.unranked = TRACKLIST.map((t) => t.id);
  return state;
}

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

const chipStaggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.02, delayChildren: 0.03 } },
};

const chipVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function TierList() {
  const [tiers, setTiers] = useState(createInitialState);
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } })
  );

  const findTierOfTrack = useCallback(
    (trackId) => {
      for (const key in tiers) {
        if (tiers[key].includes(trackId)) return key;
      }
      return null;
    },
    [tiers]
  );

  const handleDragStart = useCallback((event) => {
    setActiveId(event.active.id);
  }, []);

  const handleDragEnd = useCallback(
    (event) => {
      const { active, over } = event;
      setActiveId(null);
      if (!over) return;

      const trackId = active.id;
      const targetTier = over.id;

      if (!tiers[targetTier]) return;
      if (findTierOfTrack(trackId) === targetTier) return;

      setTiers((prev) => {
        const next = {};
        for (const key in prev) {
          next[key] = prev[key].filter((id) => id !== trackId);
        }
        next[targetTier] = [...next[targetTier], trackId];
        return next;
      });
    },
    [tiers, findTierOfTrack]
  );

  const handleReset = useCallback(() => {
    setTiers(createInitialState());
  }, []);

  const activeTrack = activeId
    ? TRACKLIST.find((t) => t.id === activeId)
    : null;

  const unrankedCount = tiers.unranked.length;
  const totalClassified = TRACKLIST.length - unrankedCount;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={rectIntersection}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <motion.section
        aria-label="Tierlist"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Progress bar — subtle, functional */}
        {totalClassified > 0 && (
          <motion.div
            variants={rowVariants}
            style={{
              marginBottom: "20px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                flex: 1,
                height: "2px",
                background: "var(--color-border-subtle)",
                borderRadius: "1px",
                overflow: "hidden",
              }}
            >
              <motion.div
                animate={{ width: `${(totalClassified / TRACKLIST.length) * 100}%` }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  height: "100%",
                  background: "var(--color-vermillon)",
                  borderRadius: "1px",
                }}
              />
            </div>
            <span
              style={{
                fontSize: "11px",
                fontVariantNumeric: "tabular-nums",
                color: "var(--color-text-tertiary)",
                flexShrink: 0,
              }}
            >
              {totalClassified}/{TRACKLIST.length}
            </span>
          </motion.div>
        )}

        {/* Tier rows */}
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {TIERS.map((tier) => (
            <motion.div key={tier.id} variants={rowVariants}>
              <TierRow tier={tier} trackIds={tiers[tier.id]} activeId={activeId} />
            </motion.div>
          ))}
        </div>

        {/* Unranked section */}
        <motion.div variants={rowVariants} style={{ marginTop: "32px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              marginBottom: "10px",
            }}
          >
            <span
              style={{
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "var(--color-text-secondary)",
              }}
            >
              Non classés
              <span
                style={{
                  marginLeft: "8px",
                  fontWeight: 400,
                  color: "var(--color-text-tertiary)",
                }}
              >
                {unrankedCount > 0 ? unrankedCount : ""}
              </span>
            </span>
            {totalClassified > 0 && (
              <button
                onClick={handleReset}
                className="cursor-pointer"
                style={{
                  fontSize: "12px",
                  fontWeight: 500,
                  color: "var(--color-text-tertiary)",
                  background: "none",
                  border: "none",
                  padding: "4px 0",
                  transition: "color 0.15s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--color-text-secondary)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--color-text-tertiary)")
                }
              >
                Réinitialiser
              </button>
            )}
          </div>
          <UnrankedZone trackIds={tiers.unranked} activeId={activeId} />
        </motion.div>
      </motion.section>

      {/* Drag overlay — clean, elevated */}
      <DragOverlay dropAnimation={{ duration: 180, easing: "ease" }}>
        {activeTrack ? (
          <div
            style={{
              fontSize: "13px",
              fontWeight: 500,
              color: "var(--color-text-primary)",
              background: "var(--color-surface-elevated)",
              border: "1px solid var(--color-border)",
              borderRadius: "8px",
              padding: "7px 14px",
              boxShadow:
                "0 12px 32px rgba(0,0,0,0.5), 0 2px 6px rgba(0,0,0,0.3)",
              transform: "scale(1.03)",
            }}
          >
            <span
              style={{
                fontSize: "10px",
                fontWeight: 500,
                color: "var(--color-text-tertiary)",
                marginRight: "8px",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {String(activeTrack.id).padStart(2, "0")}
            </span>
            {activeTrack.title}
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

/* ── TierRow ── */
function TierRow({ tier, trackIds, activeId }) {
  const { setNodeRef, isOver } = useDroppable({ id: tier.id });

  return (
    <div
      ref={setNodeRef}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0",
        background: isOver ? "var(--color-surface)" : "var(--color-surface)",
        border: `1px solid ${isOver ? "var(--color-border)" : "var(--color-border-subtle)"}`,
        borderRadius: "12px",
        minHeight: "52px",
        transition: "border-color 0.2s ease, background 0.2s ease",
        overflow: "hidden",
      }}
      role="listbox"
      aria-label={`Tier ${tier.id}`}
    >
      {/* Tier label — left stripe, not a floating square */}
      <div
        style={{
          width: "52px",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          alignSelf: "stretch",
          fontSize: "16px",
          fontWeight: 700,
          letterSpacing: "-0.01em",
          color: tier.color,
          background: `${tier.color}0a`,
          borderRight: `1px solid ${tier.color}15`,
        }}
      >
        {tier.id}
      </div>

      {/* Track chips area */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "6px",
          padding: "8px 12px",
          minHeight: "36px",
        }}
      >
        <AnimatePresence mode="popLayout">
          {trackIds.map((id) => (
            <TrackChip key={id} trackId={id} activeId={activeId} />
          ))}
        </AnimatePresence>
        {trackIds.length === 0 && !isOver && (
          <span
            style={{
              fontSize: "12px",
              color: "var(--color-text-tertiary)",
              fontStyle: "normal",
            }}
          >
            Glisser ici
          </span>
        )}
      </div>
    </div>
  );
}

/* ── UnrankedZone ── */
function UnrankedZone({ trackIds, activeId }) {
  const { setNodeRef, isOver } = useDroppable({ id: "unranked" });

  return (
    <motion.div
      ref={setNodeRef}
      variants={chipStaggerContainer}
      initial="hidden"
      animate="visible"
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "flex-start",
        gap: "6px",
        padding: "16px",
        minHeight: "80px",
        background: isOver ? "var(--color-surface)" : "var(--color-surface)",
        border: `1px solid ${isOver ? "var(--color-border)" : "var(--color-border-subtle)"}`,
        borderRadius: "12px",
        transition: "border-color 0.2s ease",
      }}
      role="listbox"
      aria-label="Morceaux non classés"
    >
      <AnimatePresence mode="popLayout">
        {trackIds.map((id) => (
          <motion.div key={id} variants={chipVariants}>
            <TrackChip trackId={id} activeId={activeId} />
          </motion.div>
        ))}
      </AnimatePresence>
      {trackIds.length === 0 && (
        <span
          style={{
            fontSize: "13px",
            color: "var(--color-text-tertiary)",
            margin: "auto",
            padding: "8px 0",
          }}
        >
          Tous les morceaux sont classés
        </span>
      )}
    </motion.div>
  );
}

/* ── TrackChip ── */
function TrackChip({ trackId, activeId }) {
  const track = TRACKLIST.find((t) => t.id === trackId);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({ id: trackId });

  return (
    <motion.div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: isDragging ? 0 : 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.12 } }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="cursor-grab active:cursor-grabbing select-none touch-none"
      style={{
        transform: transform
          ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
          : undefined,
        fontSize: "13px",
        fontWeight: 500,
        color: "var(--color-text-primary)",
        background: "var(--color-surface-elevated)",
        border: "1px solid var(--color-border)",
        borderRadius: "8px",
        padding: "7px 14px",
        opacity: isDragging ? 0 : 1,
        transition: "background 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
        e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--color-border)";
        e.currentTarget.style.boxShadow = "none";
      }}
      role="option"
      aria-label={track.title}
    >
      <span
        style={{
          fontSize: "10px",
          fontWeight: 500,
          color: "var(--color-text-tertiary)",
          marginRight: "8px",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {String(track.id).padStart(2, "0")}
      </span>
      {track.title}
    </motion.div>
  );
}
