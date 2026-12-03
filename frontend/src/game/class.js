const subclassLevels = {
  barbarian: 3,
  bard: 3,
  cleric: 1,
  druid: 2,
  fighter: 3,
  monk: 3,
  paladin: 3,
  ranger: 3,
  rogue: 3,
  sorcerer: 1,
  warlock: 1,
  wizard: 2
};

export const subclass = (classBase, level) => {
    if(level >= subclassLevels[classBase]){
        return true
    } else {
        return false
    }
}