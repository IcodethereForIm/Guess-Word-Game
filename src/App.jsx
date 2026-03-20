//import './App.css'
import clsx from "clsx"
import React from "react"
import { languages } from "./languges" 
import { getSlangs,getWords } from "./gettexts"
import Confetti from "react-confetti"
function App() {
/////State Value
  const[letter,setLetter]=React.useState(()=>getWords())
  const[guessedLetter,setGuessedLetter]=React.useState([])
  //nconsole.log(guessedLetter)
  function addGuessedLetter(letr){
  setGuessedLetter(prevLettr=> prevLettr.includes(letr)?prevLettr:[...prevLettr,letr])
}
////Derived Value
  const wrongGuessCount= guessedLetter.filter(Wroletter=>!letter.includes(Wroletter)).length
  //console.log(wrongGuessCount)
  const isGameWon= letter.split("").every(curLetter=>guessedLetter.includes(curLetter))
  const isGameLost=wrongGuessCount>=languages.length
  const gameOver = isGameWon||isGameLost
  const lastGuessLetter = guessedLetter[guessedLetter.length-1]
  const isLastGuessedLetterIncorrect = guessedLetter.length>0 && !letter.includes(lastGuessLetter)

/////Static Value
  const alphabet = "abcdefghijklmnopqrstuvwxyz"

  const langugaeElements = languages.map((lang,index)=>{
    const styles = {
      backgroundColor:lang.backgroundColor,
      color: lang.color
    }
    const lostLanguage = index<wrongGuessCount
    const className = clsx("chips",lostLanguage?"lost":"")
   return(
          <span className={className} key={lang.name} style={styles}>
          {lang.name}
          </span>
   ) 
})

const letterEl = letter.split("").map((letter,index)=>{
      const shouldRevLet = isGameLost || guessedLetter.includes(letter)
      const letterClassName = clsx(
        isGameLost&&!guessedLetter.includes(letter)&&"miss-letter"
      )
      return(
      <span className={letterClassName} key={index}>{shouldRevLet?letter.toUpperCase():""}
      </span>
      )
})

const keyboard=alphabet.split("").map(alphabet=>{

  const isGuessed = guessedLetter.includes(alphabet)
  const isCorrect = isGuessed && letter.includes(alphabet)
  const iswrong = isGuessed && !letter.includes(alphabet)

  const className = clsx({
    correct:isCorrect,
    wrong:iswrong
  })
  //console.log(className)

  return(
    <button key={alphabet} className={className} disabled={gameOver} onClick={()=>{addGuessedLetter(alphabet)}}>{alphabet.toUpperCase()}</button>
  )
    
})

  const gameStatusClassName = clsx("game-status",{
      won:isGameWon,
      again:isGameLost,
      farewell:!gameOver&&isLastGuessedLetterIncorrect
  })

  function checkGameStatus(){
    if(!gameOver&& isLastGuessedLetterIncorrect){
      const lastLostLangIndex = Math.max(0, wrongGuessCount-1)
      return(
        <p className="farewell-msg">{getSlangs(languages[wrongGuessCount-1].name)}</p>
      )
    }
    else if(isGameWon){
      return(
        <>
        <h2>You Win !</h2>
        <p>GoooooDDDDDDDD</p>
        </>
      )  
    }
    else if(isGameLost){
      return(
        <>
            <h2>Try agin !</h2>
            <p>BaaaaaaDDDDDDDD</p>
        </>
      )
    }
    else{
      return null
    }
  }

  function startNewGame(){
    setLetter(getWords())
    setGuessedLetter([])
  }

  return (
    <>
      {isGameWon && <Confetti recycle={false} numberOfPieces={1000}/>}
      <header>
        <h1>
          Assembly:Endgame
        </h1>
        <p>Guess the word within 8 attempts</p>
      </header>
      <section className={gameStatusClassName}>
        
        {checkGameStatus()}
        
      </section>
      <section className="language-chips">
        {langugaeElements}
      </section>
      <section className="letters">
        {letterEl}
      </section>
      <section className="alphabet-keyboard">
        {keyboard}
      </section>
      {gameOver&&<section className="button-container">
        <button className="submit-button" onClick={()=>startNewGame()}>New Game</button>
      </section>}
        
      
    </>
  )
}

export default App
