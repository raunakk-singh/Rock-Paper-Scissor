const rockBtn=document.getElementById("Rock");
const paperBtn=document.getElementById("Paper");
const ScissorBtn=document.getElementById("Scissor");
const resultElement=document.getElementById("Result");

 rockBtn.addEventListener("click",()=>{
      const show=playgame("Rock");
      resultElement.innerHTML=`${show}`;


 })
 paperBtn.addEventListener("click",()=>{
      const show=playgame("Paper");
      resultElement.innerHTML=`${show}`;


 })
 ScissorBtn.addEventListener("click",()=>{
      const show=playgame("Scissor");
      resultElement.innerHTML=`${show}`;


 })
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
function playgame(playermove) {
  const compmove = generaterandom();

  // Map moves to image paths
  const moveImages = {
    Rock: "/images/rock-emoji.png",
    Paper: "/images/paper-emoji.png",
    Scissor: "/images/scissors-emoji.png"
  };

  if (playermove == compmove) {
    score.ties += 1;
    localStorage.setItem("score", JSON.stringify(score));

    let finalres = `<span class="font-bold text-3xl">Tied</span> 
    <br>

   You <img src="${moveImages[playermove]}" class="inline w-8 h-8" alt="${playermove}">
    vs Computer <img src="${moveImages[compmove]}" class="inline w-8 h-8" alt=${compmove}">
    <br>
     Wins: ${score.Wins}, Losses: ${score.losses}, Ties: ${score.ties} ">`;

    return finalres;
  }

  const win =
    (compmove === "Scissor" && playermove === "Rock") ||
    (compmove === "Paper" && playermove === "Scissor") ||
    (compmove === "Rock" && playermove === "Paper");

  win ? score.Wins += 1 : score.losses += 1;
  localStorage.setItem("score", JSON.stringify(score));

  let finalres = `
    <span class="font-bold text-3xl">Tied</span><br>
    You <img src="${moveImages[playermove]}" class="inline w-8 h-8" alt="${playermove}">
    vs Computer <img src="${moveImages[compmove]}" class="inline w-8 h-8" alt="${compmove}"><br>
    Wins: ${score.Wins}, Losses: ${score.losses}, Ties: ${score.ties}
  `;

  return finalres;
}

function resetScore(){
  score.Wins=0;
  score.losses=0;
  score.ties=0;
  localStorage.removeItem("score");
  resultElement.innerHTML="Score reset!";
}





