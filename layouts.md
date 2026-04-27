# Bedrock Space — Layouts（11型逆引き表）

スライドの「伝えたい内容の型」から「レイアウト」を逆引きするための辞書。
Claude Codeはまず入力テキストを見て、どの型に該当するかを選び、該当のコンポーネント関数を呼ぶ。

**全スライド共通要素**（どの型でも必ず入る、`components/frame.js` で一括適用）:
- 背景 BLACK `#000000`
- 四隅のクロスヘア `+`（GRAY, 1pt, 長さ20pt）
- 左上：セクション名ラベル `• SECTION NAME`（IBM Plex Mono, GRAY, 11pt）
- 下中央：ロゴ（`assets/logo.png`, 幅1.4inch）
- 左下：© 2026 THE BEDROCK SPACE GROUP CORPORATION（Plex Mono, GRAY, 9pt）
- 右下：ページ番号（Plex Mono, WHITE, 9pt）

---

## 逆引きインデックス

| 伝えたい内容 | → | 型 | 実装ファイル |
|---|---|---|---|
| タイトル／顔／表紙 | → | [01 Cover](#01-cover) | `components/cover.js` |
| 章の切り替え | → | [02 Section Divider](#02-section-divider) | `components/sectionDivider.js` |
| 箇条書きでの要点整理 | → | [03 Bullet Points](#03-bullet-points) | `components/bullets.js` |
| 2つの対比（課題⇔解決） | → | [04 Two Column](#04-two-column) | `components/twoColumn.js` |
| 3つのフェーズ・事例・ステップ | → | [05 Three Columns Card](#05-three-columns-card) | `components/threeCards.js` |
| 市場規模（TAM/SAM/SOM）／3領域比較 | → | [06 Market Size](#06-market-size) | `components/marketSize.js` |
| 単一の大きな数字 | → | [07 Big Number](#07-big-number) | `components/bigNumber.js` |
| ロードマップ・時系列 | → | [08 Timeline](#08-timeline) | `components/timeline.js` |
| ステータス管理（完了/進行/未完） | → | [09 Status Grid](#09-status-grid) | `components/statusGrid.js` |
| チーム紹介 | → | [10 Team](#10-team) | `components/team.js` |
| 締め・CTA・メッセージ | → | [11 Closing](#11-closing) | `components/closing.js` |

---

## 01 Cover
**用途**：資料全体の表紙。1資料に1枚。

**構造**（上→下）
- 中央やや上：大見出し（Garamond Bold, MAIN, 60〜80pt, 大文字）
- 中央：サブタイトル／コピー（DIN/Barlow Condensed, WHITE, 20〜24pt）
- 下中央：ロゴ大（幅 4.5〜6 inch）
- 左下：日付・会社名・版数（Plex Mono, GRAY, 10pt）
- ※このスライドのみ左上セクション名は `• TOP` と表示

**入力**
```yaml
type: cover
title: "DESIGN SYSTEM & VISUAL IDENTITY"
subtitle: "2026 COMPANY OVERVIEW"  # 任意
date: "2026.04"                    # 任意
```

**バリエーション**
- `cover.dense`：サブタイトル無し、タイトル巨大に
- `cover.image`：背景に画像＋BLACK 60%オーバーレイ

---

## 02 Section Divider
**用途**：章の切り替え。章ごとに1枚、全体の中で4〜7枚。

**構造**
- 中央左：章番号 `001` / `002` / `003`（Plex Mono, MAIN, 40pt）
- 中央：章タイトル（Garamond Bold, MAIN, 72pt, 大文字）
- 右側に余白を大きく取り、右下にDINのサブ説明1行（WHITE, 14pt）

**入力**
```yaml
type: section
number: "001"
title: "PROBLEM"
caption: "THE FUNDAMENTAL ISSUE WE SEEK TO SOLVE"
```

---

## 03 Bullet Points
**用途**：要点の箇条書き。1スライドに3〜5項目まで。

**構造**
- 上部：スライドタイトル（Garamond Bold, MAIN, 36pt, 大文字）
- 本文：各行頭に `•`（MAIN）+ DIN Bold/Noto Sans JP Black, WHITE, 18pt
- 行間：1.6 / 項目間：0.2inch
- サブ説明は直下にインデント、GRAY 14pt

**入力**
```yaml
type: bullets
title: "WHY NOW"
items:
  - headline: "SATELLITES NEED 24/7 POWER"
    detail: "従来のソーラーでは夜側で停止。"
  - headline: "GROUND ENERGY IS UNSTABLE"
    detail: "天候・地域差による供給不安。"
```

---

## 04 Two Column
**用途**：2つの要素を対比（課題↔解決、Before↔After、製品比較）

**構造**
- 上：タイトル（Garamond Bold, MAIN, 36pt）
- 画面を縦に2分割、中央にGRAYの縦線（1pt）
- 各カラム：
  - 小見出し（Garamond Bold, MAIN, 24pt）
  - 本文（DIN Bold/Noto Sans JP Black, WHITE, 16pt）
  - 任意：画像（右カラムに配置するケース多い）

**入力**
```yaml
type: twoColumn
title: "PROBLEM & SOLUTION"
left:
  heading: "PROBLEM"
  body: "エネルギーは場所と天候に縛られる。"
right:
  heading: "SOLUTION"
  body: "宇宙から地球へ、いつでもどこでも。"
  image: "path/to/image.png"  # 任意
```

---

## 05 Three Columns Card
**用途**：3つのフェーズ・事例・ステップを横並びで見せる。
（PDF p.3 の BEAM & CELL DEMO / GROUND TEST / ORBIT DEMO がこの型）

**構造**
- 上：スライドタイトル（任意）
- 3カラム等幅（縦1ptのGRAY区切り線）。各カラム：
  - 上：日付ラベル（Plex Mono, MAIN/GREEN/RED など、12pt, `• 2026.06~09`）
  - タイトル（Garamond Bold, MAIN, 28pt, 大文字）
  - 本文（DIN Bold/Noto Sans JP Black, WHITE, 12pt）
  - 画像（任意、上部に配置）

**入力**
```yaml
type: threeCards
title: "ROADMAP OVERVIEW"  # 任意
cards:
  - label: "2026.06~09"
    labelColor: "COMPLETION"   # MAIN / COMPLETION / IN_PROGRESS / UNFINISHED から選ぶ
    title: "BEAM & CELL DEMO"
    body: "BUILD A GROUND PROTOTYPE AND VALIDATE CORE TECHNOLOGIES."
    image: "...png"
  - label: "2026.10~12"
    labelColor: "IN_PROGRESS"
    title: "GROUND TEST"
    body: "..."
    image: "...png"
  - label: "2027~2029"
    labelColor: "UNFINISHED"
    title: "ORBIT DEMO"
    body: "..."
    image: "...png"
```

---

## 06 Market Size
**用途**：市場規模を3分割で提示（TAM / SAM / SOM）。課題→解決も併記可。
（PDF p.4 の LEO / MOON / EARTH がこの型）

**構造**
- 3分割レイアウト（左・中・右）
- 各ブロック：
  - 番号 `•001` / `•002` / `•003`（Plex Mono, GRAY, 12pt）
  - 左：年・TAM/SAM（Plex Mono, WHITE, 10pt, `2035: TAM / SOM`）
  - 中：カテゴリ名（Garamond Bold, MAIN, 40pt, 大文字）
  - 右：数値（Plex Mono, WHITE, 14pt, `$12B / SOM $120M`）
  - 下：課題（DIN Bold/Noto Sans JP Black, WHITE, 12pt）
  - 下：解決（DIN Bold/Noto Sans JP Black, **COMPLETION #00FD6E**, 12pt）
- 背景の一部にブラッシュストローク画像（MAIN低透明度、装飾）

**入力**
```yaml
type: marketSize
segments:
  - number: "001"
    year: "2035"
    metrics: "$12B / SOM $120M"
    category: "LEO"
    subcategory: "EX(DATA CENTER)"
    problem: "SATELLITES SHUT DOWN DURING ECLIPSE."
    solution: "CONTINUOUS POWER IN ORBIT. SATELLITES OPERATE 24/7."
  - number: "002"
    category: "MOON"
    # ...
  - number: "003"
    category: "EARTH"
    # ...
```

---

## 07 Big Number
**用途**：単一のKPIを大きく見せる。

**構造**
- 中央：巨大数字（Plex Mono, MAIN, 200〜260pt）
- 数字右上に単位（Plex Mono, WHITE, 40pt, `$` `%` `M` など）
- 数字下：1行説明（Garamond Bold, WHITE, 24pt, 大文字）
- 下部：補足（DIN Bold, GRAY, 14pt）

**入力**
```yaml
type: bigNumber
prefix: "$"       # 任意
value: "10"
suffix: "T"       # 任意（T = trillion）
caption: "GLOBAL ENERGY MARKET BY 2035"
footnote: "SOURCE: IEA WORLD ENERGY OUTLOOK 2024"
```

---

## 08 Timeline
**用途**：時系列・ロードマップ。
（PDF p.3 の下部、矢印で進行方向を示す型）

**構造**
- 上：タイトル（Garamond Bold, MAIN, 28pt）
- 中央：水平線＋矢印（MAIN, 線2pt）
- 各ノード（最大5つ）：
  - 上：日付・フェーズ名（Plex Mono, MAIN, 12pt）
  - 中：タイトル（Garamond Bold, MAIN, 20pt）
  - 下：説明（DIN Bold, WHITE, 11pt）

**入力**
```yaml
type: timeline
title: "ROADMAP"
nodes:
  - date: "2026.Q2"
    title: "PROTOTYPE"
    body: "社内テスト開始"
  - date: "2026.Q4"
    title: "GROUND TEST"
    body: "..."
```

---

## 09 Status Grid
**用途**：複数タスク／マイルストーンの進捗を色で表示。
（PDF p.6 の 3色ルールを活用）

**構造**
- 上：タイトル（Garamond Bold, MAIN, 28pt）
- 表形式 or グリッド：
  - 各行：ステータスドット（● COMPLETION/IN_PROGRESS/UNFINISHED）＋項目名＋締切
  - ドット色：`#00FD6E` / `#FDDC00` / `#FF3131`
  - 列：項目（WHITE）、担当（GRAY）、期限（Plex Mono, WHITE）

**入力**
```yaml
type: statusGrid
title: "CURRENT STATUS"
rows:
  - status: "COMPLETION"
    item: "GROUND PROTOTYPE V1"
    owner: "TECH"
    due: "2026.06"
  - status: "IN_PROGRESS"
    item: "INVESTOR DECK"
    owner: "COO"
    due: "2026.05"
```

---

## 10 Team
**用途**：チームメンバー紹介。

**構造**
- 上：タイトル（Garamond Bold, MAIN, 28pt, `TEAM`）
- グリッド（3列 × 2行 or 4列 × 1行）
- 各カード：
  - 顔写真（円形 or 正方形、枠線なし、幅1.2inch）
  - 名前（Garamond Bold, MAIN, 16pt, 大文字）
  - 肩書（Plex Mono, GRAY, 11pt）
  - 一行コメント（DIN Bold/Noto Sans JP Black, WHITE, 10pt、任意）

**入力**
```yaml
type: team
title: "TEAM"
members:
  - name: "SUGIHARA KAI"
    role: "CEO"
    photo: "path/to/photo.jpg"
    bio: "FOUNDER / SPACE SYSTEMS ENGINEER"
  - name: "TANI KOYA"
    role: "COO"
    photo: "path/to/photo.jpg"
    bio: "OPERATIONS / BUSINESS"
```

---

## 11 Closing
**用途**：資料の締め。メッセージ／CTA／連絡先。

**構造**
- 中央：大型メッセージ（Garamond Bold, MAIN, 60〜80pt, 大文字, 1〜2行）
- 下：ロゴ大（幅 3 inch）
- ロゴ下：CTA（DIN Bold, WHITE, 18pt, 例 `CONTACT@BEDROCKSPACE.CO`）

**入力**
```yaml
type: closing
message: "POWER FROM ORBIT"
cta: "CONTACT@BEDROCKSPACE.CO"   # 任意
```

---

## 選定ルール（Claude Code向け）

1. **最初に資料の最初と最後**：必ず `01 Cover` と `11 Closing`
2. **セクション数が3以上**：章ごとに `02 Section Divider` を入れる
3. **コンテンツの型判定**：
   - 箇条書きベース → `03 Bullets`
   - 2つの対比 → `04 Two Column`
   - 3つの事例／フェーズ → `05 Three Cards` または `08 Timeline`
   - 市場・TAM/SAM/SOM → `06 Market Size`
   - 単一の大数字強調 → `07 Big Number`
   - 進捗管理 → `09 Status Grid`
   - チーム紹介 → `10 Team`
4. **同じ型の連続は3枚まで**。それ以上は別型を挟む（視覚的飽きを防止）
5. **迷ったら**：`04 Two Column` と `05 Three Cards` に落とし込めないか検討→ダメなら `03 Bullets`
