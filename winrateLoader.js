    // WinratesLoader.js intégré
    let championStats = null;
    let originalOrder = [];

    // Charger les données de winrates au démarrage
    async function loadChampionStats() {
        try {
            const response = await fetch('champion_data.json');
            championStats = await response.json();
            console.log(`Données chargées: ${Object.keys(championStats.champions).length} champions`);
            console.log(`Généré le: ${championStats.generated_at}`);
            
            // Mettre à jour le statut
            const statusEl = document.getElementById('stats-status');
            if (statusEl) {
                statusEl.textContent = 'Stats chargées !';
                statusEl.style.color = '#4CAF50';
            }
            
            // Relancer l'affichage des champions si ils sont déjà chargés
            if (document.querySelectorAll('.champion-icon').length > 0) {
                enhanceAllChampions();
            }
        } catch (error) {
            console.error('Erreur lors du chargement des winrates:', error);
            const statusEl = document.getElementById('stats-status');
            if (statusEl) {
                statusEl.textContent = 'Erreur de chargement';
                statusEl.style.color = '#ff4444';
            }
        }
    }

    // Obtenir les stats d'un champion par nom
    function getChampionStats(championName) {
        if (!championStats) return null;
        
        // Recherche par nom d'affichage
        for (const [apiName, data] of Object.entries(championStats.champions)) {
            if (data.name.toLowerCase() === championName.toLowerCase()) {
                return data;
            }
        }
        
        // Recherche par nom API (minuscules)
        const apiName = championName.toLowerCase().replace(/[^a-z]/g, '');
        return championStats.champions[apiName] || null;
    }

    // Créer l'affichage des stats pour un champion
    function createStatsDisplay(stats) {
        if (!stats) return '';
        
        const tierColor = getTierColor(stats.tier);
        
        return `
            <div class="champion-stats">
                <div class="stats-row">
                    <span class="stat-label">WR:</span>
                    <span class="stat-value winrate">${stats.winrate.toFixed(1)}%</span>
                </div>
                <div class="stats-row">
                    <span class="stat-label">Pick:</span>
                    <span class="stat-value">${stats.pickrate.toFixed(1)}%</span>
                </div>
                <div class="stats-row">
                    <span class="stat-label">Ban:</span>
                    <span class="stat-value">${stats.banrate.toFixed(1)}%</span>
                </div>
                <div class="stats-row">
                    <span class="stat-label">Tier:</span>
                    <span class="stat-value tier" style="color: ${tierColor}">${stats.tier}</span>
                </div>
            </div>
        `;
    }

    // Obtenir la couleur selon le tier
    function getTierColor(tier) {
        const colors = {
            'S+': '#ff6b6b',
            'S': '#ff8e53',
            'S-': '#ff9f40',
            'A+': '#4ecdc4',
            'A': '#45b7d1',
            'A-': '#6c5ce7',
            'B+': '#a29bfe',
            'B': '#74b9ff',
            'B-': '#81ecec',
            'C+': '#00cec9',
            'C': '#00b894',
            'C-': '#6c757d',
            'D+': '#95a5a6',
            'D': '#7f8c8d',
            'D-': '#636e72'
        };
        return colors[tier] || '#ffffff';
    }

    // Modifier l'affichage d'un champion pour inclure les stats
    function enhanceChampionDisplay(championElement, championName) {
        const stats = getChampionStats(championName);
        if (stats) {
            // Ajouter les stats au champion
            const statsDisplay = createStatsDisplay(stats);
            championElement.insertAdjacentHTML('beforeend', statsDisplay);
            
            // Ajouter une classe pour le style
            championElement.classList.add('has-stats');
            
            // Ajouter des data attributes pour le tri
            championElement.dataset.winrate = stats.winrate;
            championElement.dataset.tier = stats.tier;
            championElement.dataset.championName = championName;
        }
    }

    // Améliorer tous les champions affichés
    function enhanceAllChampions() {
        const champions = document.querySelectorAll('.champion-icon');
        champions.forEach(championEl => {
            const championName = championEl.dataset.championName || championEl.alt || championEl.title;
            if (championName && !championEl.classList.contains('has-stats')) {
                enhanceChampionDisplay(championEl, championName);
            }
        });
    }

    // Fonctions de contrôle
    function sortChampionsByWinrate() {
        const grid = document.getElementById('champion-display');
        const champions = Array.from(grid.children);
        
        champions.sort((a, b) => {
            const aWinrate = parseFloat(a.dataset.winrate) || 0;
            const bWinrate = parseFloat(b.dataset.winrate) || 0;
            return bWinrate - aWinrate; // Tri décroissant
        });
        
        // Réorganiser les éléments
        champions.forEach(champion => grid.appendChild(champion));
    }

    function resetOrder() {
        const grid = document.getElementById('champion-display');
        const champions = Array.from(grid.children);
        
        champions.sort((a, b) => {
            const aName = a.dataset.championName || '';
            const bName = b.dataset.championName || '';
            return aName.localeCompare(bName);
        });
        
        champions.forEach(champion => grid.appendChild(champion));
    }

    function filterByTier(targetTier) {
        const champions = document.querySelectorAll('#champion-display .champion-icon');
        
        champions.forEach(champion => {
            const tier = champion.dataset.tier;
            if (targetTier === 'all' || tier === targetTier) {
                champion.style.display = 'block';
            } else {
                champion.style.display = 'none';
            }
        });
    }

    // Initialiser au chargement de la page
    document.addEventListener('DOMContentLoaded', function() {
        loadChampionStats();
        
        // Vérifier périodiquement si les champions sont chargés
        const checkInterval = setInterval(() => {
            if (document.querySelectorAll('.champion-icon').length > 0 && championStats) {
                enhanceAllChampions();
                clearInterval(checkInterval);
            }
        }, 500);
    });
