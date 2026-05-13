// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Game Over (Results)
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, Menu } from "lucide-react";


export type GameOverResultsActionId = "play-again-1" | "main-menu-2" | "share-score-3";

export interface GameOverResultsProps {
  actions?: Partial<Record<GameOverResultsActionId, () => void>>;
}

export function GameOverResults({ actions }: GameOverResultsProps) {
  return (
    <>
      {/* Top Navigation Placeholder (Hidden for this specific modal flow, but included for structure if needed, though strictly we should focus on the requested Canvas) */}
      {/* The prompt says "The Game Over results screen... Dark theme with a sense of finality." This implies a full-screen overlay or focused canvas, so we suppress main nav. */}
      {/* Main Canvas */}
      <main className="flex-grow flex items-center justify-center p-margin-mobile md:p-margin-desktop z-10 relative">
      {/* Background Grid Decoration */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20" style={{backgroundImage: "linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)", backgroundSize: "32px 32px"}}></div>
      {/* Game Over Modal Card */}
      <div className="bg-surface-container border-2 border-outline-variant rounded-DEFAULT w-full max-w-lg p-8 flex flex-col items-center shadow-[0_0_0_2px_rgba(255,180,171,0.1)] relative z-10">
      {/* Headline */}
      <h1 className="font-display-score text-display-score text-error tracking-tighter mb-8 text-center" style={{textShadow: "0 0 10px rgba(255,180,171,0.3)"}}>
                      GAME OVER
                  </h1>
      {/* Score Display Box */}
      <div className="bg-surface border border-outline-variant rounded-DEFAULT w-full p-6 mb-6 flex flex-col items-center justify-center relative">
      <span className="font-label-caps text-label-caps text-on-surface-variant mb-2 tracking-widest uppercase">Final Score</span>
      <span className="font-display-score text-[48px] leading-[48px] text-primary tracking-tighter mb-2" style={{textShadow: "0 0 15px rgba(34,197,94,0.4)"}}>
                          1,245,890
                      </span>
      {/* High Score Indicator */}
      <div className="flex items-center gap-1 text-primary bg-primary/10 px-3 py-1 rounded-DEFAULT border border-primary/30 mt-2">
      <Circle  style={{fontVariationSettings: "'FILL' 1"}} className="text-[16px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">NEW HIGH SCORE</span>
      </div>
      </div>
      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 w-full mb-8">
      {/* Lines Cleared */}
      <div className="bg-surface border border-outline-variant rounded-DEFAULT p-4 flex flex-col items-center justify-center">
      <span className="font-label-caps text-label-caps text-on-surface-variant mb-1">LINES CLEARED</span>
      <span className="font-stats-md text-stats-md text-on-surface">142</span>
      </div>
      {/* Max Level */}
      <div className="bg-surface border border-outline-variant rounded-DEFAULT p-4 flex flex-col items-center justify-center">
      <span className="font-label-caps text-label-caps text-on-surface-variant mb-1">MAX LEVEL</span>
      <span className="font-stats-md text-stats-md text-on-surface">15</span>
      </div>
      </div>
      {/* Action Buttons */}
      <div className="w-full flex flex-col gap-3">
      {/* Primary Action */}
      <button className="w-full bg-transparent border border-primary text-primary font-label-caps text-label-caps py-4 px-6 rounded-DEFAULT hover:bg-primary hover:text-surface-dim transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="play-again-1" onClick={actions?.["play-again-1"]}>
      <Circle  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
                          PLAY AGAIN
                      </button>
      <div className="flex gap-3 w-full">
      {/* Secondary Action */}
      <button className="flex-1 bg-surface-container border border-outline-variant text-on-surface font-label-caps text-label-caps py-3 px-4 rounded-DEFAULT hover:border-outline hover:text-on-surface-variant transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-outline-variant focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="main-menu-2" onClick={actions?.["main-menu-2"]}>
      <Menu aria-hidden={true} focusable="false" />
                              MAIN MENU
                          </button>
      {/* Share Action */}
      <button className="flex-1 bg-surface-container border border-outline-variant text-on-surface font-label-caps text-label-caps py-3 px-4 rounded-DEFAULT hover:border-outline hover:text-on-surface-variant transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-outline-variant focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="share-score-3" onClick={actions?.["share-score-3"]}>
      <Circle aria-hidden={true} focusable="false" />
                              SHARE SCORE
                          </button>
      </div>
      </div>
      </div>
      </main>
    </>
  );
}
