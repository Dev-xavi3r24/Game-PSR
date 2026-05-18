//declare variales 
const choices = ["paper", "scissors", "rock"];

let humanScore = 0;
let computerScore = 0;      
let tiesScore = 0;

const humanScoreElement = document.getElementById("human-score");
const computerScoreElement = document.getElementById("computer-score");
const tiesScoreElement = document.getElementById("ties-score");
const messageElement = document.getElementById("message");
const resultElement = document.getElementById("result");
const restartBtn = document.getElementById("restart-btn");
const choiceButtons = document.querySelectorAll(".choices button");

//get Computer choice

function getComputerChoice(){
    const generatedIndex = Math.floor(Math.random() * choices.length);
    return choices[generatedIndex];
}

// update scoreBoard
function updateScoreBoard(){
    humanScoreElement.textContent = humanScore;
    computerScoreElement.textContent = computerScore;
    tiesScoreElement.textContent = tiesScore;
}

//Disable and enable buttons
function disableButtons(){
    choiceButtons.forEach(button => {button.disabled = true});
}
function enableButtons(){
    choiceButtons.forEach(button => {button.disabled = false});
}

//Check the Winner

function checkWinner(){
  if (humanScore === 5 || computerScore === 5) {
    disableButtons();
 
  if (humanScore === 5) {
    messageElement.textContent = "Congratulations! You won the game! 🎉";
  } else {
    messageElement.textContent = "Sorry, the computer won the game! Better luck next time!";
  }
   }
}

//Play a round

function playRound(humanChoice){
  const computerChoice = getComputerChoice();
  if(humanChoice === computerChoice ){
    tiesScore++;
    messageElement.textContent = "It's a tie! Try again!";
   }else if ((humanChoice === "rock" && computerChoice=== "scissors")||
  (humanChoice === "scissors" && computerChoice === "paper") ||
  (humanChoice=== "paper" && computerChoice === "rock")
   ){
     humanScore ++;
     messageElement.textContent= "You won this round!";
   }
   
  else{
    computerScore ++;
    messageElement.textContent = "Computer wins this round!";
  }
  
  resultElement.textContent = `You chose ${humanChoice}, Computer chose ${computerChoice}.`;

  updateScoreBoard(); 
  checkWinner();
}

//Restart the game
function restartGame(){
  humanScore = 0;
  computerScore = 0;
  tiesScore = 0;
  updateScoreBoard();
  messageElement.textContent = "Choose your option!";
  resultElement.textContent = "";
  enableButtons();
}

choiceButtons.forEach(button => {
  button.addEventListener("click", () => {
    playRound(button.dataset.choice);
  });
});
restartBtn.addEventListener("click", restartGame);

updateScoreBoard();


/*function getComputerChoice(){

const n = Math.floor(Math.random() * 3); 

let choice;
switch (n) {
  case 0: choice = "paper"; break;
  case 1: choice = "rock"; break;
  case 2: choice = "scissors"; break;

}
return choice
}

//get Human choice
function getHumanChoice(){
    let choice = prompt("Enter your choice from: paper, scissors and rock");
    choice = choice.toLowerCase();

    return choice;
}
//set the scores
let computerScore = 0;

let humanScore = 0;

//set the playround 

const resultsDiv = document.querySelector(".results");

function updateRoundResult(roundResult){
  const roundDiv = document.createElement("div");
  roundDiv.textContent = roundResult;
  roundDiv.style.marginBottom = "10px";
  resultsDiv.appendChild(roundDiv);
}

function updateScoreboard(){
  const scoreDiv = document.createElement("div");
  scoreDiv.textContent = `Current Score - Human: ${humanScore}, Computer: ${computerScore}`;
  scoreDiv.style.fontWeight = "bold";
  resultsDiv.appendChild(scoreDiv);
}

function checkWinner(){
  if (humanScore === 5) {
    alert("Congratulations! You won the game! 🎉");
    paperBtn.disabled = scissorsBtn.disabled = rockBtn.disabled = true;
  } else if (computerScore === 5) {
    alert("Sorry, the computer won the game! Better luck next time!");
    paperBtn.disabled = scissorsBtn.disabled = rockBtn.disabled = true;
  } 
}
// create buttons and add event listeners
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");
const rockBtn = document.querySelector("#rock");

paperBtn.addEventListener("click", () => playRound(getComputerChoice(), "paper"));
scissorsBtn.addEventListener("click", () => playRound(getComputerChoice(), "scissors"));
rockBtn.addEventListener("click", () => playRound(getComputerChoice(), "rock"));


const finalScoreDiv = document.createElement("div");
finalScoreDiv.textContent = `Final Score - Human: ${humanScore}, Computer: ${computerScore}`;
resultsDiv.appendChild(finalScoreDiv);


updateScoreboard();
// no tomar en cuenta el codigo comentado, es solo para mostrar la evolucion del proyecto, el codigo final es el que se muestra en la parte superior de este archivo.
// Start the game
// playGame();

//play the game 5 times 
/*function playGame(){
  for(let i = 1; i <= 5; i++){
    console.log(`\nRound ${i}:`);
    const computerSelection = getComputerChoice();  // Generate choices inside the loop
    const humanSelection = getHumanChoice();
    playRound(computerSelection, humanSelection);
  }
  
  console.log(`\n=== Final Score ===`);
  console.log(`Human: ${humanScore}, Computer: ${computerScore}`);
  
  if (humanScore > computerScore) {
    console.log("Human wins the game! 🎉");
  } else if (computerScore > humanScore) {
    console.log("Computer wins the game!");
  } else {
    console.log("The game is a tie!");
  }
}
*/

