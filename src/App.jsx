import React, { useState } from 'react';
import {
  Header,
  HeaderName,
  HeaderNavigation,
  HeaderMenuItem,
  SkipToContent,
} from '@carbon/react';
import PlayerSelector from './components/PlayerSelector';
import FormationBoard from './components/FormationBoard/FormationBoard';
import allPlayers from './data/players.json';
import { generateRandomTeam } from './utils/teamGenerator';
import './App.scss';

const PAGES = { BROWSER: 'browser', FORMATION: 'formation' };

function App() {
  const [page, setPage] = useState(PAGES.BROWSER);
  const [team, setTeam] = useState([]);

  return (
    <div className="app">
      <Header aria-label="Player Dashboard">
        <SkipToContent />
        <HeaderName href="#" prefix="">
          Player Dashboard
        </HeaderName>
        <HeaderNavigation aria-label="Main navigation">
          <HeaderMenuItem
            isActive={page === PAGES.BROWSER}
            onClick={() => setPage(PAGES.BROWSER)}
          >
            Player Browser
          </HeaderMenuItem>
          <HeaderMenuItem
            isActive={page === PAGES.FORMATION}
            onClick={() => setPage(PAGES.FORMATION)}
          >
            Team Formation
          </HeaderMenuItem>
        </HeaderNavigation>
      </Header>

      <main className="app-main">

        {/* ── Player Browser page ── */}
        {page === PAGES.BROWSER && (
          <section className="app-section">
            <PlayerSelector />
          </section>
        )}

        {/* ── Team Formation page ── */}
        {page === PAGES.FORMATION && (
          <section className="app-section">
            <div className="app-section__top">
              <h2 className="app-section__title">Team Formation Visualizer</h2>
              <button
                className="app-gen-btn"
                onClick={() => setTeam(generateRandomTeam(allPlayers))}
              >
                Generate Random Team
              </button>
            </div>
            <div className="app-formation-wrap">
              <FormationBoard players={team} />
            </div>
          </section>
        )}

      </main>
    </div>
  );
}

export default App;
