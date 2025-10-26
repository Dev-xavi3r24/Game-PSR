//get Computer choice

function getComputerChoice(){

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
function playRound(computerChoice, humanChoice){
  console.log(`Computer: ${computerChoice}, Human: ${humanChoice}`);
  
  if ((computerChoice == "rock" && humanChoice == "scissors") ||
   (computerChoice == "scissors" && humanChoice == "paper") ||
  (computerChoice =="paper" && humanChoice=="rock")
  ){
    console.log("Computer win")
    computerScore ++
  }
  else if ((humanChoice == "rock" && computerChoice== "scissors")||
  (humanChoice == "scissors" && computerChoice == "paper") ||
  (humanChoice== "paper" && computerChoice == "rock")
   ){
     console.log("Human win")
     humanScore ++
   }
   else if(humanChoice == computerChoice ){
     console.log("Its a tie")
   }
}

//play the game 5 times 
function playGame(){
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

// Start the game
playGame();

