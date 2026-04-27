// 09 Status Grid — two rendering modes, auto-selected:
//   - table: 7+ items OR any item has owner/due → compare attributes
//   - grid:  ≤6 items and no owner/due → showcase each item
// Override via `mode: "table" | "grid" | "auto"`.

import { COLORS, FONTS, SIZE, LAYOUT, pickTextStyle } from "./tokens.js";
import { applyFrame } from "./frame.js";

const STATUS_COLOR = {
  completion: COLORS.COMPLETION,
  in_progress: COLORS.IN_PROGRESS,
  unfinished: COLORS.UNFINISHED,
};

const STATUS_LABEL = {
  completion: "DONE",
  in_progress: "WIP",
  unfinished: "TODO",
};

export function renderStatusGrid(pres, data, pageNum, section = "") {
  const { title = "", items = [], mode = "auto" } = data;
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

  if (items.length === 0) return;

  const effectiveMode = mode === "auto" ? pickMode(items) : mode;
  if (effectiveMode === "table") {
    renderTable(slide, items);
  } else {
    renderGrid(slide, items);
  }
}

function pickMode(items) {
  if (items.length >= 7) return "table";
  const hasAttrs = items.some((it) => it.owner || it.due);
  return hasAttrs ? "table" : "grid";
}

function renderTable(slide, items) {
  const startY = 2.1;
  const w = LAYOUT.W - LAYOUT.MARGIN * 2;
  const x = LAYOUT.MARGIN;

  const colWidths = [w * 0.4, w * 0.2, w * 0.2, w * 0.2];
  const headers = ["ITEM", "OWNER", "DUE", "STATUS"];

  const headerY = startY;
  const headerH = 0.45;
  slide.addShape("line", {
    x,
    y: headerY + headerH,
    w,
    h: 0,
    line: { color: COLORS.BLUE, width: 1.25 },
  });

  let cx = x;
  for (let i = 0; i < headers.length; i++) {
    slide.addText(headers[i], {
      x: cx + 0.1,
      y: headerY,
      w: colWidths[i] - 0.2,
      h: headerH,
      fontFace: FONTS.MONO_EN,
      fontSize: SIZE.META,
      color: COLORS.BLUE,
      bold: true,
      valign: "middle",
      charSpacing: 3,
    });
    cx += colWidths[i];
  }

  const availH = LAYOUT.H - startY - headerH - 1.3;
  const maxRows = Math.min(items.length, 10);
  const rowH = Math.min(0.5, availH / maxRows);

  for (let r = 0; r < maxRows; r++) {
    const item = items[r];
    const rowY = headerY + headerH + 0.1 + r * rowH;
    cx = x;

    slide.addText(String(item.name || item.title || "").toUpperCase(), {
      x: cx + 0.1,
      y: rowY,
      w: colWidths[0] - 0.2,
      h: rowH,
      ...pickTextStyle(item.name || "", "body", SIZE.BODY - 2),
      fontSize: SIZE.BODY - 2,
      color: COLORS.INK,
      bold: true,
      valign: "middle",
    });
    cx += colWidths[0];

    slide.addText(String(item.owner || "—"), {
      x: cx + 0.1,
      y: rowY,
      w: colWidths[1] - 0.2,
      h: rowH,
      ...pickTextStyle(item.owner || "", "body", SIZE.BODY - 3),
      fontSize: SIZE.BODY - 3,
      color: COLORS.INK,
      valign: "middle",
    });
    cx += colWidths[1];

    slide.addText(String(item.due || "—"), {
      x: cx + 0.1,
      y: rowY,
      w: colWidths[2] - 0.2,
      h: rowH,
      fontFace: FONTS.MONO_EN,
      fontSize: SIZE.BODY - 3,
      color: COLORS.GRAY,
      valign: "middle",
    });
    cx += colWidths[2];

    const status = item.status || "in_progress";
    const statusColor = STATUS_COLOR[status] || COLORS.GRAY;
    const statusLabel = STATUS_LABEL[status] || status.toUpperCase();

    slide.addShape("ellipse", {
      x: cx + 0.15,
      y: rowY + rowH / 2 - 0.08,
      w: 0.16,
      h: 0.16,
      fill: { color: statusColor },
      line: { color: statusColor, width: 0 },
    });
    slide.addText(statusLabel, {
      x: cx + 0.4,
      y: rowY,
      w: colWidths[3] - 0.5,
      h: rowH,
      fontFace: FONTS.MONO_EN,
      fontSize: SIZE.META,
      color: statusColor,
      bold: true,
      valign: "middle",
      charSpacing: 2,
    });
  }
}

function renderGrid(slide, items) {
  const n = Math.min(items.length, 6);
  const cols = n <= 3 ? n : 3;
  const rows = Math.ceil(n / cols);

  const startY = 2.2;
  const availH = 4.3;
  const totalW = LAYOUT.W - LAYOUT.MARGIN * 2;
  const cardW = (totalW - LAYOUT.GAP * (cols - 1)) / cols;
  const cardH = (availH - LAYOUT.GAP * (rows - 1)) / rows;

  for (let i = 0; i < n; i++) {
    const item = items[i];
    const c = i % cols;
    const r = Math.floor(i / cols);
    const x = LAYOUT.MARGIN + c * (cardW + LAYOUT.GAP);
    const y = startY + r * (cardH + LAYOUT.GAP);
    renderGridCard(slide, item, x, y, cardW, cardH);
  }
}

function renderGridCard(slide, item, x, y, w, h) {
  const { name = "", title = "", detail = "", status = "in_progress" } = item;
  const displayName = name || title;
  const color = STATUS_COLOR[status] || COLORS.GRAY;
  const label = STATUS_LABEL[status] || status.toUpperCase();

  slide.addShape("rect", {
    x,
    y,
    w,
    h,
    fill: { color: COLORS.WHITE },
    line: { color: COLORS.GRAY, width: 0.75 },
  });

  slide.addShape("ellipse", {
    x: x + 0.25,
    y: y + 0.3,
    w: 0.22,
    h: 0.22,
    fill: { color },
    line: { color, width: 0 },
  });
  slide.addText(label, {
    x: x + 0.55,
    y: y + 0.22,
    w: w - 0.75,
    h: 0.35,
    fontFace: FONTS.MONO_EN,
    fontSize: SIZE.META,
    color,
    bold: true,
    charSpacing: 2,
  });

  if (displayName) {
    slide.addText(displayName.toUpperCase(), {
      x: x + 0.25,
      y: y + 0.75,
      w: w - 0.5,
      h: 0.7,
      ...pickTextStyle(displayName, "display", SIZE.SECTION - 6),
      fontSize: SIZE.SECTION - 6,
      color: COLORS.INK,
      bold: true,
    });
  }

  if (detail) {
    slide.addText(detail, {
      x: x + 0.25,
      y: y + 1.55,
      w: w - 0.5,
      h: h - 1.8,
      ...pickTextStyle(detail, "body", SIZE.BODY - 3),
      fontSize: SIZE.BODY - 3,
      color: COLORS.INK,
      valign: "top",
      paraSpaceAfter: 3,
    });
  }
}
