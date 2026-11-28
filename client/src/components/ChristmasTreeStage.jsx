import { useEffect, useMemo, useRef, useState } from "react";
import {
  DECORATION_ITEMS,
  LIGHT_MODES,
  SCENE_THEMES,
  SNOWMAN_OPTIONS,
  TOPPER_OPTIONS,
  TREE_OPTIONS,
  UNDER_TREE_EXTRAS,
} from "../data/christmasTreeCatalog";

const LIGHT_POSITIONS = [
  { x: 46, y: 24 },
  { x: 54, y: 26 },
  { x: 41, y: 34 },
  { x: 50, y: 36 },
  { x: 59, y: 35 },
  { x: 37, y: 45 },
  { x: 46, y: 47 },
  { x: 55, y: 46 },
  { x: 63, y: 45 },
  { x: 33, y: 57 },
  { x: 43, y: 59 },
  { x: 52, y: 58 },
  { x: 61, y: 59 },
  { x: 68, y: 56 },
  { x: 29, y: 69 },
  { x: 39, y: 71 },
  { x: 49, y: 70 },
  { x: 59, y: 71 },
  { x: 69, y: 69 },
];

const STAGE_CSS = `
  @keyframes ct-snowfall {
    0% { transform: translateY(-16px) translateX(0px) rotate(0deg); opacity: 0; }
    12% { opacity: 0.92; }
    88% { opacity: 0.92; }
    100% { transform: translateY(460px) translateX(22px) rotate(180deg); opacity: 0; }
  }
  @keyframes ct-twinkle {
    0%, 100% { opacity: 0.45; transform: translate(-50%, -50%) scale(0.85); }
    50% { opacity: 1; transform: translate(-50%, -50%) scale(1.22); }
  }
  @keyframes ct-sway {
    0%, 100% { transform: translate(-50%, -50%) rotate(-3deg); }
    50% { transform: translate(-50%, -50%) rotate(3deg); }
  }
  @keyframes ct-float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-4px); }
  }
  @keyframes ct-tree-wind {
    0%, 100% { transform: rotate(-1.2deg) skewX(-0.4deg); }
    35% { transform: rotate(1.6deg) skewX(0.6deg); }
    70% { transform: rotate(-0.6deg) skewX(-0.2deg); }
  }
  @keyframes ct-leaf-fall {
    0% { transform: translateY(0px) translateX(0px) rotate(0deg); opacity: 0; }
    10% { opacity: 0.95; }
    85% { opacity: 0.95; }
    100% { transform: translateY(280px) translateX(52px) rotate(280deg); opacity: 0; }
  }
  .ct-snowflake {
    position: absolute;
    top: -16px;
    pointer-events: none;
    animation: ct-snowfall linear infinite;
  }
  .ct-leaf-fall {
    position: absolute;
    pointer-events: none;
    animation: ct-leaf-fall linear infinite;
    filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.16));
  }
  .ct-tree-breeze {
    transform-origin: bottom center;
    animation: ct-tree-wind 5.5s ease-in-out infinite;
  }
  .ct-light-bulb {
    position: absolute;
    width: 10px;
    height: 10px;
    border-radius: 9999px;
    pointer-events: none;
    animation: ct-twinkle ease-in-out infinite;
  }
  .ct-ornament {
    position: absolute;
    user-select: none;
    touch-action: none;
    animation: ct-sway 3.2s ease-in-out infinite;
  }
  .ct-extra-float {
    animation: ct-float 3s ease-in-out infinite;
  }
`;

// Natural lifelike eye + hand-wave animation sequence: [frameIndex, durationMs]
// 0 = center, 1 = look left, 2 = look right, 3 = happy blink, 4 = hand wave
const SNOWMAN_EYE_TIMELINE = [
  [0, 1200],
  [4, 240],
  [0, 240],
  [4, 240],
  [0, 900],
  [3, 170],
  [0, 1000],
  [1, 900],
  [0, 600],
  [4, 240],
  [0, 240],
  [3, 170],
  [0, 1100],
  [2, 900],
  [0, 600],
  [3, 160],
  [0, 150],
  [3, 170],
];

function BigCuteSnowman({ snowmanId = "cozy", scale = 1 }) {
  const snowman = SNOWMAN_OPTIONS.find((s) => s.id === snowmanId) || SNOWMAN_OPTIONS[0];
  const frames = snowman.frames;
  const [frameIdx, setFrameIdx] = useState(0);

  useEffect(() => {
    if (!frames || frames.length < 2) {
      setFrameIdx(0);
      return;
    }
    let step = 0;
    let timer = null;

    const tick = () => {
      const [nextFrame, delay] = SNOWMAN_EYE_TIMELINE[step % SNOWMAN_EYE_TIMELINE.length];
      setFrameIdx(nextFrame < frames.length ? nextFrame : 0);
      step += 1;
      timer = setTimeout(tick, delay);
    };

    tick();
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [frames]);

  const size = Math.round(92 * scale);
  return (
    <div className="ct-extra-float relative" style={{ width: `${size}px`, height: `${size}px` }}>
      {frames && frames.length > 1 ? (
        frames.map((src, idx) => (
          <img
            key={idx}
            src={src}
            alt={snowman.name}
            draggable={false}
            style={{
              width: `${size}px`,
              height: `${size}px`,
              maxWidth: "none",
              opacity: frameIdx === idx ? 1 : 0,
            }}
            className="absolute inset-0 block object-contain drop-shadow-[0_8px_16px_rgba(30,45,70,0.22)] transition-[width,height] duration-75"
          />
        ))
      ) : (
        <img
          src={snowman.src}
          alt={snowman.name}
          draggable={false}
          style={{ width: `${size}px`, height: `${size}px`, maxWidth: "none" }}
          className="block object-contain drop-shadow-[0_8px_16px_rgba(30,45,70,0.22)] transition-[width,height] duration-75"
        />
      )}
    </div>
  );
}

function OrnamentVisual({ item, scale = 1 }) {
  if (!item) return null;
  if (item.kind === "bauble") {
    return (
      <div
        className="relative flex flex-col items-center drop-shadow-md"
        style={{ transform: `scale(${scale})` }}
      >
        <div className="h-1.5 w-2 rounded-t-sm bg-amber-300 border border-amber-500/40" />
        <div
          className="h-6 w-6 rounded-full border border-white/40 relative overflow-hidden"
          style={{
            background: `radial-gradient(circle at 32% 30%, #ffffff 0%, ${item.color} 42%, ${item.color} 100%)`,
            boxShadow: `0 3px 8px ${item.color}66`,
          }}
        >
          <div className="absolute top-1 left-1.5 h-1.5 w-1.5 rounded-full bg-white/75" />
        </div>
      </div>
    );
  }
  return (
    <span
      className="block text-2xl leading-none drop-shadow-md"
      style={{ transform: `scale(${scale})` }}
    >
      {item.symbol || item.emoji}
    </span>
  );
}

export default function ChristmasTreeStage({
  treeId = "cozy",
  themeId = "cozy-cream",
  snowMode = "gentle",
  lightMode = "warm-gold",
  topperId = "none",
  decorations = [],
  extras = [],
  snowmanId = "cozy",
  snowmanScale = 1,
  snowmanPos = { x: 82, y: 80 },
  onChangeSnowmanScale,
  onChangeSnowmanPos,
  editable = false,
  selectedDecoUid = null,
  onSelectDeco,
  onMoveDeco,
  onRemoveDeco,
  shakeBurst = 0,
  toName = "",
  fromName = "",
}) {
  const stageRef = useRef(null);
  const [draggingUid, setDraggingUid] = useState(null);
  const dragMovedRef = useRef(false);
  const [snowmanSelected, setSnowmanSelected] = useState(false);
  const snowmanGestureRef = useRef(null); // { mode: 'move' | 'resize' | 'pinch', ... }

  const tree = TREE_OPTIONS.find((t) => t.id === treeId) || TREE_OPTIONS[0];
  const theme = SCENE_THEMES.find((t) => t.id === themeId) || SCENE_THEMES[0];
  const lights = LIGHT_MODES.find((l) => l.id === lightMode) || LIGHT_MODES[1];
  const topper = TOPPER_OPTIONS.find((t) => t.id === topperId) || TOPPER_OPTIONS[0];

  const snowParticles = useMemo(() => {
    if (snowMode === "none" && shakeBurst === 0) return [];
    const baseCount =
      snowMode === "fluffy" ? 34 : snowMode === "sparkle" ? 24 : snowMode === "gentle" ? 18 : 0;
    const count = baseCount + (shakeBurst > 0 ? 14 : 0);
    const chars =
      snowMode === "sparkle"
        ? ["✨", "✦", "⋆", "❄️"]
        : snowMode === "fluffy"
          ? ["❄️", "❅", "•", "❆"]
          : ["❄️", "•", "✦"];

    return Array.from({ length: count }, (_, i) => ({
      id: `${snowMode}-${shakeBurst}-${i}`,
      char: chars[i % chars.length],
      left: `${(i * 37 + 5) % 94}%`,
      size: snowMode === "fluffy" ? (i % 3 === 0 ? 15 : 10) : i % 2 === 0 ? 12 : 9,
      duration: `${3.2 + (i % 5) * 0.85}s`,
      delay: `${-((i * 0.45) % 4)}s`,
      color: theme.isDark ? "#ffffff" : i % 2 === 0 ? "#ffffff" : "#b8d6f7",
    }));
  }, [snowMode, shakeBurst, theme.isDark]);

  const handlePointerDown = (e, uid) => {
    if (!editable) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setDraggingUid(uid);
    dragMovedRef.current = false;
    onSelectDeco?.(uid);
  };

  const handlePointerMove = (e) => {
    if (!editable || !stageRef.current) return;
    if (draggingUid) {
      const rect = stageRef.current.getBoundingClientRect();
      const x = Math.max(10, Math.min(90, ((e.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(12, Math.min(86, ((e.clientY - rect.top) / rect.height) * 100));
      dragMovedRef.current = true;
      onMoveDeco?.(draggingUid, Number(x.toFixed(1)), Number(y.toFixed(1)));
      return;
    }

    const g = snowmanGestureRef.current;
    if (!g) return;
    if (g.mode === "move" && onChangeSnowmanPos) {
      const rect = stageRef.current.getBoundingClientRect();
      const x = Math.max(12, Math.min(88, ((e.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(25, Math.min(88, ((e.clientY - rect.top) / rect.height) * 100));
      onChangeSnowmanPos({ x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) });
    } else if (g.mode === "resize" && onChangeSnowmanScale) {
      const dx = e.clientX - g.startX;
      const dy = g.startY - e.clientY;
      const delta = (dx + dy) / 110;
      const next = Math.max(0.5, Math.min(2.2, g.startScale + delta));
      onChangeSnowmanScale(Number(next.toFixed(2)));
    }
  };

  const handlePointerUp = () => {
    setDraggingUid(null);
    snowmanGestureRef.current = null;
  };

  const handleSnowmanTouchStart = (e) => {
    if (!editable) return;
    setSnowmanSelected(true);
    if (e.touches.length === 2 && onChangeSnowmanScale) {
      e.stopPropagation();
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      snowmanGestureRef.current = { mode: "pinch", startDist: dist || 1, startScale: snowmanScale };
    }
  };

  const handleSnowmanTouchMove = (e) => {
    if (!editable || e.touches.length !== 2) return;
    const g = snowmanGestureRef.current;
    if (!g || g.mode !== "pinch" || !onChangeSnowmanScale) return;
    e.preventDefault();
    e.stopPropagation();
    const t1 = e.touches[0];
    const t2 = e.touches[1];
    const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
    const ratio = dist / g.startDist;
    const next = Math.max(0.5, Math.min(2.2, g.startScale * ratio));
    onChangeSnowmanScale(Number(next.toFixed(2)));
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onClick={() => {
        if (editable) {
          onSelectDeco?.(null);
          setSnowmanSelected(false);
        }
      }}
      className="relative w-full overflow-hidden rounded-[2rem] border-2 shadow-xl transition-all duration-300 select-none"
      style={{
        background: theme.bg,
        borderColor: theme.border,
        minHeight: "430px",
        aspectRatio: "4 / 5",
      }}
    >
      <style>{STAGE_CSS}</style>

      {/* Top greeting badge */}
      <div className="relative z-20 flex items-center justify-between px-4 pt-3.5 text-xs font-bold">
        <span
          className="rounded-full px-3 py-1 shadow-sm backdrop-blur-md"
          style={{
            background: theme.isDark ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.85)",
            color: theme.textColor,
          }}
        >
          {toName?.trim() ? `🎄 For ${toName.trim()}` : "🎄 Merry Christmas"}
        </span>
        {fromName?.trim() && (
          <span
            className="rounded-full px-3 py-1 shadow-sm backdrop-blur-md"
            style={{
              background: theme.isDark ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.85)",
              color: theme.textColor,
            }}
          >
            From {fromName.trim()} ✨
          </span>
        )}
      </div>

      {/* Snowfall Overlay */}
      <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        {snowParticles.map((p) => (
          <span
            key={p.id}
            className="ct-snowflake"
            style={{
              left: p.left,
              fontSize: `${p.size}px`,
              color: p.color,
              animationDuration: p.duration,
              animationDelay: p.delay,
              textShadow: theme.isDark ? "0 0 6px rgba(255,255,255,0.6)" : "0 1px 2px rgba(0,0,0,0.08)",
            }}
          >
            {p.char}
          </span>
        ))}
      </div>

      {/* Falling Leaves / Pine Needles in the Breeze */}
      <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        {[
          { left: "38%", top: "24%", dur: "4.6s", delay: "-0.8s", char: "🍃", size: 17 },
          { left: "54%", top: "30%", dur: "5.2s", delay: "-2.4s", char: "🌿", size: 16 },
          { left: "44%", top: "42%", dur: "4.9s", delay: "-3.6s", char: "🍃", size: 18 },
          { left: "60%", top: "36%", dur: "5.5s", delay: "-1.5s", char: "🍂", size: 15 },
          { left: "34%", top: "48%", dur: "4.8s", delay: "-2.9s", char: "🌿", size: 16 },
          { left: "50%", top: "22%", dur: "5.4s", delay: "-4.1s", char: "🍃", size: 16 },
        ].map((leaf, i) => (
          <span
            key={i}
            className="ct-leaf-fall"
            style={{
              left: leaf.left,
              top: leaf.top,
              fontSize: `${leaf.size}px`,
              animationDuration: leaf.dur,
              animationDelay: leaf.delay,
            }}
          >
            {leaf.char}
          </span>
        ))}
      </div>

      {/* Tree Image + Lights + Ornaments Container (swaying in the breeze) */}
      <div className="ct-tree-breeze relative z-10 mx-auto flex h-[78%] w-full max-w-[340px] items-center justify-center pt-2">
        <img
          src={tree.src}
          alt={tree.name}
          draggable={false}
          className="max-h-full max-w-full object-contain drop-shadow-[0_12px_24px_rgba(40,25,20,0.15)] transition-transform duration-300"
        />

        {/* Optional Topper */}
        {topper.id !== "none" && (
          <div
            className="pointer-events-none absolute z-20 text-3xl drop-shadow-[0_0_12px_rgba(255,215,100,0.9)]"
            style={{ top: "3%", left: "50%", transform: "translateX(-50%)" }}
          >
            {topper.emoji}
          </div>
        )}

        {/* Fairy Lights Overlay */}
        {lights.colors.length > 0 &&
          LIGHT_POSITIONS.map((pos, idx) => {
            const color = lights.colors[idx % lights.colors.length];
            return (
              <span
                key={idx}
                className="ct-light-bulb z-20"
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  backgroundColor: color,
                  boxShadow: `0 0 10px 3px ${color}, 0 0 18px 5px ${color}88`,
                  animationDuration: `${1.3 + (idx % 4) * 0.35}s`,
                  animationDelay: `${(idx % 5) * 0.25}s`,
                }}
              />
            );
          })}

        {/* Custom Placed Decorations */}
        {decorations.map((deco) => {
          const item = DECORATION_ITEMS.find((d) => d.id === deco.itemId);
          const isSelected = editable && selectedDecoUid === deco.uid;
          return (
            <div
              key={deco.uid}
              onPointerDown={(e) => handlePointerDown(e, deco.uid)}
              onClick={(e) => {
                e.stopPropagation();
                if (editable && !dragMovedRef.current) {
                  onSelectDeco?.(deco.uid);
                }
              }}
              className={`ct-ornament z-30 ${editable ? "cursor-grab active:cursor-grabbing" : ""}`}
              style={{
                left: `${deco.x}%`,
                top: `${deco.y}%`,
              }}
              title={editable ? "Drag to move or tap to edit" : item?.name}
            >
              <div
                className={`relative rounded-full p-0.5 transition ${isSelected ? "ring-2 ring-rose-400 bg-white/40 backdrop-blur-xs" : ""
                  }`}
              >
                <OrnamentVisual item={item} scale={deco.scale || 1} />
                {isSelected && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveDeco?.(deco.uid);
                    }}
                    className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-[11px] font-bold text-white shadow hover:bg-rose-700"
                    title="Remove decoration"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Fallen Leaves & Pine Needles Resting on the Ground */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 left-0 right-0 z-10 flex items-center justify-center gap-6 text-xs opacity-75"
      >
        <span style={{ transform: "rotate(-18deg)" }}>🍃</span>
        <span style={{ transform: "rotate(24deg)" }}>🍂</span>
        <span style={{ transform: "rotate(-10deg)" }}>🌿</span>
        <span style={{ transform: "rotate(32deg)" }}>🍃</span>
        <span style={{ transform: "rotate(-28deg)" }}>🍂</span>
      </div>

      {/* Under-tree Extras (left side) */}
      {extras.filter((id) => id !== "snowman").length > 0 && (
        <div className="relative z-20 -mt-10 flex items-end justify-start gap-2 px-4 pb-2 pointer-events-none">
          {extras
            .filter((id) => id !== "snowman")
            .map((extraId, idx) => {
              const extra = UNDER_TREE_EXTRAS.find((u) => u.id === extraId);
              if (!extra) return null;
              return (
                <span
                  key={extraId}
                  className="ct-extra-float text-3xl drop-shadow-sm"
                  style={{ animationDelay: `${idx * 0.35}s` }}
                  title={extra.name}
                >
                  {extra.emoji}
                </span>
              );
            })}
        </div>
      )}

      {/* Draggable & Pinch/Handle-Resizable Snowman */}
      {extras.includes("snowman") && (
        <div
          onPointerDown={(e) => {
            if (!editable) return;
            e.stopPropagation();
            e.currentTarget.setPointerCapture?.(e.pointerId);
            setSnowmanSelected(true);
            onSelectDeco?.(null);
            snowmanGestureRef.current = { mode: "move" };
          }}
          onTouchStart={handleSnowmanTouchStart}
          onTouchMove={handleSnowmanTouchMove}
          onClick={(e) => {
            e.stopPropagation();
            if (editable) setSnowmanSelected(true);
          }}
          className={`absolute z-30 w-max select-none touch-none ${editable ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
            }`}
          style={{
            left: `${snowmanPos?.x ?? 82}%`,
            top: `${snowmanPos?.y ?? 80}%`,
            transform: "translate(-50%, -50%)",
          }}
          title={editable ? "Drag to move · Pinch or drag corner to resize" : "Cute Snowman"}
        >
          <div
            className={`relative rounded-2xl p-1 transition ${editable && snowmanSelected ? "ring-2 ring-rose-400/80 bg-white/25 backdrop-blur-[1px]" : ""
              }`}
          >
            <BigCuteSnowman snowmanId={snowmanId} scale={snowmanScale} />

            {/* 1-finger / mouse corner resize handle */}
            {editable && snowmanSelected && onChangeSnowmanScale && (
              <button
                type="button"
                onPointerDown={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  const startX = e.clientX;
                  const startY = e.clientY;
                  const startScale = snowmanScale;

                  const onWinMove = (ev) => {
                    const dx = ev.clientX - startX;
                    const dy = startY - ev.clientY;
                    const next = Math.max(0.5, Math.min(2.2, startScale + (dx + dy) / 100));
                    onChangeSnowmanScale(Number(next.toFixed(2)));
                  };
                  const onWinUp = () => {
                    window.removeEventListener("pointermove", onWinMove);
                    window.removeEventListener("pointerup", onWinUp);
                    window.removeEventListener("pointercancel", onWinUp);
                  };

                  window.addEventListener("pointermove", onWinMove);
                  window.addEventListener("pointerup", onWinUp);
                  window.addEventListener("pointercancel", onWinUp);
                }}
                className="absolute -right-2.5 -top-2.5 flex h-7 w-7 cursor-nwse-resize items-center justify-center rounded-full border-2 border-rose-300 bg-white text-xs font-extrabold text-[#7c3f4f] shadow-md hover:bg-rose-50"
                title="Drag with finger to resize"
              >
                ⤢
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
