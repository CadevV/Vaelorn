import { getRacesQueryApi, getSubracesApi } from "../services/apiRpg";

export const getAbilityModifier = (abilityScore) => {
  return Math.floor((abilityScore - 10) / 2);
};

export const getRaceAbilityModifiers = async (race, subrace) => {
  let dados;
  if (!subrace) {
    dados = await getRacesQueryApi(race);
  } else {
    dados = await getSubracesApi(race);
  }

  let valoresBonus = {};

  for (const bonus in dados.ability_bonuses) {
    const name = dados.ability_bonuses[bonus].ability_score.index;

    const bonusRace = dados.ability_bonuses[bonus].bonus;

    valoresBonus = {
      ...valoresBonus,
      [name]: bonusRace,
    };
  }

  return valoresBonus;
};

export const getFinalAbility = (key, attribute, bonus, subBonus) => {
  return attribute[key] + (bonus[key] || 0) + (subBonus[key] || 0);
};

export const savingTeste = (profi, attrCon) =>{
  return profi + attrCon
}
