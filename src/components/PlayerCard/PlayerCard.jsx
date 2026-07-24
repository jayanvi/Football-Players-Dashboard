import React from 'react';
import './PlayerCard.scss';

function PlayerCard({ player, onClick, isSelected }) {
  const { name, photo, position, age, citizenship, height, club, rating } = player;

  const ratingColor =
    rating >= 7.5 ? '#24a148' :
    rating >= 7.0 ? '#0f62fe' :
    rating >= 6.5 ? '#f1c21b' :
                    '#da1e28';

  return (
    <div
      className={`player-card${isSelected ? ' player-card--selected' : ''}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick && onClick()}
    >
      <div className="player-card__photo-wrap">
        <img className="player-card__photo" src={photo} alt={name} />
      </div>
      <div className="player-card__body">
        <h3 className="player-card__name">{name}</h3>
        <span className="player-card__club">{club}</span>
        <div className="player-card__details">
          <span className="player-card__tag">{position}</span>
          <span className="player-card__tag">{citizenship}</span>
          <span className="player-card__tag">{age} yrs</span>
          {height && <span className="player-card__tag">{height} cm</span>}
        </div>
        {rating && (
          <div className="player-card__rating" style={{ color: ratingColor }}>
            <span className="player-card__rating-label">Rating</span>
            <span className="player-card__rating-value">{rating.toFixed(2)}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default PlayerCard;
