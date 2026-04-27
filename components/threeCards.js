// 05 Three Columns Card — three equal cards. Each card supports optional
// status color label (completion / in_progress / unfinished).

import { COLORS, FONTS, SIZE, LAYOUT, pickTextStyle } from "./tokens.js";
import { applyFrame } from "./frame.js";

const LABEL_COLOR = {
  completion: COLORS.COMPLETION,
  in_progress: COLORS.IN_PROGRESS,
  unfinished: COLORS.UNFINISHED,
  main: COLORS.BLUE,
  gray: COLORS.GRAY,
};

export function renderThreeCards(pres, data, pageNum, section = "") {
  const { title = "", cards = [] } = data;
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

  const n = Math.min(cards.length, 3);
  if (n === 0) return;

  const totalW = LAYOUT.W - LAYOUT.MARGIN * 2;
  const cardW = (totalW - LAYOUT.GAP * (n - 1)) / n;
  const cardY = 2.2;
  const cardH = 4.0;

  for (let i = 0; i < n; i++) {
    const card = cards[i];
    const x = LAYOUT.MARGIN + i * (cardW + LAYOUT.GAP);
    renderCard(slide, card, x, cardY, cardW, cardH);
  }
}

function renderCard(slide, card, x, y, w, h) {
  const { label = "", labelColor = "main", heading = "", body = "" } = card;

  slide.addShape("rect", {
    x,
    y,
    w,
    h,
    fill: { color: COLORS.WHITE },
    line: { color: COLORS.GRAY, width: 0.75 },
  });

  let cursorY = y + 0.25;

  if (label) {
    const color = LABEL_COLOR[labelColor] || COLORS.BLUE;
    slide.addText(label.toUpperCase(), {
      x: x + 0.25,
      y: cursorY,
      w: w - 0.5,
      h: 0.3,
      fontFace: FONTS.MONO_EN,
      fontSize: SIZE.META,
      color,
      charSpacing: 3,
    });
    cursorY += 0.45;
  }

  if (heading) {
    slide.addText(heading.toUpperCase(), {
      x: x + 0.25,
      y: cursorY,
      w: w - 0.5,
      h: 0.9,
      ...pickTextStyle(heading, "display", SIZE.SECTION),
      fontSize: SIZE.SECTION,
      color: COLORS.INK,
      bold: true,
    });
    cursorY += 1.1;
  }

  if (body) {
    slide.addText(body, {
      x: x + 0.25,
      y: cursorY,
      w: w - 0.5,
      h: h - (cursorY - y) - 0.25,
      ...pickTextStyle(body, "body", SIZE.BODY - 2),
      fontSize: SIZE.BODY - 2,
      color: COLORS.INK,
      valign: "top",
      paraSpaceAfter: 4,
    });
  }
}
