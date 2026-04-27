---
name: epoch-slide
description: "Epoch塾の保護者向け説明会・塾生ガイダンス・提案資料・講師勉強会向けスライドをブランド準拠のPPTXで生成。brand.md / layouts.md を参照し、pptxgenjs でレンダリング→QA まで実行する"
---

# epoch-slide

Epoch塾（総合型選抜・AO入試 専門個別指導塾）の社外向け資料
（保護者向け説明会、塾生向けガイダンス、提携先・スポンサー向けピッチ、講師勉強会）を、
ブランド準拠のPPTXで自動生成するskill。

理念：「最初のEpochを、ここで刻む。」
資料も同じ姿勢——**静謐・誠実・凛とした明るさ**——を貫く。

## いつ使うか

- 「Epoch塾のスライド作って」「保護者説明会の資料作って」「塾生ガイダンスのスライド作って」
- `/epoch-slide <input>` で呼び出し
- 既存の資料をEpoch塾ブランドに揃え直したいとき

## 入力

1. **構成Markdown**（推奨）：どのスライドに何を書くかを `#` 見出しと本文で書いたファイル
2. **自然言語の指示**：「保護者向けに塾の特徴を10枚で」＋要素の列挙
3. **YAML構成ファイル**：`examples/*.yaml` のような型指定込みの詳細指定

入力が粗いほどこのSkillの判断領域が広がる。型判断に迷う場合はユーザーに確認を入れる。

## 処理フロー（必ずこの順）

### 1. 参照ドキュメントを読む（毎回必須）
- `brand.md`：色・フォント・余白・禁止事項
- `layouts.md`：11型の逆引き表と構造定義
- 入力を読み、各スライドをどの型に割り当てるか決める

### 2. スライド構成を作る
各スライドを以下の形で表にまとめてユーザーに提示し、**合意を取ってから生成**：

| # | type | 主内容 | 補足 |
|---|---|---|---|
| 1 | 01 Cover | メインタイトル | |
| 2 | 02 Section Divider | 001 PROBLEM | |
| 3 | 04 Two Column | 課題と解決 | |
| … | | | |

### 3. pptxgenjs で生成
- `components/frame.js` で共通枠（背景WHITE・上部BLUE_SOFT帯・ロゴ・ページ番号）を全スライドに適用
- `components/<type>.js` で各スライドを生成
- 色・フォント・サイズは `components/tokens.js` の定数から参照、ハードコード禁止
- 出力先：デフォルト `~/.claude/skills/epoch-slide/outputs/YYYY-MM-DD_<slug>.pptx`
  - ユーザーから明示パス指定があればそちら

### 4. QA（必ず実行）
- `scripts/qa.sh output.pptx` を実行
  - markitdown でテキスト抽出 → プレースホルダ（xxxx, lorem, ipsum）残存チェック
  - soffice で PDF 化 → pdftoppm で JPG 変換
- 生成されたJPGを subagent に渡して以下を確認：
  - 要素の重なり／テキストのはみ出し／余白不均等／低コントラスト／アライメント不一致
  - ブランド違反（黒背景、ウェイト違反、Klee One以外のフォント混入）
- 問題があれば修正→再生成→再QA（少なくとも1ループ回すまで完成と呼ばない）

### 5. 出力をユーザーに提示
- `.pptx` のパス＋ `.pdf` プレビュー＋ `.jpg` サムネイル一式を報告
- 修正要望があれば該当スライドだけ差し替え

## 出力契約

```
outputs/
  YYYY-MM-DD_<slug>/
    deck.pptx        ← 最終成果物
    deck.pdf         ← プレビュー
    slide-01.jpg     ← QA用
    slide-02.jpg
    ...
    qa.log           ← QA結果
```

## 絶対ルール（brand.md から継承）

- 背景は常に WHITE `#FFFFFF`。ダーク背景禁止
- 本文の文字色は INK `#0F2440`。**黒 `#000000` は使わない**
- BLUE `#2563EB` は全体の30%まで、本文色には使わない
- 見出し・本文：Klee One（Regular 400 / SemiBold 600）
- 数字メタ：IBM Plex Mono / IBM Plex Sans JP Regular
- bedrock系のオレンジ・赤は使わない（Status以外で）
- タイトル下のアクセント線を引かない（AI生成の典型）
- クロスヘア装飾は採用しない（Epoch塾は明るく軽やかに）
- ロゴは `assets/logo.png` のみ使用（未配置時はフッタからロゴ部分のみ自動省略）

## よくある失敗と対処

| 症状 | 原因 | 対処 |
|---|---|---|
| フォントが別物になる | 配布先にKlee Oneがない | pptxgenjsで指定、Google Fontsから取得を案内 |
| 色が「それっぽい青」になる | ハードコード | tokens.jsのCOLORS以外の色をコード内で禁止 |
| 黒背景になる | bedrockのコピペ残骸 | frame.jsで強制 WHITE 背景に |
| レイアウトが毎回違う | コンポーネント関数を経由せず直書き | 絶対にpres.addText()を直接書かない、components/経由 |
| ページが寂しい | テキストのみスライドの連発 | 3枚に1枚は画像/数字/アイコンを含める（layouts.md参照） |

## 状態（2026-04-27時点）

- [x] brand.md（Epoch塾ブランド定義）
- [x] layouts.md（11型逆引き、bedrock互換）
- [x] components/tokens.js（白＋青、Klee One）
- [x] components/frame.js（白背景・BLUE_SOFT帯・クロスヘア廃止）
- [x] components/cover.js / sectionDivider.js / 他11型（色トークン置換済み）
- [x] scripts/qa.sh
- [x] examples/parents-info-session.yaml（保護者向けサンプル）
- [ ] assets/logo.png（**未配置**：Epoch塾ロゴが用意できたら配置）

ロゴが未配置の間は、frame.js が自動で「ロゴ部分のみ省略」して描画する。
ロゴ配置後は `LOGO_ASPECT` を実画像のアスペクト比に更新すること。
