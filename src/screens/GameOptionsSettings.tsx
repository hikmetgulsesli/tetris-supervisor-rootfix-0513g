// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Game Options (Settings)
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { ArrowLeft, Circle } from "lucide-react";


export type GameOptionsSettingsActionId = "back-1" | "1-2" | "5-3" | "10-4" | "15-5" | "standard-6" | "alternative-7";

export interface GameOptionsSettingsProps {
  actions?: Partial<Record<GameOptionsSettingsActionId, () => void>>;
}

export function GameOptionsSettings({ actions }: GameOptionsSettingsProps) {
  return (
    <>
      {/* TopAppBar Container */}
      <header className="bg-surface dark:bg-surface text-primary dark:text-primary border-b border-outline-variant flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-unit h-touch-target fixed top-0 z-50">
      {/* Back Button replacing brand for settings context */}
      <button className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors active:scale-95 transition-transform duration-150 flex items-center gap-2" type="button" data-action-id="back-1" onClick={actions?.["back-1"]}>
      <ArrowLeft  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">BACK</span>
      </button>
      <div className="font-headline-lg text-headline-lg font-bold">
                  SETTINGS
              </div>
      {/* Trailing Actions (Empty placeholder to balance flex) */}
      <div className="w-20"></div>
      </header>
      {/* Main Canvas */}
      <main className="w-full max-w-2xl px-margin-mobile md:px-margin-desktop pt-24 pb-32 flex flex-col gap-6">
      {/* Settings Panel */}
      <div className="bg-surface-container border border-surface-variant rounded-lg p-6 flex flex-col gap-8 shadow-sm">
      {/* Audio Section Header */}
      <div className="border-b border-outline-variant pb-2">
      <h2 className="font-stats-md text-stats-md text-primary">AUDIO</h2>
      </div>
      {/* Sound Effects Toggle */}
      <div className="flex items-center justify-between group">
      <div className="flex flex-col gap-1">
      <span className="font-body-md text-body-md text-on-surface">SOUND EFFECTS</span>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Enable block drop and clear sounds</span>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
      <input checked={true} className="sr-only peer arcade-toggle" type="checkbox" value="" />
      <div className="w-11 h-6 bg-surface-variant border-2 border-outline-variant rounded-full peer peer-focus:ring-2 peer-focus:ring-primary-container transition-colors duration-200">
      <div className="w-4 h-4 bg-on-surface rounded-full mt-0.5 ml-0.5 transition-colors duration-200"></div>
      </div>
      </label>
      </div>
      {/* Music Volume Slider */}
      <div className="flex flex-col gap-3 group">
      <div className="flex justify-between items-end">
      <div className="flex flex-col gap-1">
      <span className="font-body-md text-body-md text-on-surface">MUSIC</span>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Adjust background track volume</span>
      </div>
      <span className="font-stats-md text-stats-md text-primary">80%</span>
      </div>
      <div className="w-full h-touch-target flex items-center">
      <input className="w-full focus:ring-2 focus:ring-primary-container focus:ring-offset-2 focus:ring-offset-background rounded" max="100" min="0" type="range" value="80" />
      </div>
      </div>
      {/* Gameplay Section Header */}
      <div className="border-b border-outline-variant pb-2 mt-4">
      <h2 className="font-stats-md text-stats-md text-primary">GAMEPLAY</h2>
      </div>
      {/* Ghost Piece Toggle */}
      <div className="flex items-center justify-between group">
      <div className="flex flex-col gap-1">
      <span className="font-body-md text-body-md text-on-surface">GHOST PIECE</span>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Show landing position outline</span>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
      <input checked={true} className="sr-only peer arcade-toggle" type="checkbox" value="" />
      <div className="w-11 h-6 bg-surface-variant border-2 border-outline-variant rounded-full peer peer-focus:ring-2 peer-focus:ring-primary-container transition-colors duration-200">
      <div className="w-4 h-4 bg-on-surface rounded-full mt-0.5 ml-0.5 transition-colors duration-200"></div>
      </div>
      </label>
      </div>
      {/* Starting Level Selector */}
      <div className="flex flex-col gap-3 group">
      <div className="flex flex-col gap-1">
      <span className="font-body-md text-body-md text-on-surface">STARTING LEVEL</span>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Higher levels increase initial drop speed</span>
      </div>
      <div className="flex gap-2 flex-wrap">
      <button className="w-12 h-12 flex items-center justify-center border border-primary bg-primary text-background font-stats-md text-stats-md rounded focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="1-2" onClick={actions?.["1-2"]}>1</button>
      <button className="w-12 h-12 flex items-center justify-center border border-outline-variant bg-transparent text-on-surface hover:border-primary hover:text-primary transition-colors font-stats-md text-stats-md rounded focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="5-3" onClick={actions?.["5-3"]}>5</button>
      <button className="w-12 h-12 flex items-center justify-center border border-outline-variant bg-transparent text-on-surface hover:border-primary hover:text-primary transition-colors font-stats-md text-stats-md rounded focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="10-4" onClick={actions?.["10-4"]}>10</button>
      <button className="w-12 h-12 flex items-center justify-center border border-outline-variant bg-transparent text-on-surface hover:border-primary hover:text-primary transition-colors font-stats-md text-stats-md rounded focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="15-5" onClick={actions?.["15-5"]}>15</button>
      </div>
      </div>
      {/* Controls Layout Selector */}
      <div className="flex flex-col gap-3 group">
      <div className="flex flex-col gap-1">
      <span className="font-body-md text-body-md text-on-surface">CONTROLS LAYOUT</span>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Select on-screen button positioning</span>
      </div>
      <div className="grid grid-cols-2 gap-4">
      <button className="p-4 border border-primary bg-surface-variant text-primary rounded flex flex-col items-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="standard-6" onClick={actions?.["standard-6"]}>
      <Circle  style={{fontVariationSettings: "'FILL' 0"}} className="text-3xl" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">STANDARD</span>
      </button>
      <button className="p-4 border border-outline-variant bg-transparent text-on-surface-variant hover:border-primary hover:text-primary transition-colors rounded flex flex-col items-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="alternative-7" onClick={actions?.["alternative-7"]}>
      <Circle  style={{fontVariationSettings: "'FILL' 0"}} className="text-3xl" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">ALTERNATIVE</span>
      </button>
      </div>
      </div>
      </div>
      </main>
      {/* BottomNavBar Suppressed based on semantic rule for Settings pages */}
    </>
  );
}
