#!/usr/bin/env bash
# QA: PPTX → PDF → JPG + placeholder scan
# Usage: scripts/qa.sh <path/to/deck.pptx>
set -euo pipefail

PPTX="${1:-}"
if [[ -z "$PPTX" || ! -f "$PPTX" ]]; then
  echo "Usage: $0 <path/to/deck.pptx>" >&2
  exit 1
fi

DIR="$(cd "$(dirname "$PPTX")" && pwd)"
BASE="$(basename "$PPTX" .pptx)"
PDF="$DIR/$BASE.pdf"
LOG="$DIR/qa.log"

: >"$LOG"
log() { echo "$@" | tee -a "$LOG"; }

log "=== QA for $PPTX ==="
log "ts: $(date -u +%FT%TZ)"

SOFFICE="$(command -v soffice || true)"
if [[ -z "$SOFFICE" && -x /Applications/LibreOffice.app/Contents/MacOS/soffice ]]; then
  SOFFICE="/Applications/LibreOffice.app/Contents/MacOS/soffice"
fi

if [[ -z "$SOFFICE" ]]; then
  log "WARN: soffice not found. Skipping PDF/JPG render."
else
  log "--- soffice PDF render ---"
  "$SOFFICE" --headless --convert-to pdf --outdir "$DIR" "$PPTX" >>"$LOG" 2>&1 || log "WARN: pdf convert failed"
fi

if command -v pdftoppm >/dev/null 2>&1 && [[ -f "$PDF" ]]; then
  log "--- pdftoppm JPG render ---"
  pdftoppm -jpeg -r 100 "$PDF" "$DIR/slide" >>"$LOG" 2>&1 || log "WARN: pdftoppm failed"
  ls "$DIR"/slide-*.jpg 2>/dev/null | tee -a "$LOG" || log "no jpg produced"
else
  log "WARN: pdftoppm missing or pdf not produced; skipping JPG."
fi

log "--- placeholder scan (markitdown) ---"
if command -v markitdown >/dev/null 2>&1; then
  TXT="$(markitdown "$PPTX" 2>/dev/null || true)"
  echo "$TXT" >"$DIR/$BASE.md"
  HITS="$(printf '%s' "$TXT" | grep -iEn 'xxxx|lorem|ipsum|TBD|FIXME|TODO' || true)"
  if [[ -n "$HITS" ]]; then
    log "FAIL: placeholders detected:"
    echo "$HITS" | tee -a "$LOG"
  else
    log "OK: no placeholder tokens"
  fi
else
  log "WARN: markitdown not installed; skipping text scan"
fi

log "=== QA done. Log: $LOG ==="
