"use client";

import { getCharacter } from "@/lib/characters";
import { getBgmTrack } from "@/lib/bgm";
import { usePomodoro } from "@/hooks/usePomodoro";
import { useBgm } from "@/hooks/useBgm";
import { TimerWidget } from "@/components/widget/TimerWidget";
import { SettingsPanel } from "@/components/settings/SettingsPanel";
import { CutInOverlay } from "@/components/cutin/CutInOverlay";

export default function Home() {
  const {
    state,
    dispatch,
    timeLeft,
    totalTime,
    isRunning,
    toggleTimer,
    startBreak,
    extendWork,
  } = usePomodoro();

  const character = getCharacter(state.gender, state.selectedChar);
  const bgmTrack = getBgmTrack(state.bgmId);

  // BGM playback — silently no-ops if the audio file is missing (404).
  useBgm({
    src: bgmTrack?.src,
    playing: state.phase === "work" && isRunning,
    volume: state.volume,
  });

  // Hold the layout shell until hydration so we don't flash initial defaults
  // over persisted preferences.
  if (!state.hydrated) {
    return (
      <main
        className="min-h-screen bg-bg"
        aria-busy="true"
        aria-label="読み込み中"
      />
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-bg">
      {state.screen === "widget" && (
        <TimerWidget
          mode={state.mode}
          phase={state.phase}
          timeLeft={timeLeft}
          totalTime={totalTime}
          session={state.session}
          isRunning={isRunning}
          bgmName={bgmTrack?.name ?? ""}
          volume={state.volume}
          onToggleTimer={toggleTimer}
          onOpenSettings={() => dispatch({ type: "SET_SCREEN", screen: "settings" })}
          onOpenCutIn={() => dispatch({ type: "SET_SCREEN", screen: "cutin" })}
          onVolumeChange={(v) => dispatch({ type: "SET_VOLUME", volume: v })}
        />
      )}

      {state.screen === "settings" && (
        <SettingsPanel
          gender={state.gender}
          selectedChar={state.selectedChar}
          mode={state.mode}
          bgm={state.bgmId}
          onGenderChange={(g) => dispatch({ type: "SET_GENDER", gender: g })}
          onCharChange={(c) => dispatch({ type: "SET_CHAR", char: c })}
          onModeChange={(m) => dispatch({ type: "SET_MODE", mode: m })}
          onBgmChange={(id) => dispatch({ type: "SET_BGM", bgmId: id })}
          onClose={() => dispatch({ type: "SET_SCREEN", screen: "widget" })}
        />
      )}

      {state.screen === "cutin" && (
        <CutInOverlay
          character={character}
          mode={state.mode}
          onStartBreak={startBreak}
          onExtend={extendWork}
        />
      )}
    </main>
  );
}
