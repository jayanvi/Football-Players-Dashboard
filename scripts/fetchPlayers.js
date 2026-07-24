require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const fs = require('fs');
const path = require('path');

const API_KEY = process.env.REACT_APP_API_FOOTBALL_KEY;
const BASE_URL = 'https://v3.football.api-sports.io';
const SEASON = 2023;
const PREMIER_LEAGUE_ID = 39;

// Top Premier League teams with their API-Football team IDs
const TEAMS = [
  { id: 50,  name: 'Manchester City' },
  { id: 33,  name: 'Manchester United' },
  { id: 40,  name: 'Liverpool' },
  { id: 42,  name: 'Arsenal' },
  { id: 49,  name: 'Chelsea' },
  { id: 47,  name: 'Tottenham' },
];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchTeamPlayers(team) {
  const url = `${BASE_URL}/players?team=${team.id}&season=${SEASON}`;

  const response = await fetch(url, {
    headers: { 'x-apisports-key': API_KEY },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for team ${team.name}`);
  }

  const json = await response.json();

  if (json.errors && Object.keys(json.errors).length > 0) {
    throw new Error(`API error for team ${team.name}: ${JSON.stringify(json.errors)}`);
  }

  return json.response ?? [];
}

function extractPlayer(entry) {
  const { player, statistics } = entry;

  if (!statistics || statistics.length === 0) return null;

  // Filter for Premier League stats only
  const plStats = statistics.find((s) => s.league && s.league.id === PREMIER_LEAGUE_ID);
  if (!plStats) return null;

  const rating = plStats.games && plStats.games.rating
    ? parseFloat(plStats.games.rating)
    : null;

  return {
    name:        player.name,
    photo:       player.photo,
    position:    plStats.games ? plStats.games.position : null,
    age:         player.age,
    citizenship: player.nationality,
    height:      player.height ? parseInt(player.height.replace(/\D/g, ''), 10) : null,
    club:        plStats.team ? plStats.team.name : null,
    rating,
  };
}

async function main() {
  if (!API_KEY) {
    console.error('❌  REACT_APP_API_FOOTBALL_KEY is not set in .env');
    process.exit(1);
  }

  // Ensure output directory exists
  const dataDir = path.resolve(__dirname, '../src/data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
    console.log('📁  Created directory src/data');
  }

  const allPlayers = [];

  for (const team of TEAMS) {
    console.log(`⏳  Fetching players for ${team.name} (id ${team.id})...`);
    try {
      const entries = await fetchTeamPlayers(team);
      const players = entries.map(extractPlayer).filter(Boolean);
      console.log(`   ✅  ${players.length} Premier League players found`);
      allPlayers.push(...players);
    } catch (err) {
      console.error(`   ❌  Failed to fetch ${team.name}: ${err.message}`);
    }

    await delay(500);
  }

  console.log(`\n📊  Total players fetched (with duplicates): ${allPlayers.length}`);

  // Remove duplicates by player name
  const seen = new Set();
  const unique = allPlayers.filter((p) => {
    if (seen.has(p.name)) return false;
    seen.add(p.name);
    return true;
  });

  console.log(`🔄  After removing duplicates: ${unique.length} players`);

  const outFile = path.resolve(dataDir, 'players.json');
  fs.writeFileSync(outFile, JSON.stringify(unique, null, 2), 'utf8');

  console.log(`\n✅  Saved ${unique.length} players to src/data/players.json`);
}

main().catch((err) => {
  console.error('❌  Unexpected error:', err.message);
  process.exit(1);
});
