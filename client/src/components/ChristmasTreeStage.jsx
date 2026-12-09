import { useEffect, useMemo, useRef, useState } from "react";
import {
  DECORATION_ITEMS,
  LIGHT_MODES,
  SCENE_THEMES,
  SNOWMAN_OPTIONS,
  TOPPER_OPTIONS,
  TREE_OPTIONS,
  UNDER_TREE_EXTRAS,
  UNDER_TREE_OPENABLE_GIFTS,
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
  @keyframes ct-gift-pop {
    0% { transform: scale(0.7) translateY(14px); opacity: 0; }
    65% { transform: scale(1.05) translateY(-2px); opacity: 1; }
    100% { transform: scale(1) translateY(0px); opacity: 1; }
  }
  @keyframes ct-box-wiggle {
    0%, 100% { transform: rotate(0deg); }
    20% { transform: rotate(-3deg); }
    40% { transform: rotate(3deg); }
    60% { transform: rotate(-2deg); }
    80% { transform: rotate(0deg); }
  }
  .ct-gift-pop { animation: ct-gift-pop 0.34s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
  .ct-box-wiggle:hover { animation: ct-box-wiggle 0.55s ease-in-out; }
  @keyframes ct-snowman-walk {
    0%, 10% { transform: translateX(0px); }
    38%, 55% { transform: translateX(-44px); }
    85%, 100% { transform: translateX(0px); }
  }
  @keyframes ct-snowman-waddle {
    0%, 100% { transform: rotate(-2.8deg) translateY(0px); }
    25% { transform: rotate(0deg) translateY(-3.5px); }
    50% { transform: rotate(2.8deg) translateY(0px); }
    75% { transform: rotate(0deg) translateY(-3.5px); }
  }
  .ct-snowman-walk {
    animation: ct-snowman-walk 11s ease-in-out infinite;
  }
  .ct-snowman-waddle {
    transform-origin: bottom center;
    animation: ct-snowman-waddle 0.72s ease-in-out infinite;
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

function BigCuteSnowman({ snowmanId = "cozy", scale = 1, isWalking = true }) {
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
    <div
      className={`${isWalking ? "ct-snowman-waddle" : "ct-extra-float"} relative`}
      style={{ width: `${size}px`, height: `${size}px` }}
    >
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

function TopCanopyFairyLights({ frames }) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!frames || frames.length < 2) return;
    const id = setInterval(() => {
      setTick((prev) => prev + 1);
    }, 950);
    return () => clearInterval(id);
  }, [frames]);

  if (!frames || frames.length === 0) return null;
  const activeIdx = frames.length > 1 ? tick % frames.length : 0;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 right-0 top-3 z-[18] px-1"
    >
      <div className="relative w-full">
        {frames.map((src, idx) => (
          <img
            key={src || idx}
            src={src}
            alt=""
            draggable={false}
            className={`${idx === 0 ? "relative block w-full h-auto" : "absolute inset-0 h-full w-full"
              } object-contain transition-opacity duration-500 ease-in-out`}
            style={{ opacity: activeIdx === idx ? 1 : 0 }}
          />
        ))}
      </div>
    </div>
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
  openableGifts = ["teddy", "cocoa", "snowglobe"],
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
  const [openedGifts, setOpenedGifts] = useState([]);
  const [revealedGift, setRevealedGift] = useState(null);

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

      {/* Full-Depth Perspective Ground Surface (fades smoothly from horizon behind tree & snowman) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 top-[48%] z-[2] overflow-hidden">
        {/* Soft horizon-to-foreground ground plane */}
        <div
          className="absolute inset-0"
          style={{
            background: theme.isDark
              ? "linear-gradient(180deg, rgba(165,192,235,0) 0%, rgba(165,192,235,0.14) 22%, rgba(145,175,220,0.28) 52%, rgba(110,140,190,0.42) 100%)"
              : "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(242,248,255,0.55) 20%, rgba(235,244,253,0.92) 48%, #dceaf7 100%)",
          }}
        />
        {/* Subtle distant snowdrift contour (soft, no hard edge) */}
        <div
          className="absolute -left-[15%] -right-[15%] top-[24%] h-[42%] rounded-t-[100%] blur-[10px]"
          style={{
            background: theme.isDark
              ? "linear-gradient(180deg, rgba(205,225,252,0.16) 0%, rgba(150,178,220,0) 100%)"
              : "linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 100%)",
          }}
        />
        {/* Soft perspective contact shadow directly beneath the tree stem */}
        <div
          className="absolute left-1/2 top-[52%] h-7 w-44 -translate-x-1/2 rounded-full"
          style={{
            background: theme.isDark
              ? "radial-gradient(ellipse at center, rgba(10,14,28,0.48) 0%, rgba(10,14,28,0) 72%)"
              : "radial-gradient(ellipse at center, rgba(45,35,38,0.22) 0%, rgba(45,35,38,0) 72%)",
          }}
        />
      </div>

      {/* Draped Canopy Fairy Lights Across Top of Stage */}
      <TopCanopyFairyLights frames={lights.garlandFrames} />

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

      {/* Fallen Leaves & Pine Needles Scattered Organically Around Tree Base */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[24%] z-10 h-12"
      >
        {[
          { left: "23%", bottom: "45%", rot: "-24deg", char: "🍃", size: 13 },
          { left: "31%", bottom: "12%", rot: "22deg", char: "🍂", size: 12 },
          { left: "39%", bottom: "62%", rot: "-14deg", char: "🌿", size: 14 },
          { left: "46%", bottom: "8%", rot: "34deg", char: "🍃", size: 12 },
          { left: "53%", bottom: "50%", rot: "-32deg", char: "🍂", size: 13 },
          { left: "62%", bottom: "18%", rot: "16deg", char: "🍃", size: 14 },
          { left: "69%", bottom: "54%", rot: "-20deg", char: "🌿", size: 12 },
        ].map((item, idx) => (
          <span
            key={idx}
            className="absolute drop-shadow-xs"
            style={{
              left: item.left,
              bottom: item.bottom,
              fontSize: `${item.size}px`,
              transform: `rotate(${item.rot})`,
              opacity: 0.85,
            }}
          >
            {item.char}
          </span>
        ))}
      </div>

      {/* Under-tree Openable Illustrated Gifts (resting on snow left & right of tree trunk) */}
      {(openableGifts.length > 0 || extras.filter((id) => id !== "snowman").length > 0) && (() => {
        const leftGifts = openableGifts.filter((_, i) => i % 2 === 0);
        const rightGifts = openableGifts.filter((_, i) => i % 2 === 1);
        const renderGiftBtn = (giftId, idx) => {
          const gift = UNDER_TREE_OPENABLE_GIFTS.find((g) => g.id === giftId);
          if (!gift) return null;
          const isOpened = openedGifts.includes(giftId);
          const sizePx = idx === 0 ? 48 : 42;
          return (
            <button
              key={giftId}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (!isOpened) setOpenedGifts((prev) => [...prev, giftId]);
                setRevealedGift(gift);
              }}
              className="pointer-events-auto group relative flex flex-col items-center cursor-pointer transition-transform hover:-translate-y-1.5 hover:scale-105 active:scale-95"
              title={isOpened ? gift.name : `Tap to unwrap ${gift.name}`}
            >
              {/* Soft ground contact shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-0.5 left-1/2 h-2.5 w-[84%] -translate-x-1/2 rounded-full"
                style={{
                  background: theme.isDark
                    ? "radial-gradient(ellipse at center, rgba(10,14,28,0.45) 0%, rgba(10,14,28,0) 74%)"
                    : "radial-gradient(ellipse at center, rgba(45,35,38,0.22) 0%, rgba(45,35,38,0) 74%)",
                }}
              />
              {isOpened ? (
                gift.itemSrc ? (
                  <img
                    src={gift.itemSrc}
                    alt={gift.name}
                    draggable={false}
                    style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
                    className="ct-gift-pop relative z-10 object-contain drop-shadow-[0_4px_8px_rgba(35,20,15,0.22)]"
                  />
                ) : (
                  <div className="ct-gift-pop relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/90 bg-white/90 text-xl shadow-[0_4px_10px_rgba(40,20,15,0.2)]">
                    {gift.emoji}
                  </div>
                )
              ) : (
                <img
                  src={gift.src}
                  alt={gift.name}
                  draggable={false}
                  style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
                  className="ct-box-wiggle relative z-10 object-contain drop-shadow-[0_4px_6px_rgba(35,20,15,0.18)]"
                />
              )}
            </button>
          );
        };

        return (
          <div className="pointer-events-none absolute bottom-[21.5%] left-1/2 z-30 flex w-full max-w-[330px] -translate-x-1/2 items-end justify-between px-3">
            {/* Left of tree trunk */}
            <div className="flex items-end justify-end -space-x-1.5 pr-7 flex-1">
              {leftGifts.map((gId, i) => renderGiftBtn(gId, i))}
            </div>
            {/* Clear center gap for tree trunk & built-in gift */}
            <div className="w-[58px] shrink-0" />
            {/* Right of tree trunk */}
            <div className="flex items-end justify-start -space-x-1.5 pl-2 flex-1">
              {rightGifts.map((gId, i) => renderGiftBtn(gId, i))}
              {extras
                .filter((id) => id !== "snowman")
                .map((extraId, idx) => {
                  const extra = UNDER_TREE_EXTRAS.find((u) => u.id === extraId);
                  if (!extra) return null;
                  return (
                    <span
                      key={extraId}
                      className="ct-extra-float pointer-events-none pl-1.5 text-xl drop-shadow-[0_4px_6px_rgba(30,15,12,0.22)]"
                      style={{ animationDelay: `${idx * 0.35}s` }}
                      title={extra.name}
                    >
                      {extra.emoji}
                    </span>
                  );
                })}
            </div>
          </div>
        );
      })()}

      {/* Festive Unwrapped Gift Celebration Overlay */}
      {revealedGift && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            setRevealedGift(null);
          }}
          className="absolute inset-0 z-40 flex items-center justify-center bg-black/25 p-4 backdrop-blur-[3px]"
        >
          <div
            className="ct-gift-pop relative w-full max-w-[270px] overflow-hidden rounded-3xl p-[3px] shadow-2xl"
            style={{
              background:
                "repeating-linear-gradient(135deg, #d95f76 0 10px, #fff8f5 10px 20px, #3b6e52 20px 30px, #fff8f5 30px 40px)",
            }}
            onClick={(e) => {
              e.stopPropagation();
              setRevealedGift(null);
            }}
          >
            <div
              className="relative rounded-[21px] px-5 py-5 text-center"
              style={{ background: revealedGift.accentBg || "#fffdf9" }}
            >
              <div className="mb-1 flex items-center justify-center gap-2 text-xs">
                <span>✨</span>
                <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-[#7c3f4f] shadow-xs">
                  {toName?.trim() ? `Gift for ${toName.trim()}` : "Unwrapped!"}
                </span>
                <span>✨</span>
              </div>

              <div className="mx-auto my-2 flex h-24 w-24 items-center justify-center rounded-full bg-white/90 p-2 shadow-md ring-4 ring-rose-100/80">
                {revealedGift.itemSrc ? (
                  <img
                    src={revealedGift.itemSrc}
                    alt={revealedGift.name}
                    draggable={false}
                    className="h-full w-full object-contain drop-shadow-sm"
                  />
                ) : (
                  <span className="text-4xl">{revealedGift.emoji}</span>
                )}
              </div>

              <p
                className="text-xl font-bold text-[#3E2723]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                {revealedGift.name}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5e4a47]">{revealedGift.note}</p>

              <button
                type="button"
                className="mt-3.5 rounded-full bg-gradient-to-r from-[#a65d5d] to-[#7c3f4f] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm"
              >
                Yay! Keep ✨
              </button>
            </div>
          </div>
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
            className={`relative rounded-2xl p-1 transition ${!(editable && snowmanSelected) ? "ct-snowman-walk" : ""
              } ${editable && snowmanSelected ? "ring-2 ring-rose-400/80 bg-white/25 backdrop-blur-[1px]" : ""}`}
          >
            {/* Ground contact shadow beneath the snowman */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-0.5 left-1/2 h-3.5 w-[72%] -translate-x-1/2 rounded-full"
              style={{
                background: theme.isDark
                  ? "radial-gradient(ellipse at center, rgba(10,14,28,0.45) 0%, rgba(10,14,28,0) 74%)"
                  : "radial-gradient(ellipse at center, rgba(45,35,38,0.22) 0%, rgba(45,35,38,0) 74%)",
              }}
            />
            <BigCuteSnowman
              snowmanId={snowmanId}
              scale={snowmanScale}
              isWalking={!(editable && snowmanSelected)}
            />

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
