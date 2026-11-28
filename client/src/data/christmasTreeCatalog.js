import treeCozy from "../assets/christmas/tree_cozy.png";
import treePastel from "../assets/christmas/tree_pastel.png";
import treeGingerbread from "../assets/christmas/tree_gingerbread.png";
import treeStarry from "../assets/christmas/tree_starry.png";
import snowmanCozy from "../assets/christmas/snowman_cozy.png";
import snowmanCozyLeft from "../assets/christmas/snowman_cozy_left.png";
import snowmanCozyRight from "../assets/christmas/snowman_cozy_right.png";
import snowmanCozyBlink from "../assets/christmas/snowman_cozy_blink.png";
import snowmanCozyWave from "../assets/christmas/snowman_cozy_wave.png";
import snowmanPastel from "../assets/christmas/snowman_pastel.png";
import snowmanCocoa from "../assets/christmas/snowman_cocoa.png";

function resolveImg(mod) {
  return mod && typeof mod === "object" ? mod.src : mod;
}

export const TREE_OPTIONS = [
  {
    id: "cozy",
    name: "Cozy Smiling Tree",
    desc: "Warm fairy lights & rosy cheeks",
    src: resolveImg(treeCozy),
    badge: "Classic",
  },
  {
    id: "pastel",
    name: "Snowy Pastel Tree",
    desc: "Frosted pine in a wooden pot",
    src: resolveImg(treePastel),
    badge: "Pastel",
  },
  {
    id: "gingerbread",
    name: "Gingerbread Tree",
    desc: "Cookies, icing & candy canes",
    src: resolveImg(treeGingerbread),
    badge: "Sweet",
  },
  {
    id: "starry",
    name: "Starry Woodland Tree",
    desc: "Cream ribbon & felt charms",
    src: resolveImg(treeStarry),
    badge: "Cozy",
  },
];

export const SCENE_THEMES = [
  {
    id: "cozy-cream",
    name: "Cozy Cream",
    emoji: "🕯️",
    bg: "linear-gradient(160deg, #fff8f2 0%, #fdeee8 55%, #f9e6e9 100%)",
    border: "#f2cbd0",
    textColor: "#4a2c2f",
    accentColor: "#b84a5a",
    isDark: false,
  },
  {
    id: "snowy-night",
    name: "Starry Night",
    emoji: "🌙",
    bg: "linear-gradient(160deg, #1b2440 0%, #273459 55%, #34294a 100%)",
    border: "#4e5d8c",
    textColor: "#f8f5ff",
    accentColor: "#ffd670",
    isDark: true,
  },
  {
    id: "pastel-frost",
    name: "Pastel Frost",
    emoji: "❄️",
    bg: "linear-gradient(160deg, #eff7ff 0%, #e7f1ff 55%, #fceef6 100%)",
    border: "#c4dbf5",
    textColor: "#2d4363",
    accentColor: "#5c88c4",
    isDark: false,
  },
  {
    id: "pine-cabin",
    name: "Pine Cabin",
    emoji: "🌲",
    bg: "linear-gradient(160deg, #eef6f0 0%, #e1efe5 55%, #f7efe6 100%)",
    border: "#b8d4be",
    textColor: "#26402d",
    accentColor: "#487a56",
    isDark: false,
  },
];

export const SNOW_MODES = [
  { id: "none", name: "No Snow", emoji: "☀️" },
  { id: "gentle", name: "Gentle Snow", emoji: "❄️" },
  { id: "fluffy", name: "Fluffy Blizzard", emoji: "🌨️" },
  { id: "sparkle", name: "Magic Sparkles", emoji: "✨" },
];

export const LIGHT_MODES = [
  {
    id: "none",
    name: "Lights Off",
    colors: [],
  },
  {
    id: "warm-gold",
    name: "Warm Gold",
    colors: ["#ffe699", "#ffd166", "#fff1b8", "#ffb703"],
  },
  {
    id: "pastel-rainbow",
    name: "Pastel Glow",
    colors: ["#ffadad", "#ffd6a5", "#fdffb6", "#caffbf", "#a0c4ff", "#ffc6ff"],
  },
  {
    id: "ice-blue",
    name: "Ice Blue",
    colors: ["#e0f7ff", "#90e0ef", "#caf0f8", "#ffffff"],
  },
  {
    id: "classic-festive",
    name: "Red & Green",
    colors: ["#ff595e", "#ffd166", "#52b788", "#ff99c8"],
  },
];

export const TOPPER_OPTIONS = [
  { id: "none", name: "Tree's Own Topper", emoji: "🌲" },
  { id: "glow-star", name: "Extra Star Glow", emoji: "🌟" },
  { id: "bow", name: "Velvet Ribbon Bow", emoji: "🎀" },
  { id: "angel", name: "Little Angel", emoji: "👼" },
  { id: "crown", name: "Sparkle Crown", emoji: "👑" },
];

export const DECORATION_ITEMS = [
  { id: "bauble-red", name: "Ruby Bauble", emoji: "🔴", kind: "bauble", color: "#e85d75" },
  { id: "bauble-gold", name: "Gold Bauble", emoji: "🟡", kind: "bauble", color: "#f4c44e" },
  { id: "bauble-pink", name: "Blush Bauble", emoji: "🩷", kind: "bauble", color: "#ff9ebb" },
  { id: "bauble-mint", name: "Mint Bauble", emoji: "🟢", kind: "bauble", color: "#8ad4b5" },
  { id: "candy-cane", name: "Candy Cane", emoji: "🍬", kind: "emoji", symbol: "🍭" },
  { id: "gingerbread", name: "Cookie", emoji: "🍪", kind: "emoji", symbol: "🍪" },
  { id: "bell", name: "Jingle Bell", emoji: "🔔", kind: "emoji", symbol: "🔔" },
  { id: "bow", name: "Cute Bow", emoji: "🎀", kind: "emoji", symbol: "🎀" },
  { id: "star", name: "Mini Star", emoji: "⭐", kind: "emoji", symbol: "⭐" },
  { id: "snowflake", name: "Snowflake", emoji: "❄️", kind: "emoji", symbol: "❄️" },
  { id: "heart", name: "Warm Heart", emoji: "💖", kind: "emoji", symbol: "💖" },
  { id: "stocking", name: "Stocking", emoji: "🧦", kind: "emoji", symbol: "🧦" },
  { id: "bear", name: "Mini Teddy", emoji: "🧸", kind: "emoji", symbol: "🧸" },
  { id: "gift", name: "Tiny Gift", emoji: "🎁", kind: "emoji", symbol: "🎁" },
];

export const SNOWMAN_OPTIONS = [
  {
    id: "cozy",
    name: "Waving Beanie",
    src: resolveImg(snowmanCozy),
    frames: [
      resolveImg(snowmanCozy),
      resolveImg(snowmanCozyLeft),
      resolveImg(snowmanCozyRight),
      resolveImg(snowmanCozyBlink),
      resolveImg(snowmanCozyWave),
    ],
  },
  {
    id: "pastel",
    name: "Pastel Star",
    src: resolveImg(snowmanPastel),
  },
  {
    id: "cocoa",
    name: "Hot Cocoa",
    src: resolveImg(snowmanCocoa),
  },
];

export const UNDER_TREE_EXTRAS = [
  { id: "presents", name: "Extra Gifts", emoji: "🎁" },
  { id: "cocoa", name: "Hot Cocoa", emoji: "☕" },
  { id: "snowman", name: "Mini Snowman", emoji: "⛄" },
  { id: "bunny", name: "Snow Bunny", emoji: "🐰" },
];

export const CHRISTMAS_NOTE_PRESETS = [
  "Merry Christmas! Wishing you a cozy, joyful holiday filled with love 🎄💕",
  "Maligayang Pasko! Sending you the warmest holiday hug from afar ✨🎁",
  "You make every season brighter. Have a magical Christmas! 🌟❄️",
  "Hot cocoa, fairy lights, and thinking of you this Christmas ☕💖",
];

// Coordinates are percentages (x: 0..100, y: 0..100) relative to the tree stage
export const AUTO_DECORATE_PRESETS = [
  { itemId: "star", x: 50, y: 26, scale: 1 },
  { itemId: "bauble-red", x: 42, y: 40, scale: 1 },
  { itemId: "bauble-gold", x: 58, y: 42, scale: 1 },
  { itemId: "bow", x: 48, y: 50, scale: 1 },
  { itemId: "bauble-pink", x: 36, y: 57, scale: 1 },
  { itemId: "bell", x: 63, y: 56, scale: 1 },
  { itemId: "bauble-mint", x: 52, y: 65, scale: 1 },
  { itemId: "heart", x: 40, y: 70, scale: 1 },
  { itemId: "snowflake", x: 65, y: 71, scale: 1 },
];
