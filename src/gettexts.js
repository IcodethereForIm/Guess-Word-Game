import { words } from "./words"

export function getWords(){
    const ranwrd = Math.floor(Math.random()*words.length)
    return words[ranwrd]
}

export function getSlangs(language){
    const options =[
        `Broo ${language} slipped`,
        `caught in 4k missed ${language}`,
        `side quest failed, ${language} this L is yours`,
        `you let it vanish ${language}`,
        `RIP ${language}`,
        `heey Raamm again ${language} you folded`,
        `${language} ghosted you`,
        `caught in ultra HD L dimension ${language}`,
        `${language} you are cooked,the universe said “nah fam, not today”`
    ]
    const ranIndex = Math.floor(Math.random()*options.length)
    return options[ranIndex]
}