# Specification

## Summary
**Goal:** Build a single-page surprise greeting screen with a romantic pastel theme where a user clicks “Open it” to reveal a title/message and trigger a falling-emoji animation.

**Planned changes:**
- Create a full-viewport page with a soft pink/rose gradient background and a centered translucent card.
- Show only an “Open it ✨” button on initial load; on click, hide the button and reveal the title and message with a smooth fade/slide-in.
- Implement a falling-emoji layer that spawns hearts/flowers/sparkles at random x-positions near the top, animates them falling/rotating/fading, and removes each element after completion.
- Ensure timers/intervals start only after the button is clicked and are cleaned up on unmount/remount to avoid duplicated intervals and excess CPU usage.
- Style the primary button with a warm rose/red palette plus hover feedback and a gentle pulse effect; keep typography modern and legible.

**User-visible outcome:** The user sees a centered “Open it ✨” button on a romantic pink background; after clicking, the greeting text appears with a smooth animation and emoji continuously fall across the screen without performance degradation over time.
