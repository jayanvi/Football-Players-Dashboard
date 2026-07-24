import React from 'react';
import './PlayerDetail.scss';

const val = (v) => (v !== null && v !== undefined && v !== '') ? v : '—';

function buildSummary({ name, position, age, citizenship, club, rating }) {
  const parts = [];

  // Opening: name + position
  if (name && position) {
    parts.push(`${name} is a ${position.toLowerCase()}.`);
  } else if (name) {
    parts.push(`${name} is a professional footballer.`);
  }

  // Age and nationality
  if (age && citizenship) {
    parts.push(`${age} years old and a ${citizenship} national.`);
  } else if (age) {
    parts.push(`${age} years old.`);
  } else if (citizenship) {
    parts.push(`${citizenship} national.`);
  }

  // Club
  if (club) {
    parts.push(`Currently playing for ${club}.`);
  }

  // Form rating
  if (rating !== null && rating !== undefined) {
    const formDesc =
      rating >= 8.0 ? 'in strong form' :
      rating >= 6.0 ? 'showing consistent form' :
                      'building form';
    parts.push(`${name ? name.split(' ')[0] : 'The player'} is ${formDesc} with a rating of ${rating.toFixed(1)} / 10.`);
  }

  parts.push('This profile is based on the available dataset only.');

  return parts.join(' ');
}

function PlayerDetail({ player, onClose }) {
  const { name, photo, position, age, citizenship, height, club, rating } = player;

  const summary = buildSummary({ name, position, age, citizenship, club, rating });

  const ratingColor =
    rating >= 7.5 ? '#24a148' :
    rating >= 7.0 ? '#0f62fe' :
    rating >= 6.5 ? '#f1c21b' :
                    '#da1e28';

  const stats = [
    { label: 'Position',    value: val(position) },
    { label: 'Age',         value: val(age) },
    { label: 'Nationality', value: val(citizenship) },
    { label: 'Club',        value: val(club) },
    { label: 'Height',      value: height ? `${height} cm` : '—' },
    { label: 'Form Rating', value: rating ? `${rating.toFixed(1)} / 10` : '—', color: rating ? ratingColor : undefined },
  ];

  return (
    <div className="player-detail">
      <button className="player-detail__close" onClick={onClose} aria-label="Close">✕</button>

      <div className="player-detail__header">
        {photo && (
          <img className="player-detail__photo" src={photo} alt={name} />
        )}
        <h2 className="player-detail__name">{name}</h2>
        <span className="player-detail__club">{val(club)}</span>
      </div>

      <div className="player-detail__stats">
        {stats.map(({ label, value, color }) => (
          <div className="player-detail__stat-row" key={label}>
            <span className="player-detail__stat-label">{label}</span>
            <span
              className="player-detail__stat-value"
              style={color ? { color, fontWeight: 700 } : undefined}
            >
              {value}
            </span>
          </div>
        ))}
      </div>

      {/* Grounded summary */}
      <div className="player-detail__wiki">
        <span className="player-detail__wiki-label">Player Summary</span>
        <p className="player-detail__wiki-text">{summary}</p>
        <span className="player-detail__wiki-source">This summary is based only on the loaded dataset.</span>
      </div>
    </div>
  );
}

export default PlayerDetail;
