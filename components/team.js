// 10 Team — row of member cards (max 4). Avatar above, name/role below.
// If `photo` path is provided, render as square image.
// Otherwise render a MAIN-colored circle with white initials.
// Initials rule: JP name → first character; Latin name → first char of the
// first two whitespace-separated words.

import { COLORS, FONTS, SIZE, LAYOUT, pickTextStyle, pickFont } from "./tokens.js";
import { applyFrame } from "./frame.js";

const MAX_MEMBERS = 4;
const AVATAR = 1.5;

export function renderTeam(pres, data, pageNum, section = "") {
  const { title = "", members = [] } = data;
  const slide = pres.addSlide();
  applyFrame(slide, pageNum, { section });

  slide.addText(title.toUpperCase(), {
    x: LAYOUT.MARGIN,
    y: 0.8,
    w: LAYOUT.W - LAYOUT.MARGIN * 2,
    h: 0.8,
    ...pickTextStyle(title, "display", SIZE.TITLE),
    fontSize: SIZE.TITLE,
    color: COLORS.BLUE,
    bold: true,
  });

  const list = members.slice(0, MAX_MEMBERS);
  const n = list.length;
  if (n === 0) return;

  const totalW = LAYOUT.W - LAYOUT.MARGIN * 2;
  const cardW = (totalW - LAYOUT.GAP * (n - 1)) / n;
  const cardY = 2.3;
  const cardH = 4.2;

  for (let i = 0; i < n; i++) {
    const m = list[i];
    const x = LAYOUT.MARGIN + i * (cardW + LAYOUT.GAP);
    renderMember(slide, m, x, cardY, cardW, cardH);
  }
}

function renderMember(slide, m, x, y, w, h) {
  const { name = "", role = "", bio = "", photo = "" } = m;

  const avatarX = x + (w - AVATAR) / 2;
  const avatarY = y;

  if (photo) {
    slide.addImage({
      path: photo,
      x: avatarX,
      y: avatarY,
      w: AVATAR,
      h: AVATAR,
    });
  } else {
    slide.addShape("ellipse", {
      x: avatarX,
      y: avatarY,
      w: AVATAR,
      h: AVATAR,
      fill: { color: COLORS.BLUE },
      line: { color: COLORS.BLUE, width: 0 },
    });
    slide.addText(computeInitials(name), {
      x: avatarX,
      y: avatarY,
      w: AVATAR,
      h: AVATAR,
      fontFace: pickFont(name, "display"),
      fontSize: 48,
      color: COLORS.INK,
      bold: true,
      align: "center",
      valign: "middle",
      charSpacing: 1,
    });
  }

  let cy = y + AVATAR + 0.3;

  if (name) {
    slide.addText(name.toUpperCase(), {
      x: x + 0.1,
      y: cy,
      w: w - 0.2,
      h: 0.5,
      ...pickTextStyle(name, "display", SIZE.SECTION - 6),
      fontSize: SIZE.SECTION - 6,
      color: COLORS.INK,
      bold: true,
      align: "center",
    });
    cy += 0.55;
  }

  if (role) {
    slide.addText(role.toUpperCase(), {
      x: x + 0.1,
      y: cy,
      w: w - 0.2,
      h: 0.35,
      fontFace: FONTS.MONO_EN,
      fontSize: SIZE.META,
      color: COLORS.BLUE,
      bold: true,
      align: "center",
      charSpacing: 3,
    });
    cy += 0.4;
  }

  if (bio) {
    slide.addText(bio, {
      x: x + 0.15,
      y: cy,
      w: w - 0.3,
      h: h - (cy - y) - 0.1,
      ...pickTextStyle(bio, "body", SIZE.BODY - 4),
      fontSize: SIZE.BODY - 4,
      color: COLORS.INK,
      align: "center",
      valign: "top",
      paraSpaceAfter: 2,
    });
  }
}

function computeInitials(name) {
  if (!name) return "?";
  const hasJP = /[\u3000-\u303f\u3040-\u309f\u30a0-\u30ff\uff00-\uff9f\u4e00-\u9faf]/.test(
    name,
  );
  if (hasJP) return name.trim().charAt(0);
  const parts = name.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join("");
}
