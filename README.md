# Pomodoro App

VTuber キャラクターがカットインで休憩を強制するポモドーロタイマー。
**Next.js + Tauri v2** のデスクトップアプリとして配布可能です。

---

## Features

- **2つのモード**: 25分/5分 (ポモドーロ) / 90分/20分 (ディープワーク)
- **10種のキャラクター**: 女性5種 + 男性5種、それぞれ固有の世界観
- **カットイン演出**: フルスクリーンオーバーレイ + 令呪モチーフの紋章
- **BGM**: ケルト民謡系4曲 (音源は別途配置) + 0-100% 音量スライダー
- **OSネイティブ通知**: バックグラウンド時にキャラ名 + セリフで呼び出し
- **ボイス**: キャラ別ボイスパターン (実装予定)

---

## Quick Start (Web)

ブラウザで動かす場合:

```bash
npm install
npm run dev
# → http://localhost:3001        ← アプリ本体
# → http://localhost:3001/lp     ← 配布用ランディングページ
```

### Landing Page (`/lp`)

`src/app/lp/page.tsx` は配布用のマーケティング LP です。
静的エクスポートの一部として `out/lp/index.html` に出力されるので、
Vercel / Cloudflare Pages / GitHub Pages などにそのままデプロイできます。

## Desktop App (Tauri)

### 前提

- **Rust** (`rustup` 経由で 1.77 以上)
- **macOS**: Xcode Command Line Tools (`xcode-select --install`)
- **Windows**: Microsoft C++ Build Tools + WebView2
- **Linux**: `libwebkit2gtk-4.1-dev` など — [公式要件](https://tauri.app/start/prerequisites/)

### 開発モード

```bash
npm run tauri:dev
```

初回は Rust クレートのコンパイルに数分かかります。2回目以降はキャッシュで高速。
Next.js の dev server (port 3001) を自動起動し、それを Tauri ウィンドウにロードします。

### 本番ビルド

```bash
npm run tauri:build
```

成果物 (macOS 例):
```
src-tauri/target/release/bundle/
├── dmg/Pomodoro_0.1.0_aarch64.dmg      ← 配布用
├── macos/Pomodoro.app                   ← .app バンドル
└── ...
```

デフォルトでは実行中のマシンのアーキテクチャ向けにビルドされます。
**Universal Binary (Apple Silicon + Intel)** を作る場合:

```bash
rustup target add aarch64-apple-darwin x86_64-apple-darwin
npm run tauri:build -- --target universal-apple-darwin
```

---

## Code Signing & Notarization (macOS)

未署名バイナリは macOS で「開発元を検証できません」警告が出ます。配布には
Apple Developer アカウント ($99/年) と以下の環境変数が必要:

```bash
export APPLE_SIGNING_IDENTITY="Developer ID Application: Your Name (TEAMID)"
export APPLE_ID="you@example.com"
export APPLE_PASSWORD="app-specific-password"  # xcode → account → app-specific password
export APPLE_TEAM_ID="TEAMID"
npm run tauri:build
```

設定済みなら `tauri build` が自動で署名 + notarization まで行います。

---

## Distribution

| チャネル | 方法 |
|---|---|
| **GitHub Releases** | `.dmg` / `.msi` / `.AppImage` を Release に添付 |
| **自動更新** | `tauri-plugin-updater` を追加 → updater JSON を配信 |
| **App Store** | 別設定が必要 (`macOS.entitlements` など) |

GitHub Actions で全プラットフォームを自動ビルドする場合は
[tauri-apps/tauri-action](https://github.com/tauri-apps/tauri-action) を使用。

---

## Project Structure

```
kyuki/
├── src/                    ← Next.js フロントエンド
│   ├── app/                ← App Router ページ (/ = アプリ, /lp = LP)
│   ├── components/         ← UI コンポーネント
│   ├── hooks/              ← usePomodoro, useTimer, useAppState, useBgm, useNotification
│   ├── lib/                ← characters, bgm, constants, storage, notification
│   └── types/
├── src-tauri/              ← Tauri / Rust 層
│   ├── src/                ← main.rs, lib.rs
│   ├── capabilities/       ← 権限定義
│   ├── icons/              ← 全プラットフォーム向けアイコン
│   ├── Cargo.toml
│   └── tauri.conf.json     ← ウィンドウ設定・バンドル設定
├── out/                    ← 静的エクスポート出力 (ビルド時生成)
└── next.config.ts          ← output: "export"
```

---

## Tech Stack

- **Frontend**: Next.js 16 (App Router, 静的エクスポート) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 (全色・タイポ・スペーシングをトークン化)
- **Desktop shell**: Tauri v2 (Rust + WebView)
- **Fonts**: DM Sans / Noto Sans JP / Zen Old Mincho / Cormorant Garamond (next/font)

---

## Character Types

### Female
メスガキ / ツンデレ / お姉さん / 癒し系 / 痴女系

### Male
犬系男子 / ツンデレ男子 / オラオラ系 / 紳士系 / 執事系

各キャラは固有の **背景色 / アクセントカラー / フォント / 紋章SVG** を持ちます。
