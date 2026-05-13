// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Game Board (Play)
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { ArrowLeft, ArrowRight, Circle, RotateCw, Settings } from "lucide-react";


export type GameBoardPlayActionId = "button-1-1" | "button-2-2" | "hold-3" | "button-4-4" | "button-5-5" | "button-6-6" | "button-7-7" | "button-8-8" | "button-9-9";

export interface GameBoardPlayProps {
  actions?: Partial<Record<GameBoardPlayActionId, () => void>>;
}

export function GameBoardPlay({ actions }: GameBoardPlayProps) {
  return (
    <>
      {/* TopAppBar */}
      <header className="bg-surface dark:bg-surface text-primary dark:text-primary docked full-width top-0 border-b border-outline-variant flat no shadows flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-unit h-touch-target z-10 shrink-0">
      <div className="font-display-score text-display-score text-primary tracking-tighter">
                  BLOCK_ARCHIVE
              </div>
      <div className="flex items-center gap-gutter">
      <button aria-label="settings" className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors active:scale-95 transition-transform duration-150 p-2" type="button" data-action-id="button-1-1" onClick={actions?.["button-1-1"]}>
      <Settings  data-icon="settings" aria-hidden={true} focusable="false" />
      </button>
      <button aria-label="help_outline" className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors active:scale-95 transition-transform duration-150 p-2" type="button" data-action-id="button-2-2" onClick={actions?.["button-2-2"]}>
      <Circle  data-icon="help_outline" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      {/* Main Game Area */}
      <main className="flex-1 flex flex-col md:flex-row items-center justify-center p-gutter gap-gutter relative z-0 overflow-hidden">
      {/* Left Column: HOLD & Stats (Desktop) */}
      <aside className="hidden md:flex flex-col gap-gutter w-48 shrink-0">
      {/* HOLD Box */}
      <div className="bg-surface-container border border-outline-variant rounded p-unit flex flex-col items-center">
      <div className="font-label-caps text-label-caps text-on-surface-variant uppercase w-full text-center border-b border-outline-variant pb-unit mb-unit">HOLD</div>
      <div className="w-24 h-24 flex items-center justify-center">
      {/* T-Piece in Hold */}
      <div className="grid grid-cols-3 grid-rows-2 gap-[1px]">
      <div className="w-6 h-6"></div>
      <div className="w-6 h-6 t-purple"></div>
      <div className="w-6 h-6"></div>
      <div className="w-6 h-6 t-purple"></div>
      <div className="w-6 h-6 t-purple"></div>
      <div className="w-6 h-6 t-purple"></div>
      </div>
      </div>
      </div>
      {/* Stats Column */}
      <div className="bg-surface-container border border-outline-variant rounded p-unit flex flex-col gap-unit">
      <div className="flex flex-col items-end border-b border-outline-variant pb-unit">
      <span className="font-label-caps text-label-caps text-on-surface-variant">SCORE</span>
      <span className="font-stats-md text-stats-md text-primary">024,590</span>
      </div>
      <div className="flex flex-col items-end border-b border-outline-variant pb-unit">
      <span className="font-label-caps text-label-caps text-on-surface-variant">LEVEL</span>
      <span className="font-stats-md text-stats-md text-primary">12</span>
      </div>
      <div className="flex flex-col items-end">
      <span className="font-label-caps text-label-caps text-on-surface-variant">LINES</span>
      <span className="font-stats-md text-stats-md text-primary">114</span>
      </div>
      </div>
      </aside>
      {/* Center Column: Mobile HUD & Playfield */}
      <section className="flex flex-col items-center gap-gutter w-full max-w-[400px] h-full justify-center">
      {/* Mobile HUD (Top of playfield) */}
      <div className="md:hidden flex justify-between w-full px-unit bg-surface-container border border-outline-variant rounded p-unit">
      <div className="flex flex-col">
      <span className="font-label-caps text-label-caps text-on-surface-variant">SCORE</span>
      <span className="font-stats-md text-stats-md text-primary">024,590</span>
      </div>
      <div className="flex gap-gutter">
      {/* Mobile Hold Indicator */}
      <div className="w-12 h-12 border border-outline-variant flex items-center justify-center">
      <div className="grid grid-cols-3 grid-rows-2 gap-[1px] scale-50">
      <div className="w-4 h-4"></div>
      <div className="w-4 h-4 t-purple"></div>
      <div className="w-4 h-4"></div>
      <div className="w-4 h-4 t-purple"></div>
      <div className="w-4 h-4 t-purple"></div>
      <div className="w-4 h-4 t-purple"></div>
      </div>
      </div>
      {/* Mobile Next Indicator */}
      <div className="w-12 h-12 border border-outline-variant flex items-center justify-center">
      <div className="grid grid-cols-4 grid-rows-1 gap-[1px] scale-50">
      <div className="w-4 h-4 t-cyan"></div>
      <div className="w-4 h-4 t-cyan"></div>
      <div className="w-4 h-4 t-cyan"></div>
      <div className="w-4 h-4 t-cyan"></div>
      </div>
      </div>
      </div>
      </div>
      {/* The Playfield (10x20 grid ratio) */}
      {/* Using absolute positioning for demo purposes to place pieces on the grid */}
      <div className="relative w-full aspect-[1/2] bg-surface border-2 border-outline-variant playfield-grid max-h-[716px] md:max-h-[819px]">
      {/* Placed Blocks (Bottom) */}
      {/* Row 19 (Bottom) */}
      <div className="absolute bottom-0 left-[0%] w-[10%] h-[5%] t-blue"></div>
      <div className="absolute bottom-0 left-[10%] w-[10%] h-[5%] t-blue"></div>
      <div className="absolute bottom-0 left-[20%] w-[10%] h-[5%] t-blue"></div>
      {/* Gap at 30% */}
      <div className="absolute bottom-0 left-[40%] w-[10%] h-[5%] t-yellow"></div>
      <div className="absolute bottom-0 left-[50%] w-[10%] h-[5%] t-yellow"></div>
      <div className="absolute bottom-0 left-[60%] w-[10%] h-[5%] t-red"></div>
      <div className="absolute bottom-0 left-[70%] w-[10%] h-[5%] t-red"></div>
      <div className="absolute bottom-0 left-[80%] w-[10%] h-[5%] t-green"></div>
      <div className="absolute bottom-0 left-[90%] w-[10%] h-[5%] t-green"></div>
      {/* Row 18 */}
      <div className="absolute bottom-[5%] left-[0%] w-[10%] h-[5%] t-blue"></div>
      {/* Gap at 10% */}
      <div className="absolute bottom-[5%] left-[20%] w-[10%] h-[5%] t-orange"></div>
      <div className="absolute bottom-[5%] left-[30%] w-[10%] h-[5%] t-orange"></div>
      <div className="absolute bottom-[5%] left-[40%] w-[10%] h-[5%] t-yellow"></div>
      <div className="absolute bottom-[5%] left-[50%] w-[10%] h-[5%] t-yellow"></div>
      {/* Gap at 60% */}
      <div className="absolute bottom-[5%] left-[70%] w-[10%] h-[5%] t-red"></div>
      <div className="absolute bottom-[5%] left-[80%] w-[10%] h-[5%] t-red"></div>
      <div className="absolute bottom-[5%] left-[90%] w-[10%] h-[5%] t-green"></div>
      {/* Active Piece (Falling S-Piece) */}
      <div className="absolute top-[30%] left-[40%] w-[10%] h-[5%] t-green"></div>
      <div className="absolute top-[30%] left-[50%] w-[10%] h-[5%] t-green"></div>
      <div className="absolute top-[35%] left-[30%] w-[10%] h-[5%] t-green"></div>
      <div className="absolute top-[35%] left-[40%] w-[10%] h-[5%] t-green"></div>
      {/* Ghost Piece (Bottom projection) */}
      <div className="absolute bottom-[10%] left-[40%] w-[10%] h-[5%] t-ghost"></div>
      <div className="absolute bottom-[10%] left-[50%] w-[10%] h-[5%] t-ghost"></div>
      <div className="absolute bottom-[5%] left-[30%] w-[10%] h-[5%] t-ghost"></div>
      <div className="absolute bottom-[5%] left-[40%] w-[10%] h-[5%] t-ghost z-10"></div> {/* overlapping placed block but styled as ghost */}
      </div>
      </section>
      {/* Right Column: NEXT Queue (Desktop) */}
      <aside className="hidden md:flex flex-col gap-gutter w-48 shrink-0">
      <div className="bg-surface-container border border-outline-variant rounded p-unit flex flex-col items-center">
      <div className="font-label-caps text-label-caps text-on-surface-variant uppercase w-full text-center border-b border-outline-variant pb-unit mb-unit">NEXT</div>
      {/* Next 1 (I-Piece) */}
      <div className="w-24 h-16 flex items-center justify-center border-b border-surface-variant mb-2 pb-2">
      <div className="grid grid-cols-4 grid-rows-1 gap-[1px]">
      <div className="w-5 h-5 t-cyan"></div>
      <div className="w-5 h-5 t-cyan"></div>
      <div className="w-5 h-5 t-cyan"></div>
      <div className="w-5 h-5 t-cyan"></div>
      </div>
      </div>
      {/* Next 2 (O-Piece) */}
      <div className="w-24 h-16 flex items-center justify-center border-b border-surface-variant mb-2 pb-2 scale-75">
      <div className="grid grid-cols-2 grid-rows-2 gap-[1px]">
      <div className="w-6 h-6 t-yellow"></div>
      <div className="w-6 h-6 t-yellow"></div>
      <div className="w-6 h-6 t-yellow"></div>
      <div className="w-6 h-6 t-yellow"></div>
      </div>
      </div>
      {/* Next 3 (L-Piece) */}
      <div className="w-24 h-16 flex items-center justify-center scale-75 opacity-70">
      <div className="grid grid-cols-3 grid-rows-2 gap-[1px]">
      <div className="w-5 h-5"></div>
      <div className="w-5 h-5"></div>
      <div className="w-5 h-5 t-orange"></div>
      <div className="w-5 h-5 t-orange"></div>
      <div className="w-5 h-5 t-orange"></div>
      <div className="w-5 h-5 t-orange"></div>
      </div>
      </div>
      </div>
      </aside>
      </main>
      {/* BottomNavBar / Touch Controls (Mobile Only) */}
      <nav className="md:hidden bg-surface-container dark:bg-surface-container text-primary dark:text-primary border-t border-outline-variant flat no shadows fixed bottom-0 left-0 w-full z-50 flex flex-col h-auto pb-safe">
      {/* Action Buttons Row */}
      <div className="flex justify-between items-center px-gutter py-2">
      <button className="w-16 h-16 rounded-full border-2 border-primary text-primary flex items-center justify-center active:bg-primary active:text-on-primary transition-colors" type="button" data-action-id="hold-3" onClick={actions?.["hold-3"]}>
      <span className="font-label-caps text-label-caps">HOLD</span>
      </button>
      <div className="flex gap-4">
      <button aria-label="Rotate Left" className="w-16 h-16 rounded-full border-2 border-primary text-primary flex items-center justify-center active:bg-primary active:text-on-primary transition-colors" type="button" data-action-id="button-4-4" onClick={actions?.["button-4-4"]}>
      <Circle  data-icon="rotate_left" aria-hidden={true} focusable="false" />
      </button>
      <button aria-label="Rotate Right" className="w-16 h-16 rounded-full border-2 border-primary text-primary flex items-center justify-center active:bg-primary active:text-on-primary transition-colors" type="button" data-action-id="button-5-5" onClick={actions?.["button-5-5"]}>
      <RotateCw  data-icon="rotate_right" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      {/* D-Pad Equivalent Row */}
      <div className="flex justify-center items-center gap-4 px-gutter py-2 mb-4">
      <button aria-label="Left" className="w-20 h-20 bg-surface-variant border border-outline rounded flex items-center justify-center active:bg-surface-bright transition-colors" type="button" data-action-id="button-6-6" onClick={actions?.["button-6-6"]}>
      <ArrowLeft  data-icon="arrow_left" className="text-4xl text-on-surface" aria-hidden={true} focusable="false" />
      </button>
      <div className="flex flex-col gap-2">
      <button aria-label="Hard Drop" className="w-20 h-12 bg-surface-variant border border-outline rounded flex items-center justify-center active:bg-surface-bright transition-colors" type="button" data-action-id="button-7-7" onClick={actions?.["button-7-7"]}>
      <Circle  data-icon="keyboard_double_arrow_down" className="text-2xl text-on-surface" aria-hidden={true} focusable="false" />
      </button>
      <button aria-label="Soft Drop" className="w-20 h-16 bg-surface-variant border border-outline rounded flex items-center justify-center active:bg-surface-bright transition-colors" type="button" data-action-id="button-8-8" onClick={actions?.["button-8-8"]}>
      <Circle  data-icon="arrow_drop_down" className="text-3xl text-on-surface" aria-hidden={true} focusable="false" />
      </button>
      </div>
      <button aria-label="Right" className="w-20 h-20 bg-surface-variant border border-outline rounded flex items-center justify-center active:bg-surface-bright transition-colors" type="button" data-action-id="button-9-9" onClick={actions?.["button-9-9"]}>
      <ArrowRight  data-icon="arrow_right" className="text-4xl text-on-surface" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </nav>
      {/* Desktop Bottom NavBar (Semantic Shell - Replaced by Play layout, standard nav suppressed as this is a focused task/game screen) */}
      {/* Suppressed per rules: Task-Focused: Any sub-page... implies a temporary departure from the main navigation flow. Hide the shell to prioritize the Canvas. */}
    </>
  );
}
