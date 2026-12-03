import { getRacesQueryApi } from "../services/apiRpg";

export const getAbilityModifier = (abilityScore) => {
  return Math.floor((abilityScore - 10) / 2);
};

export const getRaceAbilityModifiers = async (race) => {
  const dados = await getRacesQueryApi(race);

  return dados.ability_bonuses[0];
};