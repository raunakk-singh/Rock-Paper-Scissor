document.getElementById("Rock").addEventListener("click", () => playgame("Rock"));
document.getElementById("Paper").addEventListener("click", () => playgame("Paper"));
document.getElementById("Scissor").addEventListener("click", () => playgame("Scissor"));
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
   alert(`You picked ${playermove},computer picked ${compmove},tied`);
}
const win= (compmove==="Rock"&& playermove==="Scissor")||(compmove==="Paper"&& playermove==="Scissor")||(compmove==="Scissor"&& playermove==="Rock");

alert(`You picked ${playermove},computer picked ${compmove},${win?"You win":"You Lose"}`);
  
}
