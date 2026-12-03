import { getRacesQueryApi } from "../services/apiRpg";

export const getAbilityModifier = (abilityScore) => {
  return Math.floor((abilityScore - 10) / 2);
};

export const getRaceAbilityModifiers = async (race) => {
  const dados = await getRacesQueryApi(race);

  let valoresBonus = {
  }

  for(const bonus in dados.ability_bonuses) {
    const name = dados.ability_bonuses[bonus].ability_score.index

    const bonusRace = dados.ability_bonuses[bonus].bonus


    valoresBonus ={
      ...valoresBonus,
      [name]: bonusRace
    }
  }

  console.log(valoresBonus);

  return valoresBonus;
};

export const getFinalAbility = (key, attribute, bonus) => {
  return attribute[key] + (bonus[key] || 0);
};
