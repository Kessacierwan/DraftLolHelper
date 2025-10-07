function setupListeners() {
  const champions = document.querySelectorAll('.champion-thumb');
  const blueSlots = document.querySelectorAll('#blue-team-slots .team-slot');
  const redSlots = document.querySelectorAll('#red-team-slots .team-slot');

  const pickSequence = [
    {team: 'blue', count: 1},
    {team: 'red', count: 2},
    {team: 'blue', count: 2},
    {team: 'red', count: 2},
    {team: 'blue', count: 2},
    {team: 'red', count: 1}
  ];

  let sequenceIndex = 0;
  let picksMadeInPhase = 0;

  let pickedBlue = 0;
  let pickedRed = 0;

  // Pour éviter de dupliquer les listeners: on enlève les anciens avant de remettre
  champions.forEach(champ => {
    champ.replaceWith(champ.cloneNode(true));
  });

  const refreshedChampions = document.querySelectorAll('.champion-thumb');

  refreshedChampions.forEach(champ => {
    champ.addEventListener('click', () => {
      if (sequenceIndex >= pickSequence.length) return; // draft finie

      const currentPhase = pickSequence[sequenceIndex];
      const champName = champ.dataset.champion;
      const spriteUrl = champ.querySelector('img').src;

      if (currentPhase.team === 'blue' && pickedBlue < blueSlots.length) {
        fillSlot(blueSlots[pickedBlue], spriteUrl, champName);
        pickedBlue++;
        picksMadeInPhase++;
        markChampionPicked(champ);
      }
      else if (currentPhase.team === 'red' && pickedRed < redSlots.length) {
        fillSlot(redSlots[pickedRed], spriteUrl, champName);
        pickedRed++;
        picksMadeInPhase++;
        markChampionPicked(champ);
      }
      else {
        return;
      }

      if (picksMadeInPhase >= currentPhase.count) {
        sequenceIndex++;
        picksMadeInPhase = 0;
      }
    });
  });

  function fillSlot(slot, imageUrl, altText) {
    slot.innerHTML = `<img src="${imageUrl}" alt="${altText}" />`;
  }

  function markChampionPicked(champElement) {
    champElement.style.opacity = "0.5";
    champElement.style.pointerEvents = "none";
  }
}
