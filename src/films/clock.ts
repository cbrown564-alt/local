// Scroll supplies a destination in seconds. Only the latest destination matters.
// Never repay time spent decoding a frame or waiting in a background tab.
export function filmClock(video: HTMLVideoElement, present: (seconds: number) => void) {
  let current = 0, goal = 0, previous = 0, frame = 0;
  function cancel() {
    cancelAnimationFrame(frame);
    frame = 0;
  }
  function jump(seconds: number) {
    cancel();
    current = goal = seconds;
    present(current);
  }
  function tick(now: number) {
    frame = 0;
    if (video.error) return;
    const elapsed = Math.min(.05, Math.max(0, now - previous) / 1000);
    if (!video.seeking && video.readyState >= 2) {
      previous = now;
      const remaining = goal - current;
      current = Math.abs(remaining) <= elapsed ? goal : current + Math.sign(remaining) * elapsed;
      present(current);
    }
    if (current !== goal) frame = requestAnimationFrame(tick);
  }
  function follow(seconds: number) {
    goal = seconds;
    if (frame || current === goal) return;
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  }
  return {follow, jump, cancel};
}
