// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Controls & Help
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { ArrowLeft, Circle, Gavel, MousePointerClick } from "lucide-react";


export type ControlsHelpActionId = "button-1-1";

export interface ControlsHelpProps {
  actions?: Partial<Record<ControlsHelpActionId, () => void>>;
}

export function ControlsHelp({ actions }: ControlsHelpProps) {
  return (
    <>
      {/* TopAppBar */}
      <header className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-unit h-touch-target bg-surface dark:bg-surface border-b border-outline-variant flat no shadows docked full-width top-0 z-50">
      <div className="flex items-center gap-4">
      <button aria-label="Back" className="text-primary dark:text-primary hover:text-primary-fixed-dim transition-colors active:scale-95 transition-transform duration-150 flex items-center justify-center w-touch-target h-touch-target" type="button" data-action-id="button-1-1" onClick={actions?.["button-1-1"]}>
      <ArrowLeft  data-icon="arrow_back" aria-hidden={true} focusable="false" />
      </button>
      <div className="font-display-score text-display-score text-primary tracking-tighter">BLOCK_ARCHIVE</div>
      </div>
      <div className="flex items-center gap-2">
      {/* Trailing actions suppressed for sub-page */}
      </div>
      </header>
      {/* Main Content Canvas */}
      <main className="flex-grow flex flex-col items-center p-margin-mobile md:p-margin-desktop gap-8 max-w-5xl mx-auto w-full">
      {/* Header */}
      <div className="text-center mb-4">
      <h1 className="font-headline-lg text-headline-lg text-primary mb-2">Controls &amp; Rules</h1>
      <p className="font-body-md text-body-md text-on-surface-variant">Master the mechanics of BLOCK_ARCHIVE.</p>
      </div>
      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      {/* KEYBOARD Card */}
      <section className="bg-surface-container rounded-DEFAULT border border-outline-variant p-6 flex flex-col gap-6">
      <div className="flex items-center gap-3 border-b border-outline-variant pb-3">
      <Circle  data-icon="keyboard" className="text-primary" aria-hidden={true} focusable="false" />
      <h2 className="font-label-caps text-label-caps text-on-surface">KEYBOARD</h2>
      </div>
      <ul className="flex flex-col gap-4">
      <li className="flex justify-between items-center">
      <div className="font-body-md text-body-md text-on-surface-variant">Move Left/Right</div>
      <div className="flex gap-2">
      <span className="inline-flex items-center justify-center w-8 h-8 border border-outline-variant rounded-DEFAULT bg-surface font-stats-md text-stats-md text-primary">←</span>
      <span className="inline-flex items-center justify-center w-8 h-8 border border-outline-variant rounded-DEFAULT bg-surface font-stats-md text-stats-md text-primary">→</span>
      </div>
      </li>
      <li className="flex justify-between items-center">
      <div className="font-body-md text-body-md text-on-surface-variant">Soft Drop</div>
      <div className="flex gap-2">
      <span className="inline-flex items-center justify-center w-8 h-8 border border-outline-variant rounded-DEFAULT bg-surface font-stats-md text-stats-md text-primary">↓</span>
      </div>
      </li>
      <li className="flex justify-between items-center">
      <div className="font-body-md text-body-md text-on-surface-variant">Rotate Left/Right</div>
      <div className="flex gap-2">
      <span className="inline-flex items-center justify-center w-8 h-8 border border-outline-variant rounded-DEFAULT bg-surface font-stats-md text-stats-md text-primary">Z</span>
      <span className="inline-flex items-center justify-center w-8 h-8 border border-outline-variant rounded-DEFAULT bg-surface font-stats-md text-stats-md text-primary">↑</span>
      </div>
      </li>
      <li className="flex justify-between items-center">
      <div className="font-body-md text-body-md text-on-surface-variant">Hard Drop</div>
      <div className="flex gap-2">
      <span className="inline-flex items-center justify-center px-4 h-8 border border-outline-variant rounded-DEFAULT bg-surface font-stats-md text-stats-md text-primary">SPACE</span>
      </div>
      </li>
      <li className="flex justify-between items-center">
      <div className="font-body-md text-body-md text-on-surface-variant">Hold Piece</div>
      <div className="flex gap-2">
      <span className="inline-flex items-center justify-center w-8 h-8 border border-outline-variant rounded-DEFAULT bg-surface font-stats-md text-stats-md text-primary">C</span>
      </div>
      </li>
      <li className="flex justify-between items-center">
      <div className="font-body-md text-body-md text-on-surface-variant">Pause Game</div>
      <div className="flex gap-2">
      <span className="inline-flex items-center justify-center w-8 h-8 border border-outline-variant rounded-DEFAULT bg-surface font-stats-md text-stats-md text-primary">P</span>
      </div>
      </li>
      </ul>
      </section>
      {/* TOUCH Card */}
      <section className="bg-surface-container rounded-DEFAULT border border-outline-variant p-6 flex flex-col gap-6">
      <div className="flex items-center gap-3 border-b border-outline-variant pb-3">
      <MousePointerClick  data-icon="touch_app" className="text-primary" aria-hidden={true} focusable="false" />
      <h2 className="font-label-caps text-label-caps text-on-surface">TOUCH</h2>
      </div>
      <div className="flex-grow flex items-center justify-center relative p-4 bg-surface rounded-DEFAULT border border-outline-variant overflow-hidden min-h-[250px]">
      {/* Abstract representation of touch controls on a screen */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(theme('colors.outline-variant')_1px,transparent_1px),linear-gradient(90deg,theme('colors.outline-variant')_1px,transparent_1px)] bg-[size:20px_20px]"></div>
      <div className="relative w-full max-w-[280px] aspect-[1/2] border-2 border-outline-variant rounded-xl flex flex-col justify-end p-4">
      {/* Left side controls */}
      <div className="absolute bottom-4 left-2 flex gap-1">
      <div className="w-10 h-10 border border-primary/50 bg-primary/10 rounded-full flex items-center justify-center text-primary">←</div>
      <div className="w-10 h-10 border border-primary/50 bg-primary/10 rounded-full flex items-center justify-center text-primary">↓</div>
      <div className="w-10 h-10 border border-primary/50 bg-primary/10 rounded-full flex items-center justify-center text-primary">→</div>
      </div>
      {/* Right side controls */}
      <div className="absolute bottom-4 right-2 flex gap-1">
      <div className="w-10 h-10 border border-primary/50 bg-primary/10 rounded-full flex items-center justify-center text-primary">Z</div>
      <div className="w-10 h-10 border border-primary/50 bg-primary/10 rounded-full flex items-center justify-center text-primary">↑</div>
      </div>
      {/* Top controls */}
      <div className="absolute top-4 left-2 w-10 h-10 border border-tertiary/50 bg-tertiary/10 rounded-DEFAULT flex items-center justify-center text-tertiary font-label-caps text-[10px]">HOLD</div>
      </div>
      </div>
      </section>
      {/* RULES Card (Spans full width on desktop) */}
      <section className="bg-surface-container rounded-DEFAULT border border-outline-variant p-6 flex flex-col gap-4 md:col-span-2">
      <div className="flex items-center gap-3 border-b border-outline-variant pb-3">
      <Gavel  data-icon="gavel" className="text-primary" aria-hidden={true} focusable="false" />
      <h2 className="font-label-caps text-label-caps text-on-surface">RULES OF ENGAGEMENT</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
      <div className="flex items-start gap-3 p-4 bg-surface rounded-DEFAULT border border-outline-variant">
      <Circle  data-icon="layers" className="text-tertiary-fixed-dim" aria-hidden={true} focusable="false" />
      <div>
      <div className="font-stats-md text-stats-md text-on-surface mb-1">Clear 10 lines to level up</div>
      <div className="font-body-md text-body-md text-on-surface-variant text-sm">Fill a complete row with blocks to clear it. Clearing multiple lines at once yields higher scores.</div>
      </div>
      </div>
      <div className="flex items-start gap-3 p-4 bg-surface rounded-DEFAULT border border-outline-variant">
      <Circle  data-icon="speed" className="text-error" aria-hidden={true} focusable="false" />
      <div>
      <div className="font-stats-md text-stats-md text-on-surface mb-1">Speed increases with level</div>
      <div className="font-body-md text-body-md text-on-surface-variant text-sm">As you progress, the natural fall speed of the blocks will increase. Adapt quickly to survive.</div>
      </div>
      </div>
      </div>
      </section>
      </div>
      </main>
      {/* BottomNavBar suppressed due to sub-page context (Controls Help) */}
    </>
  );
}
