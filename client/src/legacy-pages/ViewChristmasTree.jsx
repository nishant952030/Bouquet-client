import { useEffect, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { doc, getDoc, getDocFromServer } from "firebase/firestore";
import { Lightbulb, Pencil, Snowflake, Sparkles, Volume2, VolumeX } from "lucide-react";
import CreatorNavbar from "../components/CreatorNavbar";
import ChristmasTreeStage from "../components/ChristmasTreeStage";
import MusicPlayer from "../components/MusicPlayer";
import { LIGHT_MODES } from "../data/christmasTreeCatalog";
import { db, isFirebaseConfigured } from "../lib/firebase";
import { playTrack, stopTrack, setMuteState, getMuteState } from "../lib/audioTracks";
import { applySeo } from "../lib/seo";

function decodePayload(raw) {
  if (!raw) return null;
  try {
    return JSON.parse(decodeURIComponent(escape(atob(raw))));
  } catch {
    return null;
  }
}

const NOTE_MODAL_CSS = `
  @keyframes vctFadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes vctUnfold {
    from { opacity: 0; transform: translateY(40px) scale(0.9) rotate(-1.5deg); }
    to   { opacity: 1; transform: translateY(0) scale(1) rotate(0deg); }
  }
  @keyframes vctTagFloat {
    0%, 100% { transform: translateX(-50%) translateY(0px); }
    50%      { transform: translateX(-50%) translateY(-4px); }
  }
  .vct-interactive-tag {
    position: absolute;
    bottom: 14px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 40;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 9px 18px;
    border-radius: 9999px;
    background: rgba(255, 253, 250, 0.96);
    border: 1.5px solid rgba(228, 141, 156, 0.55);
    box-shadow: 0 10px 26px rgba(124, 63, 79, 0.22);
    cursor: pointer;
    animation: vctTagFloat 3s ease-in-out infinite;
    transition: transform 0.18s ease, box-shadow 0.18s ease;
    white-space: nowrap;
  }
  .vct-interactive-tag:hover {
    box-shadow: 0 14px 32px rgba(124, 63, 79, 0.32);
  }
  .vct-card-backdrop {
    position: fixed;
    inset: 0;
    z-index: 250;
    background: rgba(38, 24, 27, 0.48);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.25rem;
    animation: vctFadeIn 0.25s ease both;
  }
  .vct-unfolded-card {
    width: 100%;
    max-width: 400px;
    background: linear-gradient(180deg, #ffffff 0%, #fffdfa 55%, #fff7f4 100%);
    border: 1.5px solid rgba(228, 141, 156, 0.45);
    border-radius: 1.75rem;
    padding: 1.6rem 1.4rem 1.4rem;
    box-shadow: 0 24px 60px rgba(124, 63, 79, 0.28), 0 4px 16px rgba(0,0,0,0.06);
    position: relative;
    animation: vctUnfold 0.35s cubic-bezier(0.34, 1.25, 0.64, 1) both;
    transform-origin: bottom center;
  }
`;

export default function ViewChristmasTree() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [treeData, setTreeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [shakeBurst, setShakeBurst] = useState(0);
  const [lightsOverride, setLightsOverride] = useState(null);
  const [isMuted, setIsMuted] = useState(() => getMuteState());
  const [isNoteOpen, setIsNoteOpen] = useState(false);

  useEffect(() => {
    applySeo({
      title: "A Cute Christmas Tree For You 🎄 | Petals & Words",
      description: "Someone decorated a custom Christmas tree just for you!",
      path: id ? `/tree/${id}` : "/tree",
    });
  }, [id]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setIsNoteOpen(false);
    };
    if (isNoteOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isNoteOpen]);

  useEffect(() => {
    let active = true;

    async function load() {
      const encoded = searchParams.get("data");
      const fromQuery = decodePayload(encoded);

      let fromLocal = null;
      if (id && typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem(`tree_share_${id}`);
          if (raw) fromLocal = JSON.parse(raw);
        } catch {}
      }

      let fromDb = null;
      if (id && isFirebaseConfigured && db) {
        try {
          let snap;
          try {
            snap = await getDocFromServer(doc(db, "christmasTrees", id));
          } catch {
            snap = await getDoc(doc(db, "christmasTrees", id));
          }
          if (snap.exists()) fromDb = snap.data();
        } catch (err) {
          console.warn("Firestore tree fetch notice:", err.message);
        }
      }

      if (!active) return;
      setTreeData(
        fromDb ||
          fromLocal ||
          fromQuery || {
            treeId: "cozy",
            themeId: "cozy-cream",
            snowMode: "gentle",
            lightMode: "warm-gold",
            topperId: "none",
            decorations: [],
            extras: ["presents", "snowman"],
            note: "Merry Christmas! Wishing you warmth, joy, and cozy moments 🎄💕",
            musicTrack: "feliz-navidad-piano",
          }
      );
      setLoading(false);
    }

    load();
    return () => {
      active = false;
      stopTrack();
    };
  }, [id, searchParams]);

  useEffect(() => {
    if (treeData?.musicTrack && treeData.musicTrack !== "none") {
      playTrack(treeData.musicTrack);
    }
  }, [treeData?.musicTrack]);

  const handleToggleLights = () => {
    const current = lightsOverride ?? treeData?.lightMode ?? "warm-gold";
    const idx = LIGHT_MODES.findIndex((m) => m.id === current);
    const next = LIGHT_MODES[(idx + 1) % LIGHT_MODES.length];
    setLightsOverride(next.id);
  };

  const handleToggleMute = () => {
    const next = !isMuted;
    setMuteState(next);
    setIsMuted(next);
    if (!next && treeData?.musicTrack && treeData.musicTrack !== "none") {
      playTrack(treeData.musicTrack);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fdf6f0] text-sm font-bold text-[#7c3f4f]">
        Unwrapping your Christmas tree... 🎄
      </div>
    );
  }

  const activeLightMode = lightsOverride ?? treeData.lightMode ?? "warm-gold";
  const senderName = treeData.fromName?.trim() || "Someone Special";
  const isPreview = Boolean(treeData.isPreview || searchParams.get("preview") === "1");

  return (
    <div
      className="min-h-screen pb-20 text-[#3E2723]"
      style={{
        background: "linear-gradient(160deg, #fdf6f0 0%, #f8edf0 55%, #fdf0f5 100%)",
        fontFamily: "'Manrope', sans-serif",
      }}
    >
      <style>{NOTE_MODAL_CSS}</style>
      <MusicPlayer trackId={treeData.musicTrack} />
      <CreatorNavbar />

      <div className="mx-auto max-w-xl px-4">
        <div className="mb-4 text-center">
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-rose-700">
            <Sparkles className="h-3.5 w-3.5" /> Special Holiday Gift
          </span>
          <h1
            className="mt-2 text-3xl font-bold text-[#3E2723]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {treeData.toName ? `A Christmas Tree for ${treeData.toName}` : "A Cute Christmas Tree for You"}
          </h1>
        </div>

        {/* Stage Wrapper with Bouquet-style Floating Note Tag */}
        <div
          className="relative transition-all duration-300"
          style={{
            transform: isNoteOpen ? "scale(0.95)" : "scale(1)",
            filter: isNoteOpen ? "blur(3px) brightness(0.9)" : "none",
            opacity: isNoteOpen ? 0.6 : 1,
          }}
        >
          <ChristmasTreeStage
            treeId={treeData.treeId}
            themeId={treeData.themeId}
            snowMode={treeData.snowMode}
            lightMode={activeLightMode}
            topperId={treeData.topperId}
            decorations={treeData.decorations || []}
            extras={treeData.extras || []}
            openableGifts={
              Array.isArray(treeData.openableGifts)
                ? treeData.openableGifts
                : ["teddy", "cocoa", "snowglobe"]
            }
            snowmanId={treeData.snowmanId || "cozy"}
            snowmanScale={typeof treeData.snowmanScale === "number" ? treeData.snowmanScale : 1}
            snowmanPos={treeData.snowmanPos || { x: 82, y: 80 }}
            shakeBurst={shakeBurst}
            toName={treeData.toName}
            fromName={treeData.fromName}
          />

          {treeData.note?.trim() && (
            <button
              type="button"
              className="vct-interactive-tag"
              onClick={() => setIsNoteOpen(true)}
              title="Tap to read personal note"
            >
              <span className="text-base leading-none">💌</span>
              <span className="text-xs font-extrabold tracking-wide text-[#7c3f4f]">
                Read your note
              </span>
              <span className="text-sm leading-none">✨</span>
            </button>
          )}
        </div>

        {/* Sender attribution below stage (matches ViewBouquet) */}
        <p className="mt-4 text-center text-sm text-[#6b5e5f]">
          Crafted with <span className="mx-0.5 text-[#e25555]">♥</span> by{" "}
          <span className="font-bold text-[#7c3f4f]">{senderName}</span>
        </p>

        {/* Interactive Viewer Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setShakeBurst((v) => v + 1)}
            className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-white px-4 py-2 text-xs font-bold text-[#7c3f4f] shadow-sm transition hover:bg-rose-50"
          >
            <Snowflake className="h-3.5 w-3.5" /> Shake for Snow
          </button>

          <button
            type="button"
            onClick={handleToggleLights}
            className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-white px-4 py-2 text-xs font-bold text-[#7c3f4f] shadow-sm transition hover:bg-rose-50"
          >
            <Lightbulb className="h-3.5 w-3.5" /> Switch Lights
          </button>

          {treeData.musicTrack && treeData.musicTrack !== "none" && (
            <button
              type="button"
              onClick={handleToggleMute}
              className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-white px-4 py-2 text-xs font-bold text-[#7c3f4f] shadow-sm transition hover:bg-rose-50"
            >
              {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              {isMuted ? "Unmute Music" : "Music On"}
            </button>
          )}
        </div>

        {/* Bouquet-style Unfolded Note Modal */}
        {isNoteOpen && treeData.note?.trim() && (
          <div className="vct-card-backdrop" onClick={() => setIsNoteOpen(false)}>
            <div className="vct-unfolded-card" onClick={(e) => e.stopPropagation()}>
              <div className="mb-4 flex items-center justify-between border-b border-dashed border-rose-300/50 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#ffd9d8] to-[#ffcad4] text-base shadow-sm">
                    💌
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#7c3f4f]">
                    {treeData.toName ? `A Note for ${treeData.toName}` : "A Note for You"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsNoteOpen(false)}
                  aria-label="Close note"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-200/30 text-sm text-[#7c3f4f] transition hover:bg-rose-200/60"
                >
                  ✕
                </button>
              </div>

              <div className="max-h-[50vh] overflow-y-auto px-2 py-1">
                <p
                  className="m-0 whitespace-pre-wrap break-words text-center text-xl italic leading-[1.75] text-[#382425]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  "{treeData.note}"
                </p>
              </div>

              <div className="mt-4 border-t border-rose-200/50 pt-3 text-center">
                <p className="m-0 text-sm text-[#6b5e5f]">
                  Crafted with <span className="mx-0.5 text-[#e25555]">♥</span> by{" "}
                  <span className="font-bold text-[#7c3f4f]">{senderName}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsNoteOpen(false)}
                className="mt-3.5 w-full rounded-full bg-gradient-to-r from-[#a65d5d] to-[#7c3f4f] py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-md transition hover:opacity-95"
              >
                🎄 Back to Tree
              </button>
            </div>
          </div>
        )}

        <div className="mt-6 text-center">
          {isPreview ? (
            <button
              type="button"
              onClick={() => navigate("/create-tree")}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#a65d5d] to-[#7c3f4f] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-md transition hover:-translate-y-0.5"
            >
              <Pencil className="h-3.5 w-3.5" />
              Preview Mode — Back to Tweak Tree
            </button>
          ) : (
            <Link
              to="/create-tree"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#a65d5d] to-[#7c3f4f] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-md transition hover:-translate-y-0.5"
            >
              🎄 Decorate Your Own Tree
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
