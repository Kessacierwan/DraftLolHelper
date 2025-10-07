// FetchChampions.js - Version corrigée avec mapping des noms

let allChampionsData = [];

// Table de correspondance entre les noms Data Dragon et les noms API LoLalytics
const championNameMapping = {
    // Data Dragon -> API LoLalytics
    "Aatrox": "aatrox",
    "Ahri": "ahri",
    "Akali": "akali",
    "Akshan": "akshan",
    "Alistar": "alistar",
    "Amumu": "amumu",
    "Anivia": "anivia",
    "Annie": "annie",
    "Aphelios": "aphelios",
    "Ashe": "ashe",
    "Aurelion Sol": "aurelionsol",
    "Aurora": "aurora",
    "Azir": "azir",
    "Bard": "bard",
    "Bel'Veth": "belveth",
    "Blitzcrank": "blitzcrank",
    "Brand": "brand",
    "Braum": "braum",
    "Briar": "briar",
    "Caitlyn": "caitlyn",
    "Camille": "camille",
    "Cassiopeia": "cassiopeia",
    "Cho'Gath": "chogath",
    "Corki": "corki",
    "Darius": "darius",
    "Diana": "diana",
    "Draven": "draven",
    "Dr. Mundo": "drmundo",
    "Ekko": "ekko",
    "Elise": "elise",
    "Evelynn": "evelynn",
    "Ezreal": "ezreal",
    "Fiddlesticks": "fiddlesticks",
    "Fiora": "fiora",
    "Fizz": "fizz",
    "Galio": "galio",
    "Gangplank": "gangplank",
    "Garen": "garen",
    "Gnar": "gnar",
    "Gragas": "gragas",
    "Graves": "graves",
    "Gwen": "gwen",
    "Hecarim": "hecarim",
    "Heimerdinger": "heimerdinger",
    "Hwei": "hwei",
    "Illaoi": "illaoi",
    "Irelia": "irelia",
    "Ivern": "ivern",
    "Janna": "janna",
    "Jarvan IV": "jarvaniv",
    "Jax": "jax",
    "Jayce": "jayce",
    "Jhin": "jhin",
    "Jinx": "jinx",
    "Kai'Sa": "kaisa",
    "Kalista": "kalista",
    "Karma": "karma",
    "Karthus": "karthus",
    "Kassadin": "kassadin",
    "Katarina": "katarina",
    "Kayle": "kayle",
    "Kayn": "kayn",
    "Kennen": "kennen",
    "Kha'Zix": "khazix",
    "Kindred": "kindred",
    "Kled": "kled",
    "Kog'Maw": "kogmaw",
    "K'Sante": "ksante",
    "LeBlanc": "leblanc",
    "Lee Sin": "leesin",
    "Leona": "leona",
    "Lillia": "lillia",
    "Lissandra": "lissandra",
    "Lucian": "lucian",
    "Lulu": "lulu",
    "Lux": "lux",
    "Malphite": "malphite",
    "Malzahar": "malzahar",
    "Maokai": "maokai",
    "Master Yi": "masteryi",
    "Milio": "milio",
    "Miss Fortune": "missfortune",
    "Wukong": "wukong",
    "Mordekaiser": "mordekaiser",
    "Morgana": "morgana",
    "Naafiri": "naafiri",
    "Nami": "nami",
    "Nasus": "nasus",
    "Nautilus": "nautilus",
    "Neeko": "neeko",
    "Nidalee": "nidalee",
    "Nilah": "nilah",
    "Nocturne": "nocturne",
    "Nunu & Willump": "nunu",
    "Olaf": "olaf",
    "Orianna": "orianna",
    "Ornn": "ornn",
    "Pantheon": "pantheon",
    "Poppy": "poppy",
    "Pyke": "pyke",
    "Qiyana": "qiyana",
    "Quinn": "quinn",
    "Rakan": "rakan",
    "Rammus": "rammus",
    "Rek'Sai": "reksai",
    "Rell": "rell",
    "Renata Glasc": "renata",
    "Renekton": "renekton",
    "Rengar": "rengar",
    "Riven": "riven",
    "Rumble": "rumble",
    "Ryze": "ryze",
    "Samira": "samira",
    "Sejuani": "sejuani",
    "Senna": "senna",
    "Seraphine": "seraphine",
    "Sett": "sett",
    "Shaco": "shaco",
    "Shen": "shen",
    "Shyvana": "shyvana",
    "Singed": "singed",
    "Sion": "sion",
    "Sivir": "sivir",
    "Skarner": "skarner",
    "Smolder": "smolder",
    "Sona": "sona",
    "Soraka": "soraka",
    "Swain": "swain",
    "Sylas": "sylas",
    "Syndra": "syndra",
    "Tahm Kench": "tahmkench",
    "Taliyah": "taliyah",
    "Talon": "talon",
    "Taric": "taric",
    "Teemo": "teemo",
    "Thresh": "thresh",
    "Tristana": "tristana",
    "Trundle": "trundle",
    "Tryndamere": "tryndamere",
    "Twisted Fate": "twistedfate",
    "Twitch": "twitch",
    "Udyr": "udyr",
    "Urgot": "urgot",
    "Varus": "varus",
    "Vayne": "vayne",
    "Veigar": "veigar",
    "Vel'Koz": "velkoz",
    "Vex": "vex",
    "Vi": "vi",
    "Viego": "viego",
    "Viktor": "viktor",
    "Vladimir": "vladimir",
    "Volibear": "volibear",
    "Warwick": "warwick",
    "Xayah": "xayah",
    "Xerath": "xerath",
    "Xin Zhao": "xinzhao",
    "Yasuo": "yasuo",
    "Yone": "yone",
    "Yorick": "yorick",
    "Yuumi": "yuumi",
    "Zac": "zac",
    "Zed": "zed",
    "Zeri": "zeri",
    "Ziggs": "ziggs",
    "Zilean": "zilean",
    "Zoe": "zoe",
    "Zyra": "zyra"
};

async function fetchChampions() {
    const version = '14.21.1';
    const championsUrl = `https://ddragon.leagueoflegends.com/cdn/${version}/data/en_US/champion.json`;
    
    try {
        const response = await fetch(championsUrl);
        const data = await response.json();
        
        allChampionsData = Object.values(data.data);
        displayChampions(allChampionsData);
        
        console.log(`${allChampionsData.length} champions chargés`);
        
        // Attendre un peu puis ajouter les stats si disponibles
        setTimeout(() => {
            if (window.championStats) {
                enhanceAllChampions();
            }
        }, 1000);
        
    } catch (error) {
        console.error('Erreur lors du fetch des champions:', error);
    }
}

function displayChampions(champions) {
    const championGrid = document.getElementById('champion-display');
    championGrid.innerHTML = '';
    
    champions.forEach(champion => {
        const championElement = createChampionElement(champion);
        championGrid.appendChild(championElement);
    });
}

function createChampionElement(champion) {
    const version = '14.21.1';
    const championDiv = document.createElement('div');
    championDiv.classList.add('champion-icon');
    championDiv.dataset.championName = champion.name;
    championDiv.dataset.championId = champion.id;
    
    // Image du champion
    const img = document.createElement('img');
    img.src = `https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${champion.image.full}`;
    img.alt = champion.name;
    img.title = champion.name;
    
    // Nom du champion
    const nameDiv = document.createElement('div');
    nameDiv.classList.add('champion-name');
    nameDiv.textContent = champion.name;
    
    championDiv.appendChild(img);
    championDiv.appendChild(nameDiv);
    
    // Ajouter l'événement de clic
    championDiv.addEventListener('click', () => {
        selectChampion(champion);
    });
    
    // Essayer d'ajouter les stats immédiatement
    tryAddStatsToChampion(championDiv, champion.name);
    
    return championDiv;
}

function tryAddStatsToChampion(championElement, championName) {
    // Utiliser la fonction globale getChampionStats si elle existe
    if (typeof getChampionStats === 'function') {
        // Obtenir le nom API correspondant
        const apiName = championNameMapping[championName];
        if (apiName) {
            const stats = getChampionStats(apiName);
            if (stats) {
                console.log(`✅ ${championName} (${apiName}): Stats trouvées`);
                addStatsToChampion(championElement, stats);
            } else {
                console.log(`⚠️ ${championName} (${apiName}): Stats non trouvées dans les données`);
            }
        } else {
            console.log(`❌ ${championName}: Pas de mapping trouvé`);
        }
    } else {
        // Les stats ne sont pas encore chargées, on essaiera plus tard
        championElement.dataset.needsStats = "true";
    }
}

function addStatsToChampion(championElement, stats) {
    if (championElement.classList.contains('has-stats')) {
        return;
    }
    
    const tierColor = getTierColor(stats.tier);
    
    const statsDiv = document.createElement('div');
    statsDiv.classList.add('champion-stats');
    statsDiv.innerHTML = `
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
    `;
    
    championElement.appendChild(statsDiv);
    championElement.classList.add('has-stats');
    
    // Ajouter les data attributes pour le tri
    championElement.dataset.winrate = stats.winrate;
    championElement.dataset.tier = stats.tier;
    championElement.dataset.pickrate = stats.pickrate;
    championElement.dataset.banrate = stats.banrate;
}

function selectChampion(champion) {
    console.log('Champion sélectionné:', champion.name);
    addChampionToTeam(champion);
}

function addChampionToTeam(champion) {
    const currentTeam = getCurrentTeam();
    
    if (currentTeam) {
        const teamSlots = document.getElementById(currentTeam + '-team-slots');
        const emptySlot = teamSlots.querySelector('.team-slot:not(.occupied)');
        
        if (emptySlot) {
            const championImg = document.createElement('img');
            championImg.src = `https://ddragon.leagueoflegends.com/cdn/14.21.1/img/champion/${champion.image.full}`;
            championImg.alt = champion.name;
            championImg.title = champion.name;
            
            emptySlot.appendChild(championImg);
            emptySlot.classList.add('occupied');
            emptySlot.dataset.championName = champion.name;
            
            // Désactiver le champion dans la liste
            const championElement = document.querySelector(`[data-champion-id="${champion.id}"]`);
            if (championElement) {
                championElement.classList.add('picked');
                championElement.style.opacity = '0.3';
                championElement.style.pointerEvents = 'none';
            }
            
            console.log(`${champion.name} ajouté à l'équipe ${currentTeam}`);
        }
    }
}

function getCurrentTeam() {
    const blueSlots = document.querySelectorAll('#blue-team-slots .occupied').length;
    const redSlots = document.querySelectorAll('#red-team-slots .occupied').length;
    
    const totalPicks = blueSlots + redSlots;
    return (totalPicks % 2 === 0) ? 'blue' : 'red';
}

function searchChampions(searchTerm) {
    if (!searchTerm.trim()) {
        displayChampions(allChampionsData);
        return;
    }
    
    const filtered = allChampionsData.filter(champion => 
        champion.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    displayChampions(filtered);
}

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

function onStatsLoaded() {
    console.log('Stats chargées, mise à jour des champions...');
    const champions = document.querySelectorAll('.champion-icon[data-needs-stats="true"]');
    console.log(`${champions.length} champions à mettre à jour`);
    
    champions.forEach(championEl => {
        const championName = championEl.dataset.championName;
        if (championName) {
            tryAddStatsToChampion(championEl, championName);
            championEl.removeAttribute('data-needs-stats');
        }
    });
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    fetchChampions();
    
    // Vérifier périodiquement si les stats sont chargées
    const checkStatsInterval = setInterval(() => {
        if (typeof getChampionStats === 'function') {
            console.log('getChampionStats disponible, mise à jour des champions...');
            onStatsLoaded();
            clearInterval(checkStatsInterval);
        }
    }, 500);
});

// Export pour usage externe
window.championSearch = searchChampions;
window.onChampionStatsLoaded = onStatsLoaded;