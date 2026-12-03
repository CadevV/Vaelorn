import { dice } from "./dices"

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

export const calcDef = (dex) =>{
    return 10 + dex
}