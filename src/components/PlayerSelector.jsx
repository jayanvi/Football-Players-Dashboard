import React, { useState, useMemo } from 'react';
import players from '../data/players.json';
import PlayerCard from './PlayerCard/PlayerCard';
import PlayerDetail from './PlayerDetail/PlayerDetail';
import './PlayerSelector.scss';

const ALL = 'All';

function PlayerSelector() {
  const [search, setSearch]             = useState('');
  const [position, setPosition]         = useState(ALL);
  const [club, setClub]                 = useState(ALL);
  const [sortBy, setSortBy]             = useState('rating');
  const [selectedPlayer, setSelected]   = useState(null);

  // Derive unique filter options from data
  const positions = useMemo(() => [ALL, ...new Set(players.map(p => p.position).filter(Boolean).sort())], []);
  const clubs     = useMemo(() => [ALL, ...new Set(players.map(p => p.club).filter(Boolean).sort())], []);

  const filtered = useMemo(() => {
    let list = players;

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q));
    }
    if (position !== ALL) list = list.filter(p => p.position === position);
    if (club !== ALL)     list = list.filter(p => p.club === club);

    list = [...list].sort((a, b) => {
      if (sortBy === 'rating') return (b.rating ?? 0) - (a.rating ?? 0);
      if (sortBy === 'age')    return a.age - b.age;
      if (sortBy === 'name')   return a.name.localeCompare(b.name);
      return 0;
    });

    return list;
  }, [search, position, club, sortBy]);

  const handleSelect = (player) => {
    setSelected(prev => prev && prev.name === player.name ? null : player);
  };

  return (
    <div className="player-selector">
      {/* Controls */}
      <div className="player-selector__controls">
        <input
          className="player-selector__search"
          type="text"
          placeholder="Search player name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          className="player-selector__select"
          value={position}
          onChange={e => setPosition(e.target.value)}
        >
          {positions.map(p => (
            <option key={p} value={p}>{p === ALL ? 'All Positions' : p}</option>
          ))}
        </select>

        <select
          className="player-selector__select"
          value={club}
          onChange={e => setClub(e.target.value)}
        >
          {clubs.map(c => (
            <option key={c} value={c}>{c === ALL ? 'All Clubs' : c}</option>
          ))}
        </select>

        <select
          className="player-selector__select"
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
        >
          <option value="rating">Sort: Rating</option>
          <option value="name">Sort: Name</option>
          <option value="age">Sort: Age</option>
        </select>

        <span className="player-selector__count">{filtered.length} players</span>
      </div>

      {/* Detail card — shown when a player is selected */}
      {selectedPlayer && (
        <PlayerDetail
          player={selectedPlayer}
          onClose={() => setSelected(null)}
        />
      )}

      {/* Grid */}
      {filtered.length === 0 ? (
        <p className="player-selector__empty">No players match your search.</p>
      ) : (
        <div className="player-selector__grid">
          {filtered.map(player => (
            <PlayerCard
              key={player.name}
              player={player}
              onClick={() => handleSelect(player)}
              isSelected={selectedPlayer && selectedPlayer.name === player.name}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default PlayerSelector;
