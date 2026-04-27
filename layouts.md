# Epoch塾 — Layouts（17型逆引き表）

スライドの「伝えたい内容の型」から「レイアウト」を逆引きするための辞書。
Claude Codeはまず入力テキストを見て、どの型に該当するかを選び、該当のコンポーネント関数を呼ぶ。

参考デザイン：`assets/references/blue-sky-eikaiwa-reference.pdf`（教室向けPPTのトーン）

**全スライド共通要素**（どの型でも必ず入る、`components/frame.js` で一括適用）:
- 背景 WHITE `#FFFFFF`
- 外周にグラデーション波形装飾（左下メイン、右上アクセント）
- 内側に余白を取って白いコンテンツ板
- 右上：ロゴ（円アイコン + テキスト）
- 左下：セクション番号 + タイトル（例：`01 特徴と選ばれる理由`）
- 右下：ページ番号（Plex Mono, INK, 9pt）
- 左下端コピーライト（Plex Mono, GRAY, 8pt）
- ※bedrock特有のクロスヘア装飾は採用しない

---

## 逆引きインデックス

| 伝えたい内容 | → | 型 | 実装ファイル |
|---|---|---|---|
| タイトル／顔／表紙 | → | [01 Cover](#01-cover) | `components/cover.js` |
| 章の切り替え | → | [02 Section Divider](#02-section-divider) | `components/sectionDivider.js` |
| 目次 | → | [02b Index Page](#02b-index-page) | `components/indexPage.js` |
| 箇条書きでの要点整理 | → | [03 Bullet Points](#03-bullet-points) | `components/bullets.js` |
| 2つの対比（課題⇔解決） | → | [04 Two Column](#04-two-column) | `components/twoColumn.js` |
| 3つのフェーズ・事例・ステップ | → | [05 Three Columns Card](#05-three-columns-card) | `components/threeCards.js` |
| 3つの特徴を円形でアピール | → | [05b Circles 3](#05b-circles-3) | `components/circles3.js` |
| 顧客の声・受講生の声 | → | [05c Testimonials](#05c-testimonials) | `components/testimonials.js` |
| 申込み・操作プロセス3ステップ | → | [05d Process Steps](#05d-process-steps) | `components/processSteps.js` |
| 市場規模（TAM/SAM/SOM）／3領域比較 | → | [06 Market Size](#06-market-size) | `components/marketSize.js` |
| 単一の大きな数字 | → | [07 Big Number](#07-big-number) | `components/bigNumber.js` |
| 満足度・割合のグラフ | → | [07b Donut Chart](#07b-donut-chart) | `components/donutChart.js` |
| ロードマップ・時系列 | → | [08 Timeline](#08-timeline) | `components/timeline.js` |
| ステータス管理（完了/進行/未完） | → | [09 Status Grid](#09-status-grid) | `components/statusGrid.js` |
| 料金プラン・比較表 | → | [09b Pricing Table](#09b-pricing-table) | `components/pricingTable.js` |
| チーム紹介 | → | [10 Team](#10-team) | `components/team.js` |
| 締め・CTA・お問い合わせ | → | [11 Closing](#11-closing) | `components/closing.js` |

---

## 01 Cover
**用途**：資料全体の表紙。1資料に1枚。

**構造**
- 中央：大タイトル（Klee One Bold, INK, 60〜80pt）
- 中央下：サブタイトル（Klee One Regular, GRAY, 20〜24pt）
- 右上：ロゴ＋ブランド名
- 装飾：左下にグラデ波形、右上にライト帯

**入力**
```yaml
type: cover
title: "Epoch塾"
subtitle: "最初のEpochを、ここで刻む。"
date: "2026.05"
```

---

## 02 Section Divider
**用途**：章の切り替え。中央に大きく章タイトルだけを置く。

**構造**
- 中央：章タイトル（Klee One Bold, INK, 60〜80pt）
- 装飾：左下波形、右上ロゴ
- ページ番号は右下、左下にセクションナビは出さない

**入力**
```yaml
type: sectionDivider
number: "01"
title: "特徴と選ばれる理由"
```

---

## 02b Index Page
**用途**：目次。2列構成で6項目程度まで。

**構造**
- 中央：2列のリスト。各行 `番号（Plex Mono, BLUE）+ タイトル（Klee One, INK）`
- 列の間に GRAY_SOFT の縦線

**入力**
```yaml
type: indexPage
items:
  - { number: "01", title: "特徴と選ばれる理由" }
  - { number: "02", title: "受講生の声" }
  - { number: "03", title: "受講満足度" }
  - { number: "04", title: "お申し込み方法" }
  - { number: "05", title: "お支払いについて" }
  - { number: "06", title: "お問い合わせ先" }
```

---

## 03 Bullet Points
**用途**：要点の箇条書き。3〜5項目まで。

**入力**
```yaml
type: bullets
title: "Epoch塾の強み"
items:
  - headline: "慶應SFC合格率100%"
    detail: "これまで4名の受験生をサポート、全員合格。"
```

---

## 04 Two Column
**用途**：2つの対比（課題と解決、Before/After）。

**入力**
```yaml
type: twoColumn
title: "一般入試と総合型選抜"
left:
  heading: "一般入試"
  body: "既存の枠で点を取る。"
right:
  heading: "総合型選抜"
  body: "自分自身を定義する。"
```

---

## 05 Three Columns Card
**用途**：3つのカード型コンテンツ。

---

## 05b Circles 3
**用途**：3つの特徴・キーワードを円形で並べてアピール。

**構造**
- 中央：3つの円（直径約2.5inch）が水平に並ぶ
- 各円：BLUE_SOFTグラデで塗り、中央に大きいKlee One Bold（24〜32pt）でキーワード
- 円の下：見出し（INK, 18pt）+ 詳細（GRAY, 12pt）

**入力**
```yaml
type: circles3
title: "Epoch塾の特徴"
items:
  - keyword: "1on1"
    heading: "完全個別指導"
    detail: "集団授業ではなく、一人ひとりに伴走。"
  - keyword: "100%"
    heading: "慶應SFC合格率"
    detail: "4名中4名が合格。"
  - keyword: "2名"
    heading: "専門講師"
    detail: "活動計画＋志望理由書添削の分業体制。"
```

---

## 05c Testimonials
**用途**：受講生・保護者の声を顔写真＋引用＋名前で並べる。

**構造**
- 3カラム
- 各カラム：上に顔写真（角丸）、中央に大見出し（短い感想ヘッドライン）、下に詳細コメント、最下に名前

**入力**
```yaml
type: testimonials
title: "受講生の声"
items:
  - photo: "assets/photos/voice-1.jpg"   # 任意。無ければイニシャル
    headline: "本気で向き合ってくれた"
    body: "5月に初めてお会いし、優しさもありながら厳しく本音で言ってくださいました。"
    name: "N.Y さん"
    result: "SFC 合格"
```

---

## 05d Process Steps
**用途**：3ステップの手順説明。アイコン＋見出し＋本文。

**構造**
- 3カラム、各カラムが大きなアイコン（または番号）+ 見出し + 本文
- カードに薄い影＋丸み

**入力**
```yaml
type: processSteps
title: "お申し込みの流れ"
items:
  - icon: "🌐"  # またはfront-end画像パス
    heading: "ウェブから問い合わせ"
    body: "申込フォームを入力して送信。"
  - icon: "📞"
    heading: "電話・メール"
    body: "電話やメールでも受付。"
  - icon: "🚪"
    heading: "ご来塾"
    body: "直接来訪での申込みも可能。"
```

---

## 06 Market Size
**用途**：3つの数値比較（TAM/SAM/SOM等）。

---

## 07 Big Number
**用途**：単一の巨大な数字。

---

## 07b Donut Chart
**用途**：割合・満足度などをドーナツチャートで提示。

**構造**
- 左：ドーナツチャート（直径約3.5inch）。各セグメントはBLUE系のシェード違い
- 右：見出し1行＋強調コピー（Klee One Bold, INK, 32pt）
- 上下に小さい注釈

**入力**
```yaml
type: donutChart
title: "受講生満足度"
segments:
  - label: "大満足"
    value: 60
  - label: "満足"
    value: 20
  - label: "ほぼ満足"
    value: 10
  - label: "普通"
    value: 7
  - label: "不満"
    value: 3
headline: "8割以上が「満足」と回答"
```

---

## 08 Timeline
**用途**：時系列・ロードマップ。

---

## 09 Status Grid
**用途**：ステータス管理。

---

## 09b Pricing Table
**用途**：料金プランの比較表。

**構造**
- ヘッダー行：プラン名（カラフル背景：BLUE_SOFT/BLUE/BLUE_DEEPの3トーン）
- 行：項目名 + 各プランの値
- 罫線あり、INK文字

**入力**
```yaml
type: pricingTable
title: "お支払いについて"
plans:
  - name: "年払い"
    color: "soft"
  - name: "半年払い"
    color: "blue"
  - name: "月払い"
    color: "deep"
rows:
  - { label: "お振込金額", values: ["84,000円", "45,000円", "8,000円"] }
  - { label: "月額",       values: ["7,000円", "7,500円", "8,000円"] }
  - { label: "年額",       values: ["84,000円", "90,000円", "96,000円"] }
```

---

## 10 Team
**用途**：講師・チーム紹介。

---

## 11 Closing
**用途**：締め・問い合わせ先。中央配置の大コピー＋連絡先。

**入力**
```yaml
type: closing
message: "最初のEpochを、ここで刻む。"
contact:
  org: "Epoch塾"
  phone: "01-2345-6789"
  email: "hello@epoch-juku.jp"
  url: "sfc-support.koyatani.com"
```
