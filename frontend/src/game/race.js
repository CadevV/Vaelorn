import { getRacesQueryApi } from "../services/apiRpg"

export const subrace = async (race) =>{
    const raca = await getRacesQueryApi(race)

    if(raca.subraces[0]?.index){
        return true
    } else {
        return false
    }
}