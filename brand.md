# Epoch塾 — Brand System

Epoch塾の社外向け資料（保護者向け説明会、塾生向けガイダンス、提携先・スポンサー向けピッチ、講師勉強会など）の
ブランドシステム定義。bedrock-slide のスケルトンを Epoch塾用に上書きしたもの。

理念：「最初のEpochを、ここで刻む。」
塾生に **"自分は何者で、何を世界に問うのか"** を言語化させる場であり、
資料も同じ姿勢で——**静謐・誠実・凛とした明るさ**——を貫く。

---

## 1. Colors

### Base palette（白70% / 青アクセント30%）

| Token | HEX | 用途 |
|---|---|---|
| **WHITE** | `#FFFFFF` | スライド背景。基本これ。 |
| **INK** | `#0F2440` | メインの本文・タイトル文字色（深い濃紺）。黒は使わない。 |
| **BLUE** | `#2563EB` | 強調・タイトル・キーワード。視界の30%まで。 |
| **BLUE_DEEP** | `#1E3A5F` | サブタイトル・セクション見出し・装飾線 |
| **BLUE_SOFT** | `#DBEAFE` | カード背景・ハイライト下地・分割帯 |
| **PAPER** | `#F8FAFC` | 補助背景（カード／囲い）。純白との微差で奥行き |
| **GRAY** | `#6B7280` | 補助テキスト・キャプション |
| **GRAY_SOFT** | `#E5E7EB` | 罫線・分割線 |

### Status colors（タイムライン・進捗表現にのみ使用）

| Token | HEX | 用途 |
|---|---|---|
| **COMPLETION** | `#16A34A` | 完了 |
| **IN_PROGRESS** | `#2563EB` | 進行中（BLUEと同色） |
| **UNFINISHED** | `#DC2626` | 未完了 |

### 運用ルール

- 背景は **WHITE一択**（全スライド共通）。ダーク背景禁止。
- 主要テキストは **INK** (`#0F2440`)。**黒 `#000000` は使わない**（INKに統一）。
- タイトル・キーワード強調は **BLUE**。**ただし全体の30%まで**（多用すると教科書感が崩れる）。
- セクション見出しは **BLUE_DEEP**。
- カードや囲いの背景は **PAPER** または **BLUE_SOFT**。
- 補助テキスト（キャプション・メタ）は **GRAY**。
- Status 3色は進捗表現の文脈でのみ使用（本文・装飾には使わない）。

---

## 2. Typography

### 書体（教科書体ベース）

| Role | 英語フォント | 日本語フォント | ウェイト | 用途 |
|---|---|---|---|---|
| **見出し（Display）** | `Klee One` | `Klee One` | SemiBold (600) | スライドタイトル・章番号タイトル |
| **本文（Body）** | `Klee One` | `Klee One` | Regular (400) | 段落・箇条書き・カード本文 |
| **数字・メタ（Mono）** | `IBM Plex Mono` | `IBM Plex Sans JP` | Regular | 数字・ページ番号・セクションラベル・日付 |
| **強調アクセント（Accent）** | `Klee One` | `Klee One` | SemiBold (600) | 大きな引用・スローガン・締めのメッセージ |

### なぜ Klee One か

- **教科書体スタイル**：手書き・楷書ベースの形で、教育・指導という塾の本質に合致。
- **温かみと知的さの両立**：明朝のような格式とゴシックのような可読性のバランス。
- **Google Fonts 無料**：配布先（保護者・スポンサー）でフォント欠損が起きない。
- **日英統一**：Klee Oneは英字も日本語も同フォントで出るため、ペアリング不要で見た目が揃う。

### 運用ルール

- **見出しは Klee One 600**（SemiBold）。さらに大きい場合のみ 700 を許可。
- **本文は Klee One 400**（Regular）。可読性を最優先。
- **大文字運用は不要**（日本語中心。英字混在時は Title Case で自然に）。
- 数字・ページ番号・セクションラベルは **IBM Plex Mono / IBM Plex Sans JP Regular**。
- それ以外のウェイト・フォントは原則使わない。

---

## 3. Layout Rules

### スライドサイズ

- `16:9` (13.333 × 7.5 inch)

### マージン・セーフエリア

- 上下左右 0.6 inch（約60pt）程度のマージン内にコンテンツを収める。

### 固定要素（全スライド共通）

参考デザイン：`assets/references/blue-sky-eikaiwa-reference.pdf`

- **外周にグラデーション波形装飾**：左下にメインの青〜ターコイズの重ねellipse、右上にライト帯
- **内側に白いコンテンツ板**（パネル）：細いINK罫線で囲った白い領域。ここにすべてのコンテンツを配置
- **右上**：ロゴ＋ブランド名（パネル右上、幅 約1.6inch）
- **左下**：セクション番号 + タイトル（例：`01 特徴と選ばれる理由`）。Klee One, INK, 11pt
- **右下（パネル外側）**：ページ番号（IBM Plex Mono, GRAY, 9pt）
- **左下（パネル外側）**：`© 2026 EPOCH JUKU`（IBM Plex Mono, GRAY, 7pt）
- **クロスヘア装飾は採用しない**（明るく軽やかな印象を維持するため、あえて廃止）

### ロゴ素材

- `~/.claude/skills/epoch-slide/assets/logo.png`（横長、透過、INK or BLUE色）
  - **未配置**：bedrock のロゴをそのまま使えないので、新規作成 or 仮置き必要
- フッター用途：幅1.2inch
- 表紙用途：幅3.5〜5inch

### グリッド

- 2カラム／2×2／2×3グリッドを基本
- 各要素間の余白 0.3 inch 以上
- カラム区切り：GRAY_SOFT の 1pt 縦線

---

## 4. Do / Don't

### ✅ Do

- 背景 WHITE + INK で本文、BLUE をアクセントに
- カードや強調エリアに PAPER / BLUE_SOFT を敷く
- Klee One で凛とした教科書感を保つ
- 数字・ページ番号は Plex Mono で揃える
- 大きく見せたい数字は INK もしくは BLUE で大きく置く

### ❌ Don't

- **黒背景・ダーク基調を使う**（bedrock とは正反対のトーン）
- **黒 `#000000` を本文色に使う**（INKに統一）
- **オレンジ・赤などのbedrock系色を使う**（Status以外で）
- **タイトル下のアクセント線**（AI生成の典型）
- **Klee One 以外のフォントで本文を書く**（メタはMono OK）
- **BLUE を文章全体に使う**（30%まで）
- **派手なグラデーション・影・装飾**（教科書らしさを保つ）

---

## 5. pptxgenjs 用トークン定義（実体は components/tokens.js）

```js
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

export const FONTS = {
  DISPLAY_EN: "Klee One",
  DISPLAY_JP: "Klee One",
  BODY_EN: "Klee One",
  BODY_JP: "Klee One",
  MONO_EN: "IBM Plex Mono",
  MONO_JP: "IBM Plex Sans JP",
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
```
