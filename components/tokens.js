// Epoch塾 — brand tokens
// All color/font/size/layout constants live here. Never hardcode elsewhere.
// 出典: brand.md（白70% + 青30%、Klee One ベースの教科書体ブランド）

export const COLORS = {
  WHITE: "FFFFFF",
  INK: "0F2440",
  BLUE: "2563EB",
  BLUE_DEEP: "1E3A5F",
  BLUE_SOFT: "DBEAFE",
  PAPER: "F8FAFC",
  GRAY: "6B7280",
  GRAY_SOFT: "E5E7EB",
  COMPLETION: "16A34A",
  IN_PROGRESS: "2563EB",
  UNFINISHED: "DC2626",
};

// Klee Oneは英字・日本語ともに同フォントで出るため、
// 日英ペアリングは不要だが構造はbedrock互換のまま残す。
export const FONTS = {
  DISPLAY_EN: "Klee One",
  DISPLAY_JP: "Klee One",
  BODY_EN: "Klee One",
  BODY_JP: "Klee One",
  MONO_EN: "IBM Plex Mono",
  MONO_JP: "IBM Plex Sans JP",
};

// Klee Oneは教科書体スタイルなので、Bedrockのような Canva charSpacing 調整は不要。
// 自然な字間・行間で素直に描画する。
export const SPACING_TARGET = {
  JP: { canvaCs: 0, canvaLs: 1.0 },
  EN_DISPLAY: { canvaCs: 0, canvaLs: 1.0 },
  EN_BODY: { canvaCs: 0, canvaLs: 1.0 },
};

export const SIZE = {
  COVER_TITLE: 60,
  TITLE: 36,
  SECTION: 28,
  SUBTITLE: 20,
  BODY: 16,
  SMALL: 12,
  META: 10,
  BIGNUM: 140,
};

export const LAYOUT = {
  W: 13.333,
  H: 7.5,
  MARGIN: 0.6,
  GAP: 0.3,
};

export const PATHS = {
  LOGO: new URL("../assets/logo.png", import.meta.url).pathname,
};

// ロゴが未配置のため暫定。配置後に実画像のアスペクト比に更新すること。
export const LOGO_ASPECT = 5;

const JP_RE = /[　-〿぀-ゟ゠-ヿ＀-ﾟ一-龯]/;

export function pickFont(text, role = "body") {
  const hasJP = JP_RE.test(text || "");
  const map = {
    display: hasJP ? FONTS.DISPLAY_JP : FONTS.DISPLAY_EN,
    body: hasJP ? FONTS.BODY_JP : FONTS.BODY_EN,
    mono: hasJP ? FONTS.MONO_JP : FONTS.MONO_EN,
  };
  return map[role] || map.body;
}

export function pickTextStyle(text, role = "body", fontSize) {
  if (fontSize == null || !Number.isFinite(fontSize)) {
    throw new Error(
      `pickTextStyle: fontSize is required (text="${String(text).slice(0, 20)}", role=${role})`,
    );
  }
  const fontFace = pickFont(text, role);
  const hasJP = JP_RE.test(text || "");
  const target = hasJP
    ? SPACING_TARGET.JP
    : role === "display"
      ? SPACING_TARGET.EN_DISPLAY
      : SPACING_TARGET.EN_BODY;
  const charSpacing = (target.canvaCs * fontSize) / 1500;
  const lineSpacingMultiple = target.canvaLs;
  return { fontFace, charSpacing, lineSpacingMultiple };
}
