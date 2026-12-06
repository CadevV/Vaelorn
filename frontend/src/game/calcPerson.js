import { dice } from "./dices"

export const calcProfi = (level) =>{
    return Math.ceil(1 + Math.ceil(level/4))
}

export const calcLife = (lifeDice, level, modCon) =>{
    if(level == 1){
        const life = lifeDice + modCon

        return life
    } else {
        const valueDice = dice(lifeDice)

        const life = valueDice + modCon

        return life
    }
} 

export const calcDef = (dex, armor, modArmor, feature, attrFeat) =>{
    if(feature){
        return 10 + attrFeat + dex
    }

    if(armor){
        return armor + modArmor
    }

    return 10 + dex
}

export const calcCd = (modConjuration, profi) =>{
    return 8 + modConjuration + profi
}

export const calcBonusSpell = (modConjuration, profi) =>{
    return modConjuration + profi
}