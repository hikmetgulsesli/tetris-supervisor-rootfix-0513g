// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Pause Overlay
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, Gamepad2, Play, RefreshCw, Settings, User } from "lucide-react";


export type PauseOverlayActionId = "button-1-1" | "button-2-2" | "resume-3" | "restart-4" | "options-5" | "quit-to-menu-6" | "play-7" | "rank-8" | "archive-9" | "profile-10";

export interface PauseOverlayProps {
  actions?: Partial<Record<PauseOverlayActionId, () => void>>;
}

export function PauseOverlay({ actions }: PauseOverlayProps) {
  return (
    <>
      {/* Top Navigation (Shell structure for context, though Play isn't a top level typically, following JSON structure request) */}
      <header className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-unit h-touch-target bg-surface border-b border-outline-variant fixed top-0 z-10">
      <div className="font-display-score text-display-score text-primary tracking-tighter">BLOCK_ARCHIVE</div>
      <div className="flex gap-4">
      <button className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors active:scale-95 duration-150 p-2" type="button" data-action-id="button-1-1" onClick={actions?.["button-1-1"]}>
      <Settings aria-hidden={true} focusable="false" />
      </button>
      <button className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors active:scale-95 duration-150 p-2" type="button" data-action-id="button-2-2" onClick={actions?.["button-2-2"]}>
      <Circle aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      {/* Main Game Container (Background) */}
      <main className="flex-1 w-full flex items-center justify-center pt-[52px] pb-[64px] md:pb-0 px-gutter md:px-margin-desktop relative">
      {/* Desktop 3-Column Layout Wrapper */}
      <div className="hidden md:flex flex-row w-full max-w-5xl justify-between items-stretch gap-8 opacity-40 blur-[2px] transition-colors duration-300 pointer-events-none">
      {/* Left Column: Hold & Stats */}
      <div className="flex flex-col gap-6 w-48 shrink-0 items-end">
      {/* Hold Queue */}
      <div className="flex flex-col items-end gap-2 w-full">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Hold</span>
      <div className="w-24 h-24 bg-surface border border-outline-variant rounded flex items-center justify-center p-2 relative overflow-hidden">
      {/* Simulated 'I' Piece */}
      <div className="w-full h-4 bg-[#0ea5e9] block-t relative top-[-10px]"></div>
      </div>
      </div>
      {/* Stats */}
      <div className="flex flex-col items-end gap-4 w-full mt-8">
      <div className="flex flex-col items-end">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Score</span>
      <span className="font-display-score text-display-score text-on-surface">14,250</span>
      </div>
      <div className="flex flex-col items-end">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Level</span>
      <span className="font-stats-md text-stats-md text-primary">08</span>
      </div>
      <div className="flex flex-col items-end">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Lines</span>
      <span className="font-stats-md text-stats-md text-on-surface">42</span>
      </div>
      </div>
      </div>
      {/* Center Column: Playfield */}
      <div className="flex-shrink-0 flex items-center justify-center">
      {/* 1:2 Aspect Ratio Container (10 columns, 20 rows typical) */}
      <div className="w-[300px] h-[600px] bg-surface-container-lowest border border-outline-variant rounded relative tetris-grid overflow-hidden flex flex-col justify-end">
      {/* Simulating some blocks at the bottom */}
      <div className="w-full flex">
      <div className="w-[30px] h-[30px] bg-[#ef4444] block-t"></div>
      <div className="w-[30px] h-[30px] bg-[#ef4444] block-t"></div>
      <div className="w-[30px] h-[30px] bg-transparent"></div>
      <div className="w-[30px] h-[30px] bg-[#22c55e] block-t"></div>
      <div className="w-[30px] h-[30px] bg-[#22c55e] block-t"></div>
      <div className="w-[30px] h-[30px] bg-transparent"></div>
      <div className="w-[30px] h-[30px] bg-[#3b82f6] block-t"></div>
      <div className="w-[30px] h-[30px] bg-[#3b82f6] block-t"></div>
      <div className="w-[30px] h-[30px] bg-[#3b82f6] block-t"></div>
      <div className="w-[30px] h-[30px] bg-transparent"></div>
      </div>
      <div className="w-full flex">
      <div className="w-[30px] h-[30px] bg-transparent"></div>
      <div className="w-[30px] h-[30px] bg-[#ef4444] block-t"></div>
      <div className="w-[30px] h-[30px] bg-[#ef4444] block-t"></div>
      <div className="w-[30px] h-[30px] bg-[#22c55e] block-t"></div>
      <div className="w-[30px] h-[30px] bg-[#22c55e] block-t"></div>
      <div className="w-[30px] h-[30px] bg-transparent"></div>
      <div className="w-[30px] h-[30px] bg-transparent"></div>
      <div className="w-[30px] h-[30px] bg-transparent"></div>
      <div className="w-[30px] h-[30px] bg-[#3b82f6] block-t"></div>
      <div className="w-[30px] h-[30px] bg-transparent"></div>
      </div>
      {/* Active Piece Falling */}
      <div className="absolute top-[240px] left-[120px] flex flex-col">
      <div className="flex">
      <div className="w-[30px] h-[30px] bg-transparent"></div>
      <div className="w-[30px] h-[30px] bg-[#a855f7] block-t"></div>
      <div className="w-[30px] h-[30px] bg-transparent"></div>
      </div>
      <div className="flex">
      <div className="w-[30px] h-[30px] bg-[#a855f7] block-t"></div>
      <div className="w-[30px] h-[30px] bg-[#a855f7] block-t"></div>
      <div className="w-[30px] h-[30px] bg-[#a855f7] block-t"></div>
      </div>
      </div>
      {/* Ghost Piece */}
      <div className="absolute bottom-[60px] left-[120px] flex flex-col opacity-50">
      <div className="flex">
      <div className="w-[30px] h-[30px] bg-transparent"></div>
      <div className="w-[30px] h-[30px] border border-[#a855f7]"></div>
      <div className="w-[30px] h-[30px] bg-transparent"></div>
      </div>
      <div className="flex">
      <div className="w-[30px] h-[30px] border border-[#a855f7]"></div>
      <div className="w-[30px] h-[30px] border border-[#a855f7]"></div>
      <div className="w-[30px] h-[30px] border border-[#a855f7]"></div>
      </div>
      </div>
      </div>
      </div>
      {/* Right Column: Queue & Social */}
      <div className="flex flex-col gap-6 w-48 shrink-0 items-start">
      {/* Next Queue */}
      <div className="flex flex-col items-start gap-2 w-full">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Next</span>
      {/* Slot 1 (Primary Next) */}
      <div className="w-24 h-24 bg-surface border border-outline-variant rounded flex items-center justify-center p-2 mb-2 relative overflow-hidden">
      <div className="w-[40px] h-[40px] bg-[#eab308] block-t"></div>
      </div>
      {/* Slot 2 (Smaller) */}
      <div className="w-16 h-16 bg-surface-container border border-outline-variant rounded flex items-center justify-center p-1 relative overflow-hidden">
      <div className="w-full flex">
      <div className="w-[14px] h-[14px] bg-transparent"></div>
      <div className="w-[14px] h-[14px] bg-[#22c55e] block-t"></div>
      <div className="w-[14px] h-[14px] bg-[#22c55e] block-t"></div>
      </div>
      </div>
      {/* Slot 3 (Smaller) */}
      <div className="w-16 h-16 bg-surface-container border border-outline-variant rounded flex items-center justify-center p-1 relative overflow-hidden">
      <div className="flex flex-col">
      <div className="flex">
      <div className="w-[14px] h-[14px] bg-[#f97316] block-t"></div>
      <div className="w-[14px] h-[14px] bg-transparent"></div>
      <div className="w-[14px] h-[14px] bg-transparent"></div>
      </div>
      <div className="flex">
      <div className="w-[14px] h-[14px] bg-[#f97316] block-t"></div>
      <div className="w-[14px] h-[14px] bg-[#f97316] block-t"></div>
      <div className="w-[14px] h-[14px] bg-[#f97316] block-t"></div>
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      {/* Mobile Layout Wrapper (Simplified, blurred) */}
      <div className="md:hidden flex flex-col w-full h-full items-center justify-center opacity-30 blur-[2px] transition-colors duration-300 pointer-events-none absolute inset-0 pt-16 pb-20">
      {/* Mobile Stats (Top) */}
      <div className="flex w-full justify-between px-4 mb-4">
      <div className="flex flex-col">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Score</span>
      <span className="font-stats-md text-stats-md text-on-surface">14,250</span>
      </div>
      <div className="flex flex-col items-end">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Level</span>
      <span className="font-stats-md text-stats-md text-primary">08</span>
      </div>
      </div>
      {/* Mobile Playfield */}
      <div className="w-[260px] h-[520px] bg-surface-container-lowest border border-outline-variant rounded relative tetris-grid overflow-hidden">
      {/* Just showing grid on mobile background for simplicity */}
      </div>
      </div>
      {/* FULL SCREEN PAUSE MODAL (The Active Layer) */}
      <div className="absolute inset-0 z-40 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm flex flex-col items-center">
      {/* Headline */}
      <div className="mb-12 flex flex-col items-center text-center">
      <h1 className="font-headline-lg text-headline-lg text-primary tracking-widest mb-2 uppercase">Game Paused</h1>
      <div className="h-px w-24 bg-primary/30"></div>
      </div>
      {/* Menu Options */}
      <nav className="flex flex-col gap-4 w-full">
      {/* RESUME Button (Primary Focus State) */}
      <button className="group relative w-full flex items-center justify-center h-12 bg-primary text-on-primary font-stats-md text-stats-md border border-primary transition-colors hover:bg-primary-fixed-dim hover:text-on-primary-fixed active:scale-[0.98] rounded-DEFAULT shadow-[0_0_15px_rgba(34,197,94,0.3)] ring-2 ring-primary ring-offset-2 ring-offset-background" type="button" data-action-id="resume-3" onClick={actions?.["resume-3"]}>
      <span className="tracking-wider">RESUME</span>
      <Play className="absolute right-4 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden={true} focusable="false" />
      </button>
      {/* RESTART Button */}
      <button className="group relative w-full flex items-center justify-center h-12 bg-transparent text-primary font-stats-md text-stats-md border border-outline-variant hover:border-primary hover:bg-primary/10 transition-colors active:scale-[0.98] rounded-DEFAULT" type="button" data-action-id="restart-4" onClick={actions?.["restart-4"]}>
      <span className="tracking-wider">RESTART</span>
      <RefreshCw className="absolute right-4 opacity-0 group-hover:opacity-100 transition-opacity text-primary" aria-hidden={true} focusable="false" />
      </button>
      {/* SETTINGS Button (Added for complete menu options) */}
      <button className="group relative w-full flex items-center justify-center h-12 bg-transparent text-on-surface font-stats-md text-stats-md border border-outline-variant hover:border-on-surface hover:bg-surface-variant transition-colors active:scale-[0.98] rounded-DEFAULT" type="button" data-action-id="options-5" onClick={actions?.["options-5"]}>
      <span className="tracking-wider">OPTIONS</span>
      <Circle className="absolute right-4 opacity-0 group-hover:opacity-100 transition-opacity text-on-surface" aria-hidden={true} focusable="false" />
      </button>
      {/* QUIT Button */}
      <button className="group relative w-full flex items-center justify-center h-12 mt-4 bg-transparent text-error font-stats-md text-stats-md border border-error/50 hover:border-error hover:bg-error/10 transition-colors active:scale-[0.98] rounded-DEFAULT" type="button" data-action-id="quit-to-menu-6" onClick={actions?.["quit-to-menu-6"]}>
      <span className="tracking-wider">QUIT TO MENU</span>
      <Circle className="absolute right-4 opacity-0 group-hover:opacity-100 transition-opacity text-error" aria-hidden={true} focusable="false" />
      </button>
      </nav>
      {/* Current Run Quick Stats (Reinforces the technical aesthetic) */}
      <div className="mt-16 w-full flex justify-between border-t border-outline-variant/50 pt-6 px-4">
      <div className="flex flex-col items-center">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-1 text-[10px]">Time Elapsed</span>
      <span className="font-stats-md text-stats-md text-on-surface text-sm">12:45</span>
      </div>
      <div className="flex flex-col items-center">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-1 text-[10px]">T-Spins</span>
      <span className="font-stats-md text-stats-md text-on-surface text-sm">4</span>
      </div>
      <div className="flex flex-col items-center">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-1 text-[10px]">APM</span>
      <span className="font-stats-md text-stats-md text-on-surface text-sm">38</span>
      </div>
      </div>
      </div>
      </div>
      </main>
      {/* Bottom Navigation (Mobile Only, following JSON rules for 'Play' screen context if forced, though usually hidden during play. Showing as per strict instruction to render if destination rule allows, but conceptually play is a modal state. Assuming we render it to satisfy the JSON requirement but keep it inactive/dimmed due to pause) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-10 flex justify-around items-center h-16 px-gutter pb-safe bg-surface-container border-t border-outline-variant opacity-30 blur-[1px] pointer-events-none">
      <button className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-xl px-4 py-1 active:scale-90 transition-transform duration-200" type="button" data-action-id="play-7" onClick={actions?.["play-7"]}>
      <Gamepad2  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps mt-1">Play</span>
      </button>
      <button className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1 hover:bg-surface-variant transition-colors active:scale-90 duration-200 rounded-xl" type="button" data-action-id="rank-8" onClick={actions?.["rank-8"]}>
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps mt-1">Rank</span>
      </button>
      <button className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1 hover:bg-surface-variant transition-colors active:scale-90 duration-200 rounded-xl" type="button" data-action-id="archive-9" onClick={actions?.["archive-9"]}>
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps mt-1">Archive</span>
      </button>
      <button className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1 hover:bg-surface-variant transition-colors active:scale-90 duration-200 rounded-xl" type="button" data-action-id="profile-10" onClick={actions?.["profile-10"]}>
      <User aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps mt-1">Profile</span>
      </button>
      </nav>
    </>
  );
}
