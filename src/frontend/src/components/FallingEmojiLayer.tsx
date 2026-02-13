import { useEffect, useRef } from 'react';

const EMOJI_ITEMS = ['❤️', '🌸', '🌹', '💖', '🌼', '🌷', '✨'];
const SPAWN_INTERVAL = 200; // milliseconds between spawns

export default function FallingEmojiLayer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const spawnEmoji = () => {
      const emoji = document.createElement('div');
      emoji.className = 'falling-emoji';
      emoji.textContent = EMOJI_ITEMS[Math.floor(Math.random() * EMOJI_ITEMS.length)];
      
      // Random horizontal position
      emoji.style.left = `${Math.random() * 100}vw`;
      
      // Random animation duration (3-6 seconds)
      const duration = 3 + Math.random() * 3;
      emoji.style.animationDuration = `${duration}s`;
      
      container.appendChild(emoji);

      // Remove element after animation completes
      const removeTimeout = setTimeout(() => {
        if (emoji.parentNode === container) {
          container.removeChild(emoji);
        }
      }, duration * 1000);

      // Store timeout for cleanup
      emoji.dataset.timeoutId = String(removeTimeout);
    };

    // Start spawning emoji
    intervalRef.current = window.setInterval(spawnEmoji, SPAWN_INTERVAL);

    // Cleanup function
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }

      // Clear all remaining emoji and their timeouts
      if (container) {
        const allEmoji = container.querySelectorAll('.falling-emoji');
        allEmoji.forEach((emoji) => {
          const timeoutId = (emoji as HTMLElement).dataset.timeoutId;
          if (timeoutId) {
            clearTimeout(Number(timeoutId));
          }
          if (emoji.parentNode === container) {
            container.removeChild(emoji);
          }
        });
      }
    };
  }, []);

  return <div ref={containerRef} className="falling-emoji-container" />;
}
