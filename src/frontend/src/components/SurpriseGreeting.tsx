import { useState } from 'react';
import FallingEmojiLayer from './FallingEmojiLayer';
import { Button } from '@/components/ui/button';

export default function SurpriseGreeting() {
  const [isRevealed, setIsRevealed] = useState(false);

  const handleReveal = () => {
    setIsRevealed(true);
  };

  return (
    <div className="surprise-container">
      {isRevealed && <FallingEmojiLayer />}
      
      <div className="surprise-card">
        {!isRevealed ? (
          <Button 
            onClick={handleReveal}
            className="surprise-button"
            size="lg"
          >
            Open it ✨
          </Button>
        ) : (
          <div className="surprise-content">
            <h1 className="surprise-title">
              Manfia - 1 year Senior 💖
            </h1>
            <p className="surprise-message">
              I Miss you 🥺🌸
            </p>
          </div>
        )}
      </div>

      <footer className="surprise-footer">
        <p className="footer-text">
          Built with <span className="love-icon">❤️</span> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.hostname : 'surprise-app'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            caffeine.ai
          </a>
        </p>
        <p className="footer-copyright">© {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
