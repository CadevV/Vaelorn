export const getAbilityModifier = (abilityScore) => {
  return Math.floor((abilityScore - 10) / 2);
}