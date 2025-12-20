document.getElementById("Rock").addEventListener("click", () => playgame("Rock"));
document.getElementById("Paper").addEventListener("click", () => playgame("Paper"));
document.getElementById("Scissor").addEventListener("click", () => playgame("Scissor"));
const resultElement=document.getElementById("result");

document.getElementById("Reset").addEventListener("click", () => resetScore());
let score = JSON.parse(localStorage.getItem("score")) || {
  Wins: 0,
  losses: 0,
  ties: 0
};


function generaterandom(){
  let computermove='';
  const randomnumber=Math.random();
  if(randomnumber>=0 && randomnumber<=1/3){
    computermove="Rock";
  }
  else if(randomnumber>1/3 && randomnumber<=2/3){
    computermove="Paper"
  }
  else if(randomnumber>2/3 && randomnumber<=1){
    computermove="Scissor";
  }
  return computermove;

}
function playgame(playermove){
  const compmove=generaterandom();

if(playermove==compmove){
  score.ties+=1;
   alert(`You picked ${playermove},computer picked ${compmove},tied \n \n wins:${score.Wins},Losses:${score.losses},ties:${score.ties}`);
    localStorage.setItem("score", JSON.stringify(score));
   return;
}
const win =
 (compmove==="Scissor" && playermove==="Rock") ||
 (compmove==="Paper" && playermove==="Scissor") ||
 (compmove==="Rock" && playermove==="Paper");

win?score.Wins+=1:score.losses+=1;
 localStorage.setItem("score", JSON.stringify(score));

alert(`You picked ${playermove},computer picked ${compmove},${win?"You win":"You Lose"} \n wins:${score.Wins},Losses:${score.losses},ties:${score.ties}`);
  
}
function resetScore(){
  score.Wins=0;
  score.losses=0;
  score.ties=0;
  localStorage.removeItem("score");
  alert("Score reset!");
}





