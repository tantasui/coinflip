import React from 'react';
import './CoinAnimation.css';

interface CoinAnimationProps {
  isFlipping: boolean;
  result?: boolean | null;
}

export function CoinAnimation({ isFlipping, result }: CoinAnimationProps) {
  return (
    <div className="coin-container">
      <div 
        className={`coin ${
          isFlipping ? 'flipping' : result !== null ? (result ? 'heads' : 'tails') : ''
        }`}
      >
        <div className="coin-side heads">
          <div className="coin-face">
            <div className="coin-inner">
              <span className="coin-text">WIN</span>
            </div>
          </div>
        </div>
        <div className="coin-side tails">
          <div className="coin-face">
            <div className="coin-inner">
              <span className="coin-text">LOSE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}