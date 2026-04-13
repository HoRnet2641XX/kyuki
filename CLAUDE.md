# CLAUDE.md — Pomodoro App

## Project Overview

VTuber キャラクター付きポモドーロタイマー。作業時間が終了するとキャラクターが
カットイン（フルスクリーンオーバーレイ）で登場し、休憩を半強制する。

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS v4
- **Future**: Tauri v2 でデスクトップアプリ化予定

## Design System

### Base UI (Widget / Settings)
- ライト × ウッドトーン（ナチュラル）
- ベース: `#FDFBF7` (washi), アクセント: `#B07A4B` (wood)
- テキスト: `#3A3028` (sumi), サブ: `#5C4A32`
- 背景: `#F0ECE4`

### Cut-In (Character Overlays)
- キャラタイプごとに世界観が完全に変わる
- 各キャラに固有の: 背景色, アクセントカラー, フォント, 紋章SVG (令呪モチーフ)

### Typography
- Display: DM Sans (ウィジェットUI)
- Body: Noto Sans JP (日本語テキスト)
- Serif: Zen Old Mincho (和モダン) / Cormorant Garamond (ゴシック/エレガント)

## Anti-AI Aesthetic

- ❌ Inter, Roboto, Arial 等の汎用フォント禁止
- ❌ 紫グラデーション + 白背景
- ❌ 均一レイアウト繰り返し
- ✅ キャラごとに異なるタイポグラフィ・カラー・紋章
- ✅ ウッド系ナチュラルのベースUI
- ✅ 紋章は令呪モチーフの本格的SVG

## Commands

```bash
npm run dev     # 開発サーバー
npm run build   # プロダクションビルド
npm run lint    # ESLint
```
