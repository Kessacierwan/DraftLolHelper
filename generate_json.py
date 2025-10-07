from lolalytics_api import *
import json
from datetime import datetime

print("🚀 Génération des données LoL avec les noms corrects...")

# Liste des champions avec les noms corrects (minuscules, sans espaces)
champions = [
    "aatrox", "ahri", "akali","akshan", "alistar", "amumu", "anivia", "annie", "aphelios",
    "ashe", "aurelionsol","aurora", "azir", "bard","belveth", "blitzcrank", "brand", "braum","briar", "caitlyn",
    "camille", "cassiopeia", "chogath", "corki", "darius", "diana", "draven", "drmundo",
    "ekko", "elise", "evelynn", "ezreal", "fiddlesticks", "fiora", "fizz", "galio",
    "gangplank", "garen", "gnar", "gragas", "graves","gwen", "hecarim", "heimerdinger","hwei", "illaoi",
    "irelia", "ivern", "janna", "jarvaniv", "jax", "jayce", "jhin", "jinx","ksante", "kaisa",
    "kalista", "karma", "karthus", "kassadin", "katarina", "kayle", "kayn", "kennen",
    "khazix", "kindred", "kled", "kogmaw", "leblanc", "leesin", "leona", "lillia",
    "lissandra", "lucian", "lulu", "lux", "malphite", "malzahar", "maokai", "masteryi","mel", "milio", 
    "missfortune", "mordekaiser", "morgana","naafiri", "nami", "nasus", "nautilus", "neeko", "nidalee", "nilah",
    "nocturne", "nunu", "olaf", "orianna", "ornn", "pantheon", "poppy", "pyke",
    "qiyana", "quinn", "rakan", "rammus", "reksai","rell","renata", "renekton", "rengar", "riven",
    "rumble", "ryze","samira", "sejuani", "senna", "seraphine", "sett", "shaco", "shen",
    "shyvana", "singed", "sion", "sivir", "skarner", "smolder", "sona", "soraka", "swain",
    "sylas", "syndra", "tahmkench", "taliyah", "talon", "taric", "teemo", "thresh",
    "tristana", "trundle", "tryndamere", "twistedfate", "twitch", "udyr", "urgot", "varus",
    "vayne", "veigar", "velkoz", "vex", "vi","viego", "viktor", "vladimir", "volibear", "warwick",
    "wukong", "xayah", "xerath", "xinzhao", "yasuo", "yone", "yorick", "yuumi",
    "zac", "zed","zeri", "ziggs", "zilean", "zoe", "zyra"
]

# Dictionnaire pour stocker toutes les données
all_data = {
    "generated_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
    "patch": "Patch actuel",
    "champions": {}
}

print(f"📋 Récupération des données pour {len(champions)} champions...")

successful_count = 0
failed_count = 0

for i, champion in enumerate(champions):
    try:
        print(f"  {i+1}/{len(champions)} - {champion}...", end="")

        # Récupérer les données du champion
        champ_data_raw = get_champion_data(champion)
        champ_data = json.loads(champ_data_raw)

        # Nettoyer les données (enlever les % et convertir en nombres)
        winrate = float(champ_data['winrate'].replace('%', ''))
        pickrate = float(champ_data['pickrate'].replace('%', ''))
        banrate = float(champ_data['banrate'].replace('%', ''))
        
        # Nettoyer le nombre de games
        games_str = champ_data['games'].replace(',', '')
        games = int(games_str) if games_str.isdigit() else 0

        # Parser le rank (format "21 / 101")
        try:
            rank_position = int(champ_data['rank'].split('/')[0].strip())
        except:
            rank_position = -1

        # Nom affiché (avec majuscule pour l'interface)
        display_name = champion.capitalize()
        # Corrections pour les noms spéciaux
        name_corrections = {
            "aurelionsol": "Aurelion Sol",
            "drmundo": "Dr. Mundo",
            "jarvaniv": "Jarvan IV",
            "kogmaw": "Kog'Maw",
            "leesin": "Lee Sin",
            "masteryi": "Master Yi",
            "missfortune": "Miss Fortune",
            "tahmkench": "Tahm Kench",
            "twistedfate": "Twisted Fate",
            "xinzhao": "Xin Zhao",
            "kaisa": "Kai'Sa",
            "reksai": "Rek'Sai",
            "velkoz": "Vel'Koz",
            "chogath": "Cho'Gath",
            "khazix": "Kha'Zix"
        }
        
        if champion in name_corrections:
            display_name = name_corrections[champion]

        all_data["champions"][champion] = {
            "name": display_name,
            "api_name": champion,  # Nom pour les futures requêtes API
            "winrate": winrate,
            "pickrate": pickrate,
            "banrate": banrate,
            "tier": champ_data['tier'],
            "rank": rank_position,
            "games": games
        }

        print(f" ✅ {winrate}% WR")
        successful_count += 1

    except Exception as e:
        print(f" ❌ Erreur: {e}")
        failed_count += 1
        
        # Données par défaut en cas d'erreur
        display_name = champion.capitalize()
        if champion in name_corrections:
            display_name = name_corrections[champion]
            
        all_data["champions"][champion] = {
            "name": display_name,
            "api_name": champion,
            "winrate": 50.0,
            "pickrate": 5.0,
            "banrate": 5.0,
            "tier": "?",
            "rank": -1,
            "games": 0
        }

# Sauvegarder dans un fichier JSON
with open('champion_data.json', 'w', encoding='utf-8') as f:
    json.dump(all_data, f, indent=2, ensure_ascii=False)

print(f"\n🎉 Terminé ! Fichier 'champion_data.json' généré.")
print(f"📊 Résultats: {successful_count} succès, {failed_count} échecs sur {len(champions)} champions.")
print(f"📈 Taux de réussite: {(successful_count/len(champions)*100):.1f}%")

# Afficher quelques exemples
print(f"\n📋 Échantillon des données générées:")
count = 0
for champ_name, champ_info in all_data["champions"].items():
    if champ_info['winrate'] != 50.0 and count < 5:  # Afficher les vrais données
        print(f"  {champ_info['name']}: {champ_info['winrate']}% WR, Tier {champ_info['tier']}")
        count += 1

print(f"\n💡 Copiez 'champion_data.json' dans votre dossier HTML pour l'utiliser !")