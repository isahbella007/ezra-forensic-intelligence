"use client";

import { useEffect } from "react";

/**
 * Lets the visitor discover the ledger: a soft circle of light follows the mouse
 * across the hero and reveals whatever lies in the dark under it. Writes
 * --mx, --my and --mr on the hero; sets data-lit the first time the light
 * reaches the ledger, which starts the examiner's marks. Mouse only: on touch
 * screens the hero stays clean.
 */
export default function DeskLight({ target }: { target: string }) {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(target);
    if (!hero || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const RADIUS = 290;
    const pos = { x: 0, y: 0 };
    const aim = { x: 0, y: 0 };
    let r = 0;
    let rAim = 0;
    let frame = 0;
    let placed = false;

    const paint = () => {
      hero.style.setProperty("--mx", `${pos.x.toFixed(1)}px`);
      hero.style.setProperty("--my", `${pos.y.toFixed(1)}px`);
      hero.style.setProperty("--mr", `${r.toFixed(1)}px`);
    };

    const tick = () => {
      pos.x += (aim.x - pos.x) * 0.16;
      pos.y += (aim.y - pos.y) * 0.16;
      r += (rAim - r) * 0.1;
      paint();
      const settled =
        Math.abs(aim.x - pos.x) < 0.5 && Math.abs(aim.y - pos.y) < 0.5 && Math.abs(rAim - r) < 0.5;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = hero.getBoundingClientRect();
      aim.x = e.clientX - box.left;
      aim.y = e.clientY - box.top;
      if (!placed) {
        pos.x = aim.x;
        pos.y = aim.y;
        placed = true;
      }
      rAim = RADIUS;
      // The ledger lives in the right half: the marks start once it is first found.
      if (!hero.dataset.lit && aim.x > box.width * 0.5 && aim.y < box.height * 0.75) {
        hero.dataset.lit = "true";
      }
      wake();
    };
    const onLeave = () => {
      rAim = 0;
      wake();
    };

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, [target]);

  return null;
}
