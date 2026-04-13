import type { Metadata } from "next";
import { CHARACTERS } from "@/lib/characters";
import { CharacterMarquee } from "@/components/lp/CharacterMarquee";

export const metadata: Metadata = {
  title: "kyuki — 止められないポモドーロタイマー",
  description:
    "25分ごとにキャラクターが画面を占拠して休憩に連れ出す、個人開発のデスクトップアプリ。",
};

const ALL_CHARACTERS = [...CHARACTERS.female, ...CHARACTERS.male];

/*
 * Design intent — read before editing:
 *
 *   1. No two sections share the same layout chrome. The LP is not a
 *      stack of identical cards; every section picks a structure that
 *      fits its content (journal-style margin notes, full-bleed
 *      marquee, asymmetric hero, hanging-indent Q/A, etc.).
 *
 *   2. Widths vary deliberately. The body column is usually ~620px
 *      (reading width) offset against wider gutters, not centered in
 *      a 5xl container. One section (marquee) breaks out full-bleed.
 *
 *   3. Section separation is mostly whitespace + small index numbers,
 *      not the "border-y + bg-surface alternation" that every SaaS
 *      template ships with. Alternation is a tell; vary it.
 *
 *   4. FAQ is expanded by default — accordions hide content in a
 *      predictable SaaS pattern, and on an indie LP the answers are
 *      the content.
 */

export default function LP() {
  return (
    <div className="bg-bg text-text font-body antialiased">
      <TopBar />
      <Hero />
      <DevNote />
      <CharactersStrip />
      <WhatItIs />
      <SpecsSection />
      <PricingSection />
      <Roadmap />
      <FaqSection />
      <Footer />
    </div>
  );
}

/* ────────────────────────────────────────────────────────── */

function TopBar() {
  return (
    <header>
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-semibold tracking-tight">kyuki</span>
          <span className="text-[10px] text-text-subtle tracking-wider">
            v0.1 β
          </span>
        </div>
        <nav className="flex items-center gap-5 text-xs text-text-muted">
          <a href="#chars" className="hover:text-text transition-colors">
            キャラ
          </a>
          <a href="#price" className="hover:text-text transition-colors">
            価格
          </a>
          <a href="#faq" className="hover:text-text transition-colors">
            質問
          </a>
          <a
            href="#download"
            className="px-3 py-1.5 rounded-md bg-text text-bg text-xs font-medium"
          >
            ダウンロード
          </a>
        </nav>
      </div>
    </header>
  );
}

/* ────────────────────────────────────────────────────────── */

/**
 * Hero — 12-col offset grid, not centered. The eyebrow / meta info
 * lives in a left gutter like a book colophon, the body is pulled
 * slightly right of center, and a small pull-quote hangs in the
 * right margin.
 */
function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-20 md:pt-32 pb-16 md:pb-24">
      <div className="grid grid-cols-12 gap-4 md:gap-8">
        <div className="col-span-12 md:col-span-2 md:pt-3">
          <div className="text-[10px] tracking-[0.22em] text-text-subtle uppercase">
            No.01
          </div>
          <div className="text-[10px] tracking-widest text-text-subtle mt-1">
            2026 / β
          </div>
        </div>

        <div className="col-span-12 md:col-span-8">
          <h1 className="text-[38px] md:text-[64px] font-semibold tracking-tight leading-[1.08]">
            25 分経ったら、
            <br />
            <span className="text-text-muted">選んだキャラが</span>
            <br />
            画面に出てくる。
          </h1>

          <p className="mt-10 text-base md:text-[17px] text-text-muted leading-[1.95] max-w-[560px]">
            ポモドーロタイマーが鳴っても、自分で止めて作業を続けてしまう人のために作りました。画面全体がキャラクターのカットインで塗り替わるので、見なかったことにできません。
          </p>

          <div
            id="download"
            className="mt-10 flex flex-wrap items-center gap-2"
          >
            <a
              href="#price"
              className="px-4 py-2.5 rounded-md bg-text text-bg text-sm font-medium"
            >
              macOS 版をダウンロード
            </a>
            <a
              href="#price"
              className="px-4 py-2.5 rounded-md border border-border text-sm font-medium hover:bg-overlay-hover transition-colors"
            >
              Windows 版
            </a>
            <span className="text-xs text-text-subtle ml-1">
              約 8 MB・インストーラ不要
            </span>
          </div>
        </div>

        <aside className="col-span-12 md:col-span-2 md:pt-3 md:border-l md:border-border-subtle md:pl-5">
          <div className="text-[10px] tracking-widest text-text-subtle mb-2">
            ひとこと
          </div>
          <p className="text-[12px] text-text-muted leading-[1.75]">
            集中が切れたまま 2 時間過ぎる、が無くなりました（体感）。
          </p>
        </aside>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */

/** "なんで作ったか" — first-person dev note, journal-style. The
 *  section number is in the margin, the text reads like a single
 *  paragraph from a dev's notebook rather than marketing prose. */
function DevNote() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 md:py-28">
      <div className="grid grid-cols-12 gap-4 md:gap-8">
        <div className="col-span-12 md:col-span-2">
          <div className="text-[10px] tracking-[0.22em] text-text-subtle uppercase">
            No.02
          </div>
          <div className="text-[11px] tracking-widest text-text-subtle mt-1">
            制作メモ
          </div>
        </div>
        <div className="col-span-12 md:col-span-8 md:col-start-4 space-y-5 text-[15px] md:text-[16px] leading-[1.95] text-text-muted max-w-[620px]">
          <p>
            もともと有名なポモドーロアプリを使っていたのですが、鳴っても止めて作業を続けてしまい、気づくと 2 時間くらい経っている、ということが何度もありました。「鳴る」ぐらいでは意志に負けるので、
            <span className="text-text">画面を物理的に占拠する何か</span>
            が必要だな、と思って作ったのがこのアプリです。
          </p>
          <p>
            占拠するのが単なる「休憩しろ」というモーダルだと弱いので、キャラクターにしました。消すにはキャラクターのセリフを読んで「休憩する」か「あと 5 分」を押さないといけない。延長は 1 回まで。
          </p>
          <p className="text-text-subtle italic">
            作っている間も自分でタイマーを何度も止めて延長していて、まだこのアプリに救われてはいません。
          </p>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */

/**
 * Character strip — full-bleed infinite marquee. This is the only
 * section that escapes the editorial width, which makes it the
 * visual centerpiece of the page.
 */
function CharactersStrip() {
  return (
    <section id="chars" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 mb-10 md:mb-14">
        <div className="grid grid-cols-12 gap-4 md:gap-8 items-end">
          <div className="col-span-12 md:col-span-2">
            <div className="text-[10px] tracking-[0.22em] text-text-subtle uppercase">
              No.03
            </div>
          </div>
          <div className="col-span-12 md:col-span-7">
            <h2 className="text-[28px] md:text-[38px] font-semibold tracking-tight leading-[1.15]">
              10 人。気分で
              <wbr />
              選べます。
            </h2>
            <p className="mt-4 text-[14px] text-text-muted leading-[1.85] max-w-[500px]">
              女性 5 人・男性 5 人。それぞれ世界観・フォント・紋章が別々に組んであります。下の帯にマウスを乗せると止まります。
            </p>
          </div>
          <div className="col-span-12 md:col-span-3 md:text-right">
            <div className="text-[11px] text-text-subtle">
              全 {ALL_CHARACTERS.length} 人・順不同
            </div>
          </div>
        </div>
      </div>

      {/* Full-bleed strip. */}
      <CharacterMarquee characters={ALL_CHARACTERS} />
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */

/** Concrete description of what's actually in the app. Prose + a
 *  small widget polaroid slightly offset into the text column. */
function WhatItIs() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 md:py-28">
      <div className="grid grid-cols-12 gap-4 md:gap-8">
        <div className="col-span-12 md:col-span-2">
          <div className="text-[10px] tracking-[0.22em] text-text-subtle uppercase">
            No.04
          </div>
        </div>

        <div className="col-span-12 md:col-span-7 space-y-5 text-[15px] md:text-[16px] leading-[1.95] text-text-muted max-w-[620px]">
          <h2 className="text-[24px] md:text-[30px] font-semibold tracking-tight text-text leading-[1.2] mb-2">
            入っているのは、これだけ
          </h2>
          <p>
            <span className="text-text">作業タイマー</span>
            が 1 枚、キャラクターのカットインが 1 種類、設定画面が 1 枚。それだけです。タスク管理も、統計ダッシュボードも、Slack 連携も入れていません。
          </p>
          <p>
            BGM は 4 トラック同梱してあります（Celtic Forest とか、そういう方向性）。好きな MP3 を{" "}
            <code className="text-[13px] px-1 rounded bg-overlay-hover">
              /bgm
            </code>{" "}
            フォルダに置けば増やせます。
          </p>
          <p>
            モードは 25 / 5 分のポモドーロと、90 / 20 分のディープワークの二択。作業の深さで変えています。
          </p>
        </div>

        <aside className="col-span-12 md:col-span-3 md:pt-14">
          <div className="md:-rotate-1 inline-block">
            <WidgetShot />
            <div className="mt-3 pl-1 text-[11px] text-text-subtle leading-[1.6] max-w-[260px]">
              ↑ 実寸のタイマー。画面の隅に置いたままで邪魔になりません。
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function WidgetShot() {
  return (
    <div className="w-70 rounded-xl bg-bg border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <span className="text-xs text-text-subtle tracking-wider">
          集中中
        </span>
        <div className="flex gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span className="w-1.5 h-1.5 rounded-full bg-border" />
          <span className="w-1.5 h-1.5 rounded-full bg-border" />
        </div>
      </div>
      <div className="font-ui text-[56px] font-semibold tabular-nums leading-none text-text">
        24:13
      </div>
      <div className="mt-6 h-0.5 rounded bg-border relative overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-[38%] bg-primary rounded" />
      </div>
      <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between text-[11px] text-text-subtle">
        <span>♪ 穏やかな森</span>
        <span className="tabular-nums">55</span>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────── */

/**
 * Specs — numbered entries in a left gutter, prose to the right.
 * Reads like footnotes in a printed book, not a feature grid.
 */
function SpecsSection() {
  const items: [string, React.ReactNode][] = [
    [
      "Tauri v2",
      <>
        Electron ではない理由は、配布サイズを小さくしたかったから（約 8 MB に収まっています）と、起動がそこそこ速いから。
        <span className="text-text-subtle">Rust は勉強中です。</span>
      </>,
    ],
    [
      "ネット通信なし",
      <>
        初回のダウンロード以降、このアプリは一切外部と通信しません。設定と音量は端末内にだけ保存されます。
      </>,
    ],
    [
      "macOS / Windows",
      <>
        主に macOS で開発していて、Windows はビルド後に確認しています。Linux 版は未検証ですが、ビルドは通っているので{" "}
        <span className="text-text-subtle">たぶん動きます</span>。
      </>,
    ],
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-20 md:py-28">
      <div className="grid grid-cols-12 gap-4 md:gap-8 mb-10">
        <div className="col-span-12 md:col-span-2">
          <div className="text-[10px] tracking-[0.22em] text-text-subtle uppercase">
            No.05
          </div>
        </div>
        <h2 className="col-span-12 md:col-span-8 text-[22px] md:text-[28px] font-semibold tracking-tight">
          技術的なこと
          <span className="text-text-subtle text-[16px] md:text-[18px] font-normal ml-3">
            （気になる人向け）
          </span>
        </h2>
      </div>

      <dl className="grid grid-cols-12 gap-y-8">
        {items.map(([term, desc], idx) => (
          <div
            key={term}
            className="col-span-12 md:col-start-3 md:col-span-8 grid grid-cols-[auto_1fr] gap-5 md:gap-8"
          >
            <dt className="pt-1">
              <div className="text-[10px] text-text-subtle tracking-wider tabular-nums">
                {String(idx + 1).padStart(2, "0")}
              </div>
              <div className="text-[14px] font-medium text-text mt-1 whitespace-nowrap">
                {term}
              </div>
            </dt>
            <dd className="text-[15px] leading-[1.9] text-text-muted max-w-[560px]">
              {desc}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */

/**
 * Pricing — big price number anchored left, small details on the
 * right. Intentionally NOT a card. A pricing card would snap the
 * section straight back into SaaS-template territory.
 */
function PricingSection() {
  return (
    <section id="price" className="max-w-6xl mx-auto px-6 py-20 md:py-28">
      <div className="grid grid-cols-12 gap-4 md:gap-8">
        <div className="col-span-12 md:col-span-2">
          <div className="text-[10px] tracking-[0.22em] text-text-subtle uppercase">
            No.06
          </div>
        </div>

        <div className="col-span-12 md:col-span-5">
          <div className="text-[11px] tracking-widest text-text-subtle mb-3">
            予定価格
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-[72px] md:text-[96px] font-semibold tabular-nums leading-[0.9] tracking-tight">
              ¥1,800
            </span>
            <span className="text-sm text-text-subtle">
              買い切り
            </span>
          </div>
          <p className="mt-6 text-[14px] text-text-muted leading-[1.9] max-w-[420px]">
            本やサブスク 1 か月分くらいの値段にしたかったので、このあたりで。β の間は無料配布です。
          </p>
        </div>

        <div className="col-span-12 md:col-span-4 md:col-start-8 md:pt-6 space-y-5 text-[13px] leading-[1.9] text-text-muted">
          <p>
            <span className="text-text">以降のアップデートは無料</span>
            。一度買えば、バージョンが上がっても追加料金は取りません。
          </p>
          <p>
            <span className="text-text">返金</span>
            は購入から 14 日以内・起動 3 回以下であれば全額。
          </p>
          <p>
            <span className="text-text">ボイス版</span>
            と追加キャラは、DLC として別売り予定。2026 年中に付けたいですが、演者さんの確保次第です。
          </p>
          <div className="pt-3">
            <a
              href="#"
              className="inline-flex px-4 py-2.5 rounded-md bg-text text-bg text-sm font-medium"
            >
              β を無料でダウンロード
            </a>
            <div className="mt-2 text-[11px] text-text-subtle">
              BOOTH での販売は準備中です
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */

/** Roadmap — honest TODOs with status in the gutter. */
function Roadmap() {
  const items: [string, string, "doing" | "next" | "maybe"][] = [
    [
      "キーボードショートカット",
      "スペースで開始/停止、Esc で休憩。地味だけど絶対あった方が良い。",
      "doing",
    ],
    [
      "ボイス版",
      "テキストだけだと弱い。演者さんを探しつつ、段階的にキャラ別に追加予定。",
      "next",
    ],
    [
      "連続記録・グラフ",
      "今日何ポモやったか見たい、という声があるので入れたい。",
      "next",
    ],
    [
      "VTuber 本人とのコラボ",
      "収録可能な方がいれば話を聞いてみたい。まだ動いていません。",
      "maybe",
    ],
    [
      "iPhone / Android 版",
      "需要があれば。モバイルだとカットインの意味が弱まるので、優先度は低めです。",
      "maybe",
    ],
  ];

  const labels = {
    doing: "作業中",
    next: "次に",
    maybe: "様子を見て",
  } as const;

  return (
    <section className="max-w-6xl mx-auto px-6 py-20 md:py-28">
      <div className="grid grid-cols-12 gap-4 md:gap-8 mb-10">
        <div className="col-span-12 md:col-span-2">
          <div className="text-[10px] tracking-[0.22em] text-text-subtle uppercase">
            No.07
          </div>
        </div>
        <h2 className="col-span-12 md:col-span-8 text-[22px] md:text-[28px] font-semibold tracking-tight">
          これから入れたいもの
        </h2>
      </div>

      <ul className="grid grid-cols-12 gap-y-6">
        {items.map(([title, body, status]) => (
          <li
            key={title}
            className="col-span-12 md:col-start-3 md:col-span-8 grid grid-cols-[72px_1fr] gap-4 md:gap-6 max-w-[640px]"
          >
            <span
              className={`text-[11px] pt-1 tracking-wider ${
                status === "doing"
                  ? "text-primary"
                  : status === "next"
                    ? "text-text-muted"
                    : "text-text-subtle"
              }`}
            >
              {labels[status]}
            </span>
            <div>
              <div className="text-[15px] font-medium text-text">
                {title}
              </div>
              <p className="mt-1 text-[13px] text-text-muted leading-[1.85]">
                {body}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */

/**
 * FAQ — always expanded. Questions are in the left margin, answers
 * in the body column. No accordions: the whole point of this LP is
 * that the prose is the content.
 */
function FaqSection() {
  const items: [string, React.ReactNode][] = [
    [
      "なんで VTuber / アニメキャラ調なんですか？",
      <>
        「ただのアラート」では画面を占拠するには弱いので、占拠する主体に人格が必要でした。人格があれば、無視するのに罪悪感が生まれるので。結果として現時点のバージョンはアニメ文脈が好きな人向けに寄っていますが、今後キャラ路線を増やすかは未定です。
      </>,
    ],
    [
      "一人で作っていますか？",
      <>
        はい、個人開発です。デザインからコードまで一人。キャラクターの立ち絵・ボイスは、製品版に向けて外部の方に依頼する予定です。
      </>,
    ],
    [
      "『kyuki』はどういう意味ですか？",
      <>
        「休」の読みの 1 つに「きゅうき（休憩を与える、の意）」があり、そこから取りました。作業のあとに休を与える、という素直な名前です。
      </>,
    ],
    [
      "通知は鳴りますか？ 集中を邪魔しませんか？",
      <>
        作業中は一切通知しません。タイマーが終わったときに、OS ネイティブ通知が 1 回だけ（ウィンドウが非アクティブな場合のみ）。ウィンドウを見ていればカットインで気づくので、通知は出しません。
      </>,
    ],
    [
      "返金はできますか？",
      <>
        製品版リリース後、購入から 14 日以内・起動 3 回以下であれば全額返金します。β 期間中は無料です。
      </>,
    ],
    [
      "BGM は増やせますか？",
      <>
        アプリのデータフォルダ内の{" "}
        <code className="text-[12px] px-1 rounded bg-overlay-hover">
          /bgm
        </code>{" "}
        に MP3 を追加すれば認識します。ファイル名と同名で一覧に出ます。同梱しているトラックは Pixabay / DOVA-SYNDROME の商用利用可のものです。
      </>,
    ],
  ];

  return (
    <section id="faq" className="max-w-6xl mx-auto px-6 py-20 md:py-28">
      <div className="grid grid-cols-12 gap-4 md:gap-8 mb-12">
        <div className="col-span-12 md:col-span-2">
          <div className="text-[10px] tracking-[0.22em] text-text-subtle uppercase">
            No.08
          </div>
        </div>
        <h2 className="col-span-12 md:col-span-8 text-[22px] md:text-[28px] font-semibold tracking-tight">
          よくある質問
          <span className="text-text-subtle text-[16px] md:text-[18px] font-normal ml-3">
            （になると思っているもの）
          </span>
        </h2>
      </div>

      <dl className="grid grid-cols-12 gap-y-10">
        {items.map(([q, a], i) => (
          <div
            key={i}
            className="col-span-12 md:col-start-3 md:col-span-8 grid grid-cols-[auto_1fr] gap-5 md:gap-7 max-w-[720px]"
          >
            <dt className="pt-1 text-[11px] tracking-[0.2em] text-text-subtle tabular-nums">
              Q{String(i + 1).padStart(2, "0")}
            </dt>
            <div>
              <div className="text-[15px] md:text-[16px] font-medium text-text leading-[1.55]">
                {q}
              </div>
              <dd className="mt-3 text-[14px] text-text-muted leading-[1.95]">
                {a}
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */

function Footer() {
  return (
    <footer className="mt-10">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-12 gap-4 md:gap-8">
          <div className="col-span-12 md:col-span-2">
            <div className="text-[10px] tracking-[0.22em] text-text-subtle uppercase">
              End.
            </div>
          </div>
          <div className="col-span-12 md:col-span-6">
            <p className="text-[13px] text-text-muted leading-[1.9] max-w-[440px]">
              個人開発のアプリです。バグ報告や感想は、気軽にメールで送ってください。返信は遅いこともあります。
            </p>
          </div>
          <div className="col-span-12 md:col-span-4 flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-text-muted md:justify-end">
            <a href="mailto:hello@example.com" className="hover:text-text">
              お問い合わせ
            </a>
            <a href="#" className="hover:text-text">
              利用規約
            </a>
            <a href="#" className="hover:text-text">
              プライバシー
            </a>
            <a href="#" className="hover:text-text">
              ライセンス
            </a>
          </div>
        </div>
        <div className="mt-10 pt-5 border-t border-border-subtle text-[11px] text-text-subtle">
          © 2026 kyuki・BGM: Pixabay / DOVA-SYNDROME
        </div>
      </div>
    </footer>
  );
}
