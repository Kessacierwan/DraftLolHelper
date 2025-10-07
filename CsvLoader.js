document.addEventListener('DOMContentLoaded', async () => {
  // Ex: URL de l’API tiers, remplacer par un endpoint réel
  const apiUrl = 'https://api.leagueoflegends.com/path/to/champion-data';
  const response = await fetch(apiUrl, { headers: { 'X-Riot-Token': 'RGAPI-f4a29e61-87f2-45cd-8f9b-500e47f2ec1a' }});
  const champions = await response.json();


  // Transformation des données reçues
  const winrates = {};
  champions.forEach(row => {
    const champ = row.Name || row.Champion;
    const winrate = row.WinRate;
    const apiChampName = championNameMapping[champ] || champ;
    if (!winrates[apiChampName] || winrate > winrates[apiChampName]) {
      winrates[apiChampName] = winrate; 
    }
  });

  displayChampionsWithWinrate(winrates);
});
