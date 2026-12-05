/*
 * Cutting a card into tiles is the only heavy step (each tile is a copy of the card), so it is
 * queued for the whole page: one tile per idle moment, for whichever waiting card is closest to
 * the screen, and the next waits until that one has landed. That keeps every frame short even
 * when a dozen cards arrive at once.
 */

/** Run `fn` when the browser is idle (or after `timeout` ms at the latest). */
function whenIdle(fn: () => void, timeout: number) {
  // Safari has no requestIdleCallback; a short timeout does the same job there.
  if (typeof (window as { requestIdleCallback?: unknown }).requestIdleCallback === "function") {
    window.requestIdleCallback(fn, { timeout });
  } else {
    window.setTimeout(fn, 40);
  }
}

type CutJob = { run: () => void; distance: () => number };
const queue = new Set<CutJob>();
let cutting = false;

function pump() {
  if (cutting || queue.size === 0) return;
  cutting = true;
  whenIdle(() => {
    let next: CutJob | null = null;
    let nearest = Infinity;
    for (const job of queue) {
      const d = job.distance();
      if (d < nearest) {
        nearest = d;
        next = job;
      }
    }
    if (!next) {
      cutting = false;
      return;
    }
    queue.delete(next);
    next.run();
  }, 200);
}

/** Queue a cut. `distance` ranks it (smallest goes first). Returns a cancel function. */
export function requestCut(run: () => void, distance: () => number) {
  const job = { run, distance };
  queue.add(job);
  pump();
  return () => {
    queue.delete(job);
  };
}

/** Call once the cut a job started has reached the page, to let the next one go. */
export function cutLanded() {
  cutting = false;
  pump();
}
