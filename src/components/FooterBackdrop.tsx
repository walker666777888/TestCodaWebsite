"use client";

import { SatinDrift } from "./footer-backdrops/SatinDrift";
import { MoireFoil } from "./footer-backdrops/MoireFoil";
import { QuietLight } from "./footer-backdrops/QuietLight";
import { HorizonGlow } from "./footer-backdrops/HorizonGlow";
import { StationPop } from "./footer-backdrops/StationPop";
import { GlassRibbons } from "./footer-backdrops/GlassRibbons";

/**
 * The footer's ground. Pick a saved look by name:
 *   "satin-drift":   liquid silk in the six line colours
 *   "moire-foil":    interfering hairline rings that split into holographic foil
 *   "quiet-light":   calm & minimal: one soft breathing light
 *   "horizon-glow":  dark & cinematic: a light source below the horizon with slow rays
 *   "station-pop":   playful: gooey line-coloured blobs that follow the pointer
 *   "glass-ribbons": 3D: glossy ribbons in the line colours
 */
type Backdrop = "satin-drift" | "moire-foil" | "quiet-light" | "horizon-glow" | "station-pop" | "glass-ribbons";
const BACKDROP = "satin-drift" as Backdrop;

const looks: Record<Backdrop, () => React.JSX.Element> = {
  "satin-drift": SatinDrift,
  "moire-foil": MoireFoil,
  "quiet-light": QuietLight,
  "horizon-glow": HorizonGlow,
  "station-pop": StationPop,
  "glass-ribbons": GlassRibbons,
};

export function FooterBackdrop() {
  const Look = looks[BACKDROP];
  return <Look />;
}
