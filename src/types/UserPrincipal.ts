import type { UserPrincipal } from "./types"

export const getUserPri=()=>{
    const getPrincipal = sessionStorage.getItem('user')
    if(getPrincipal){
        const parse:UserPrincipal = JSON.parse(getPrincipal);
        return parse;
    }
}