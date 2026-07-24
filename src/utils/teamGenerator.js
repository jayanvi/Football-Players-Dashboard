/**
 * Randomly shuffles an array using the Fisher-Yates algorithm.
 * @param {any[]} array
 * @returns {any[]} new shuffled array
 */
function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Returns 11 randomly selected players from the provided list.
 * @param {Array<{name: string, photo: string, position: string, age: number, citizenship: string, height: number, club: string, rating: number}>} players
 * @returns {Array} 11 randomly selected players
 */
function generateRandomTeam(players) {
  return shuffle(players).slice(0, 11);
}

module.exports = { generateRandomTeam };
