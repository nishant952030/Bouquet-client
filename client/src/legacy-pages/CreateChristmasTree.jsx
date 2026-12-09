import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, ShoppingCart, Trash2, Wand2, Share2, Plus, Minus } from "lucide-react";
import CreatorNavbar from "../components/CreatorNavbar";
import ChristmasTreeStage from "../components/ChristmasTreeStage";
import MusicSelector from "../components/MusicSelector";
import {
  AUTO_DECORATE_PRESETS,
  CHRISTMAS_NOTE_PRESETS,
  DECORATION_ITEMS,
  LIGHT_MODES,
  SCENE_THEMES,
  SNOWMAN_OPTIONS,
  SNOW_MODES,
  TOPPER_OPTIONS,
  TREE_OPTIONS,
  UNDER_TREE_EXTRAS,
  UNDER_TREE_OPENABLE_GIFTS,
} from "../data/christmasTreeCatalog";
import { addGiftCartItem } from "../lib/giftCart";
import { loadSavedGiftLinks } from "../lib/giftBundle";
import { generateNoteWithGrok } from "../lib/grok";
import { applySeo } from "../lib/seo";
import { trackEvent } from "../lib/analytics";

const TREE_DRAFT_KEY = "pw_christmas_tree_draft";

function loadTreeDraft() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(TREE_DRAFT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function makeUid() {
  return `d${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export default function CreateChristmasTree() {
  const navigate = useNavigate();
  const [draft] = useState(() => loadTreeDraft());

  const [treeId, setTreeId] = useState(() => draft?.treeId || "cozy");
  const [themeId, setThemeId] = useState(() => draft?.themeId || "cozy-cream");
  const [snowMode, setSnowMode] = useState(() => draft?.snowMode || "gentle");
  const [lightMode, setLightMode] = useState(() => draft?.lightMode || "warm-gold");
  const [topperId, setTopperId] = useState(() => draft?.topperId || "none");
  const [decorations, setDecorations] = useState(() =>
    Array.isArray(draft?.decorations)
      ? draft.decorations.map((p) => ({ ...p, uid: p.uid || makeUid() }))
      : AUTO_DECORATE_PRESETS.slice(0, 4).map((p) => ({ ...p, uid: makeUid() }))
  );
  const [extras, setExtras] = useState(() =>
    Array.isArray(draft?.extras) ? draft.extras : ["snowman"]
  );
  const [openableGifts, setOpenableGifts] = useState(() =>
    Array.isArray(draft?.openableGifts) ? draft.openableGifts : ["teddy", "cocoa", "snowglobe"]
  );
  const [snowmanId, setSnowmanId] = useState(() => draft?.snowmanId || "cozy");
  const [snowmanScale, setSnowmanScale] = useState(() =>
    typeof draft?.snowmanScale === "number" ? draft.snowmanScale : 1
  );
  const [snowmanPos, setSnowmanPos] = useState(() =>
    draft?.snowmanPos && typeof draft.snowmanPos.x === "number"
      ? draft.snowmanPos
      : { x: 82, y: 80 }
  );
  const [selectedDecoUid, setSelectedDecoUid] = useState(null);

  const [toName, setToName] = useState(() => draft?.toName || "");
  const [fromName, setFromName] = useState(() => draft?.fromName || "");
  const [note, setNote] = useState(() => draft?.note ?? CHRISTMAS_NOTE_PRESETS[0]);
  const [musicTrack, setMusicTrack] = useState(() => draft?.musicTrack || "feliz-navidad-piano");
  const [savedLinks] = useState(() =>
    loadSavedGiftLinks().filter((l) => l.items?.some((it) => it.type === "christmas_tree"))
  );
  const [copiedSavedUrl, setCopiedSavedUrl] = useState("");
  const [showPairModal, setShowPairModal] = useState(false);
  const [showAiWriter, setShowAiWriter] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [isGeneratingNote, setIsGeneratingNote] = useState(false);
  const [aiError, setAiError] = useState("");

  useEffect(() => {
    applySeo({
      title: "Decorate a Cute Christmas Tree | Custom Digital Gift | Petals & Words",
      description:
        "Choose a cute Christmas tree, add snow, twinkling fairy lights, custom ornaments, and a heartfelt holiday note to share with loved ones.",
      path: "/create-tree",
    });
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(
        TREE_DRAFT_KEY,
        JSON.stringify({
          treeId,
          themeId,
          snowMode,
          lightMode,
          topperId,
          decorations: decorations.map(({ itemId, x, y, scale }) => ({ itemId, x, y, scale })),
          extras,
          openableGifts,
          snowmanId,
          snowmanScale,
          snowmanPos,
          toName,
          fromName,
          note,
          musicTrack,
        })
      );
    } catch {}
  }, [treeId, themeId, snowMode, lightMode, topperId, decorations, extras, openableGifts, snowmanId, snowmanScale, snowmanPos, toName, fromName, note, musicTrack]);

  const handleAddDecoration = (itemId) => {
    // Place new ornament within the tree triangle area
    const y = 32 + Math.random() * 38;
    const spread = ((y - 25) / 50) * 26 + 6;
    const x = 50 + (Math.random() * 2 - 1) * spread;
    const uid = makeUid();
    setDecorations((prev) => [
      ...prev,
      {
        uid,
        itemId,
        x: Number(x.toFixed(1)),
        y: Number(y.toFixed(1)),
        scale: 1,
      },
    ]);
    setSelectedDecoUid(uid);
  };

  const handleMoveDeco = (uid, x, y) => {
    setDecorations((prev) => prev.map((d) => (d.uid === uid ? { ...d, x, y } : d)));
  };

  const handleRemoveDeco = (uid) => {
    setDecorations((prev) => prev.filter((d) => d.uid !== uid));
    if (selectedDecoUid === uid) setSelectedDecoUid(null);
  };

  const handleScaleSelected = (delta) => {
    if (!selectedDecoUid) return;
    setDecorations((prev) =>
      prev.map((d) =>
        d.uid === selectedDecoUid
          ? { ...d, scale: Number(Math.max(0.65, Math.min(1.6, (d.scale || 1) + delta)).toFixed(2)) }
          : d
      )
    );
  };

  const handleAutoDecorate = () => {
    setDecorations(AUTO_DECORATE_PRESETS.map((p) => ({ ...p, uid: makeUid() })));
    setSelectedDecoUid(null);
  };

  const toggleExtra = (id) => {
    setExtras((prev) => (prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]));
  };

  const toggleOpenableGift = (id) => {
    setOpenableGifts((prev) => (prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]));
  };

  const buildPayload = () => ({
    v: 1,
    treeId,
    themeId,
    snowMode,
    lightMode,
    topperId,
    decorations: decorations.map(({ itemId, x, y, scale }) => ({ itemId, x, y, scale })),
    extras,
    openableGifts,
    snowmanId,
    snowmanScale,
    snowmanPos,
    toName: toName.trim(),
    fromName: fromName.trim(),
    note: note.trim(),
    musicTrack,
  });

  const handlePreviewTree = () => {
    const payload = {
      ...buildPayload(),
      isPreview: true,
      createdAt: new Date().toISOString(),
    };
    const id = `tr${Date.now()}${Math.random().toString(36).slice(2, 7)}`;

    try {
      localStorage.setItem(`tree_share_${id}`, JSON.stringify(payload));
    } catch {}

    trackEvent("preview_christmas_tree", { treeId, decoCount: decorations.length });
    navigate(`/tree/${id}`);
  };

  const handleAddToCart = (nextPath = "/cart") => {
    addGiftCartItem("christmas_tree", buildPayload());
    trackEvent("add_to_cart_christmas_tree", { treeId, priceUsd: 3.99, paired: nextPath === "/create" });
    setShowPairModal(false);
    navigate(nextPath);
  };

  const selectedDeco = decorations.find((d) => d.uid === selectedDecoUid);

  return (
    <div
      className="min-h-screen pb-24 text-[#3E2723]"
      style={{
        background: "linear-gradient(160deg, #fdf6f0 0%, #f8edf0 55%, #fdf0f5 100%)",
        fontFamily: "'Manrope', sans-serif",
      }}
    >
      <CreatorNavbar />

      <div className="mx-auto max-w-6xl px-4">
        {/* Header */}
        <div className="mb-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100/80 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-rose-700">
            <Sparkles className="h-3.5 w-3.5" /> Holiday Studio
          </span>
          <h1
            className="mt-2 text-3xl font-bold tracking-tight text-[#3E2723] sm:text-4xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Decorate a Cute Christmas Tree
          </h1>
          <p className="mt-1 text-sm text-[#6b5e5f]">
            Pick your tree, customize snow &amp; fairy lights, drag ornaments anywhere, and share!
          </p>
        </div>

        {/* Saved Generated Links Banner */}
        {savedLinks.length > 0 && (
          <div className="mb-5 rounded-2xl border border-emerald-200 bg-white/90 px-4 py-3 shadow-sm">
            <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              🎁 Your Saved Christmas Tree Link{savedLinks.length > 1 ? "s" : ""}
            </p>
            <div className="space-y-2">
              {savedLinks.slice(0, 3).map((saved) => (
                <div
                  key={saved.id || saved.url}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-emerald-50/60 px-3 py-2 text-xs"
                >
                  <span className="truncate font-semibold text-[#3E2723]">
                    {saved.title} — <span className="font-normal text-stone-500">{saved.url}</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(saved.url);
                          setCopiedSavedUrl(saved.url);
                          setTimeout(() => setCopiedSavedUrl(""), 1800);
                        } catch {}
                      }}
                      className="rounded-full bg-white px-3 py-1 font-bold text-emerald-700 shadow-xs hover:bg-emerald-100"
                    >
                      {copiedSavedUrl === saved.url ? "Copied!" : "Copy"}
                    </button>
                    <a
                      href={saved.url}
                      className="rounded-full bg-emerald-700 px-3 py-1 font-bold text-white hover:bg-emerald-800"
                    >
                      Open
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Studio Grid */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left: Sticky Live Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <ChristmasTreeStage
              treeId={treeId}
              themeId={themeId}
              snowMode={snowMode}
              lightMode={lightMode}
              topperId={topperId}
              decorations={decorations}
              extras={extras}
              openableGifts={openableGifts}
              snowmanId={snowmanId}
              snowmanScale={snowmanScale}
              snowmanPos={snowmanPos}
              onChangeSnowmanScale={setSnowmanScale}
              onChangeSnowmanPos={setSnowmanPos}
              editable
              selectedDecoUid={selectedDecoUid}
              onSelectDeco={setSelectedDecoUid}
              onMoveDeco={handleMoveDeco}
              onRemoveDeco={handleRemoveDeco}
              toName={toName}
              fromName={fromName}
            />

            {/* Stage Quick Controls */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white bg-white/85 p-2.5 shadow-sm backdrop-blur-md">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleAutoDecorate}
                  className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100"
                >
                  <Wand2 className="h-3.5 w-3.5" /> Auto-Decorate
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDecorations([]);
                    setSelectedDecoUid(null);
                  }}
                  className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-3 py-1.5 text-xs font-bold text-stone-600 transition hover:bg-stone-200"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Clear
                </button>
              </div>

              {selectedDeco ? (
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-stone-500">Size:</span>
                  <button
                    type="button"
                    onClick={() => handleScaleSelected(-0.15)}
                    className="rounded-full bg-stone-100 p-1 text-stone-700 hover:bg-stone-200"
                    title="Smaller"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleScaleSelected(0.15)}
                    className="rounded-full bg-stone-100 p-1 text-stone-700 hover:bg-stone-200"
                    title="Larger"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <span className="text-[11px] font-medium text-stone-400">
                  Tip: Drag ornaments to arrange ✨
                </span>
              )}
            </div>
          </div>

          {/* Right: Customization Panels */}
          <div className="space-y-5 lg:col-span-7">
            {/* 1. Choose Tree */}
            <section className="rounded-3xl border border-white bg-white/85 p-5 shadow-sm backdrop-blur-md">
              <h2 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-[#a65d5d]">
                1. Choose Your Tree
              </h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {TREE_OPTIONS.map((t) => {
                  const active = treeId === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTreeId(t.id)}
                      className={`flex flex-col items-center rounded-2xl border-2 p-2.5 text-center transition ${
                        active
                          ? "border-[#a65d5d] bg-[#fff5f4] shadow-md"
                          : "border-stone-200/70 bg-white/70 hover:border-rose-200"
                      }`}
                    >
                      <img
                        src={t.src}
                        alt={t.name}
                        className="mb-2 h-24 w-24 object-contain"
                      />
                      <span className="text-xs font-bold text-[#3E2723]">{t.name}</span>
                      <span className="mt-0.5 text-[10px] text-[#705f58]">{t.desc}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 2. Scene & Snow */}
            <section className="rounded-3xl border border-white bg-white/85 p-5 shadow-sm backdrop-blur-md">
              <h2 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-[#a65d5d]">
                2. Backdrop &amp; Snowfall
              </h2>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {SCENE_THEMES.map((theme) => {
                  const active = themeId === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => setThemeId(theme.id)}
                      className={`flex items-center gap-2 rounded-2xl border-2 px-3 py-2.5 text-left text-xs font-bold transition ${
                        active
                          ? "border-[#a65d5d] bg-[#fff5f4]"
                          : "border-stone-200/70 bg-white hover:border-rose-200"
                      }`}
                    >
                      <span className="text-base">{theme.emoji}</span>
                      <span>{theme.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {SNOW_MODES.map((s) => {
                  const active = snowMode === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSnowMode(s.id)}
                      className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                        active
                          ? "border-[#7c3f4f] bg-[#7c3f4f] text-white"
                          : "border-stone-200 bg-[#faf8f6] text-stone-700 hover:border-rose-300"
                      }`}
                    >
                      {s.emoji} {s.name}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 3. Fairy Lights */}
            <section className="rounded-3xl border border-white bg-white/85 p-5 shadow-sm backdrop-blur-md">
              <h2 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-[#a65d5d]">
                3. Twinkling Fairy Lights
              </h2>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                {LIGHT_MODES.map((l) => {
                  const active = lightMode === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setLightMode(l.id)}
                      className={`flex flex-col items-center gap-1.5 rounded-2xl border-2 p-2.5 text-xs font-bold transition ${
                        active
                          ? "border-[#a65d5d] bg-[#fff5f4]"
                          : "border-stone-200/70 bg-white hover:border-rose-200"
                      }`}
                    >
                      <div className="flex h-5 items-center gap-1">
                        {l.colors.length === 0 ? (
                          <span className="text-xs text-stone-400">Off</span>
                        ) : (
                          l.colors.slice(0, 4).map((c, idx) => (
                            <span
                              key={idx}
                              className="h-3 w-3 rounded-full border border-black/10"
                              style={{ backgroundColor: c, boxShadow: `0 0 6px ${c}` }}
                            />
                          ))
                        )}
                      </div>
                      <span className="text-[11px]">{l.name}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 4. Custom Ornaments & Decorations */}
            <section className="rounded-3xl border border-white bg-white/85 p-5 shadow-sm backdrop-blur-md">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#a65d5d]">
                  4. Add Decorations ({decorations.length})
                </h2>
                <span className="text-[11px] text-[#705f58]">Tap to add, drag on tree</span>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {DECORATION_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleAddDecoration(item.id)}
                    className="flex flex-col items-center gap-1 rounded-2xl border border-stone-200/80 bg-[#faf8f6] px-2 py-2.5 text-center transition hover:-translate-y-0.5 hover:border-rose-300 hover:bg-[#fff5f4]"
                  >
                    <span className="text-xl leading-none">{item.emoji}</span>
                    <span className="text-[11px] font-semibold text-[#3E2723]">{item.name}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* 5. Topper & Under-Tree Extras */}
            <section className="rounded-3xl border border-white bg-white/85 p-5 shadow-sm backdrop-blur-md">
              <h2 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-[#a65d5d]">
                5. Topper &amp; Under-Tree Extras
              </h2>
              <div className="flex flex-wrap gap-2">
                {TOPPER_OPTIONS.map((tp) => {
                  const active = topperId === tp.id;
                  return (
                    <button
                      key={tp.id}
                      type="button"
                      onClick={() => setTopperId(tp.id)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                        active
                          ? "border-[#a65d5d] bg-[#fff5f4] text-[#7c3f4f]"
                          : "border-stone-200 bg-white text-stone-700 hover:border-rose-200"
                      }`}
                    >
                      {tp.emoji} {tp.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3.5 border-t border-stone-100 pt-3">
                <p className="mb-2 text-[11px] font-bold text-[#705f58]">
                  🎁 Openable Gifts Under the Tree (tap box to unwrap):
                </p>
                <div className="flex flex-wrap gap-2">
                  {UNDER_TREE_OPENABLE_GIFTS.map((g) => {
                    const active = openableGifts.includes(g.id);
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => toggleOpenableGift(g.id)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                          active
                            ? "border-[#7c3f4f] bg-[#7c3f4f] text-white"
                            : "border-stone-200 bg-white text-stone-700 hover:border-rose-200"
                        }`}
                      >
                        {g.emoji} {g.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-3.5 border-t border-stone-100 pt-3">
                <p className="mb-2 text-[11px] font-bold text-[#705f58]">Under the tree:</p>
                <div className="flex flex-wrap gap-2">
                  {UNDER_TREE_EXTRAS.map((u) => {
                    const active = extras.includes(u.id);
                    return (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => toggleExtra(u.id)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                          active
                            ? "border-[#7c3f4f] bg-[#7c3f4f] text-white"
                            : "border-stone-200 bg-white text-stone-700 hover:border-rose-200"
                        }`}
                      >
                        {u.emoji} {u.name}
                      </button>
                    );
                  })}
                </div>

                {extras.includes("snowman") && (
                  <div className="mt-3 space-y-2.5 rounded-2xl border border-rose-100 bg-rose-50/50 p-3">
                    <div className="grid grid-cols-3 gap-2">
                      {SNOWMAN_OPTIONS.map((sm) => {
                        const active = snowmanId === sm.id;
                        return (
                          <button
                            key={sm.id}
                            type="button"
                            onClick={() => setSnowmanId(sm.id)}
                            className={`flex flex-col items-center rounded-xl border-2 p-2 text-center transition ${
                              active
                                ? "border-[#7c3f4f] bg-white shadow-sm"
                                : "border-transparent bg-white/60 hover:border-rose-200"
                            }`}
                          >
                            <img src={sm.src} alt={sm.name} className="h-12 w-12 object-contain" />
                            <span className="mt-1 text-[11px] font-bold text-[#3E2723]">{sm.name}</span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-[#7c3f4f] whitespace-nowrap">
                        ⛄ Snowman Size
                      </span>
                      <input
                        type="range"
                        min="0.5"
                        max="2.2"
                        step="0.05"
                        value={snowmanScale}
                        onChange={(e) => setSnowmanScale(parseFloat(e.target.value))}
                        className="flex-1 accent-[#7c3f4f] cursor-pointer"
                      />
                      <span className="w-10 text-right text-xs font-extrabold text-[#3E2723]">
                        {Math.round(snowmanScale * 100)}%
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* 6. Note & Music */}
            <section className="rounded-3xl border border-white bg-white/85 p-5 shadow-sm backdrop-blur-md">
              <div className="mb-3 flex items-center justify-between gap-2">
                <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#a65d5d]">
                  6. Holiday Note &amp; Music
                </h2>
                <button
                  type="button"
                  onClick={() => setShowAiWriter((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-3 py-1 text-[11px] font-bold text-white shadow-sm transition hover:opacity-95"
                >
                  ✨ AI Message Writer
                </button>
              </div>

              {showAiWriter && (
                <div className="mb-3 rounded-2xl border border-sky-100 bg-[#f5faff] p-3">
                  <p className="mb-1.5 text-xs font-semibold text-sky-800">
                    Who is this Christmas tree for? I’ll write a warm holiday note for you.
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={aiPrompt}
                      onChange={(e) => setAiPrompt(e.target.value)}
                      placeholder="e.g. Long-distance girlfriend missing home this Christmas"
                      className="flex-1 rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs outline-none focus:border-sky-400"
                    />
                    <button
                      type="button"
                      disabled={isGeneratingNote || !aiPrompt.trim()}
                      onClick={async () => {
                        setIsGeneratingNote(true);
                        setAiError("");
                        try {
                          const generated = await generateNoteWithGrok({
                            situation: `Christmas holiday note: ${aiPrompt.trim()}`,
                          });
                          if (generated) {
                            setNote(generated.slice(0, 280));
                            setShowAiWriter(false);
                            setAiPrompt("");
                          }
                        } catch (err) {
                          setAiError(err?.message || "Could not generate note.");
                        } finally {
                          setIsGeneratingNote(false);
                        }
                      }}
                      className="rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-sky-700 disabled:opacity-50"
                    >
                      {isGeneratingNote ? "Writing..." : "Write"}
                    </button>
                  </div>
                  {aiError && <p className="mt-1 text-[11px] text-rose-600">{aiError}</p>}
                </div>
              )}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={toName}
                  onChange={(e) => setToName(e.target.value)}
                  placeholder="To (e.g. Mom, Bestie, Alex)"
                  maxLength={40}
                  className="w-full rounded-xl border border-rose-200/70 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#a65d5d]"
                />
                <input
                  type="text"
                  value={fromName}
                  onChange={(e) => setFromName(e.target.value)}
                  placeholder="From (Your name)"
                  maxLength={40}
                  className="w-full rounded-xl border border-rose-200/70 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#a65d5d]"
                />
              </div>

              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                maxLength={280}
                placeholder="Write a warm Christmas message..."
                className="mt-3 w-full rounded-xl border border-rose-200/70 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#a65d5d]"
              />

              <div className="mt-2 flex flex-wrap gap-1.5">
                {CHRISTMAS_NOTE_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setNote(preset)}
                    className="rounded-full border border-rose-200/60 bg-rose-50/60 px-2.5 py-1 text-[11px] font-medium text-[#7b5455] hover:bg-rose-100"
                  >
                    Preset {idx + 1}
                  </button>
                ))}
              </div>

              <MusicSelector selectedTrackId={musicTrack} onChange={setMusicTrack} />
            </section>

            {/* Final Action Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setShowPairModal(true)}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#a65d5d] to-[#7c3f4f] px-6 py-4 text-sm font-extrabold uppercase tracking-wider text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <ShoppingCart className="h-4 w-4" />
                Generate Share Link
              </button>

              <button
                type="button"
                onClick={handlePreviewTree}
                className="flex items-center justify-center gap-2 rounded-full border-2 border-[#a65d5d] bg-white px-6 py-4 text-sm font-extrabold uppercase tracking-wider text-[#7c3f4f] transition hover:bg-rose-50"
              >
                <Share2 className="h-4 w-4" /> Preview Tree
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Pair with a Bouquet Suggestion Modal */}
      {showPairModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={() => setShowPairModal(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-rose-200 bg-[#fffaf8] p-6 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-3xl">
              💐
            </div>
            <h3
              className="text-2xl font-bold text-[#3E2723]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Pair it with a Flower Bouquet?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6b5e5f]">
              Make your Christmas surprise extra special! Add a custom flower bouquet and send both
              gifts together in <span className="font-bold text-[#7c3f4f]">one share link</span>.
            </p>

            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => handleAddToCart("/create?pair=tree")}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#a65d5d] to-[#7c3f4f] px-5 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-md transition hover:opacity-95"
              >
                💐 Yes, Pair with a Bouquet
              </button>
              <button
                type="button"
                onClick={() => handleAddToCart("/cart")}
                className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-rose-200 bg-white px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#7c3f4f] transition hover:bg-rose-50"
              >
                🎄 No thanks, Continue to Share Link
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
