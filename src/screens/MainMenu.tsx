// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Main Menu
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, Gamepad2, Play, Settings, User } from "lucide-react";


export type MainMenuActionId = "button-1-1" | "button-2-2" | "start-new-game-3" | "resume-game-lvl-08-4" | "controls-help-5" | "options-6" | "exit-system-7" | "play-8" | "rank-9" | "archive-10" | "profile-11";

export interface MainMenuProps {
  actions?: Partial<Record<MainMenuActionId, () => void>>;
}

export function MainMenu({ actions }: MainMenuProps) {
  return (
    <>
      {/* TopAppBar */}
      <header className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-unit h-touch-target bg-surface dark:bg-surface border-b border-outline-variant docked full-width top-0 z-50">
      <div className="flex items-center gap-2">
      <Gamepad2  style={{fontVariationSettings: "'FILL' 1"}} className="text-primary" aria-hidden={true} focusable="false" />
      <span className="font-display-score text-display-score text-primary tracking-tighter">BLOCK_ARCHIVE</span>
      </div>
      <div className="hidden md:flex gap-4">
      <button aria-label="Settings" className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors active:scale-95 duration-150 p-2" type="button" data-action-id="button-1-1" onClick={actions?.["button-1-1"]}>
      <Settings aria-hidden={true} focusable="false" />
      </button>
      <button aria-label="Help" className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors active:scale-95 duration-150 p-2" type="button" data-action-id="button-2-2" onClick={actions?.["button-2-2"]}>
      <Circle aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center p-gutter relative z-10">
      {/* Decorative Grid Background overlay for main menu */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-10">
      <div className="w-full max-w-2xl h-full border-l border-r border-outline-variant flex flex-col justify-between">
      <div className="w-full border-t border-outline-variant mt-20"></div>
      <div className="w-full border-b border-outline-variant mb-20"></div>
      </div>
      </div>
      <div className="w-full max-w-md flex flex-col items-center gap-8 z-20">
      {/* Large Logo Presentation */}
      <div className="text-center mb-8 flex flex-col items-center">
      <div className="w-32 h-32 border border-outline-variant rounded-DEFAULT flex items-center justify-center bg-surface-container-low mb-6 relative">
      {/* Stylized Tetromino internal block */}
      <div className="w-16 h-16 bg-primary-container border-2 border-primary shadow-[inset_0_0_0_2px_rgba(0,0,0,0.5)]"></div>
      {/* Corner decorative elements */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary"></div>
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary"></div>
      </div>
      <h1 className="font-display-score text-display-score text-on-surface mb-2 tracking-widest uppercase">System <span className="text-primary">Ready</span></h1>
      <p className="font-stats-md text-stats-md text-on-surface-variant uppercase">Select Operation Mode</p>
      </div>
      {/* Menu Actions */}
      <nav className="flex flex-col gap-4 w-full px-8">
      <button className="group w-full h-14 bg-surface-container border border-primary text-primary hover:bg-primary hover:text-on-primary transition-colors duration-200 flex items-center justify-between px-6 rounded-DEFAULT active:scale-[0.98]" type="button" data-action-id="start-new-game-3" onClick={actions?.["start-new-game-3"]}>
      <span className="font-stats-md text-stats-md uppercase tracking-wider">Start New Game</span>
      <Play className="text-primary group-hover:text-on-primary transition-colors" aria-hidden={true} focusable="false" />
      </button>
      {/* Active/Resume State (simulated active) */}
      <button className="group w-full h-14 bg-surface-container-low border border-outline-variant text-on-surface hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-colors duration-200 flex items-center justify-between px-6 rounded-DEFAULT active:scale-[0.98]" type="button" data-action-id="resume-game-lvl-08-4" onClick={actions?.["resume-game-lvl-08-4"]}>
      <div className="flex items-center gap-3">
      <span className="font-stats-md text-stats-md uppercase tracking-wider">Resume Game</span>
      <span className="bg-tertiary-container text-on-tertiary-container font-label-caps text-label-caps px-2 py-0.5 rounded-sm">LVL 08</span>
      </div>
      <Circle className="group-hover:text-primary-fixed-dim transition-colors" aria-hidden={true} focusable="false" />
      </button>
      <button className="group w-full h-14 bg-surface-container-low border border-outline-variant text-on-surface hover:border-on-surface hover:bg-surface-container-high transition-colors duration-200 flex items-center justify-between px-6 rounded-DEFAULT active:scale-[0.98]" type="button" data-action-id="controls-help-5" onClick={actions?.["controls-help-5"]}>
      <span className="font-stats-md text-stats-md uppercase tracking-wider">Controls Help</span>
      <Circle aria-hidden={true} focusable="false" />
      </button>
      <button className="group w-full h-14 bg-surface-container-low border border-outline-variant text-on-surface hover:border-on-surface hover:bg-surface-container-high transition-colors duration-200 flex items-center justify-between px-6 rounded-DEFAULT active:scale-[0.98]" type="button" data-action-id="options-6" onClick={actions?.["options-6"]}>
      <span className="font-stats-md text-stats-md uppercase tracking-wider">Options</span>
      <Circle aria-hidden={true} focusable="false" />
      </button>
      <div className="w-full h-px bg-outline-variant my-2"></div>
      <button className="group w-full h-14 bg-transparent border border-error text-error hover:bg-error hover:text-on-error transition-colors duration-200 flex items-center justify-center gap-2 rounded-DEFAULT active:scale-[0.98]" type="button" data-action-id="exit-system-7" onClick={actions?.["exit-system-7"]}>
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-stats-md text-stats-md uppercase tracking-wider">Exit System</span>
      </button>
      </nav>
      </div>
      </main>
      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-16 px-gutter pb-safe bg-surface-container dark:bg-surface-container border-t border-outline-variant docked full-width">
      <button aria-label="Play" className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-xl px-4 py-1 active:scale-90 transition-transform duration-200" type="button" data-action-id="play-8" onClick={actions?.["play-8"]}>
      <Gamepad2  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps mt-1">Play</span>
      </button>
      <button aria-label="Rank" className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1 hover:bg-surface-variant transition-colors active:scale-90 duration-200 rounded-xl" type="button" data-action-id="rank-9" onClick={actions?.["rank-9"]}>
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps mt-1">Rank</span>
      </button>
      <button aria-label="Archive" className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1 hover:bg-surface-variant transition-colors active:scale-90 duration-200 rounded-xl" type="button" data-action-id="archive-10" onClick={actions?.["archive-10"]}>
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps mt-1">Archive</span>
      </button>
      <button aria-label="Profile" className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1 hover:bg-surface-variant transition-colors active:scale-90 duration-200 rounded-xl" type="button" data-action-id="profile-11" onClick={actions?.["profile-11"]}>
      <User aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps mt-1">Profile</span>
      </button>
      </nav>
    </>
  );
}
