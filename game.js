let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
// Generate computer choice (reusable function)
const getCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    // math.random(0 to 1) is used for random num for computer choice math.floor decimal remove 
    //agr zyda number ko random krvana ha tu us ka sath multipoly kr du (1 to 3)
    const randIdx = Math.floor(Math.random() * 3);

    return options[randIdx];
};
const drawGame = () => {
    // console.log("game was draw"); 
    msg.innerText = "Game was Draw. Play again.";
}
// use arrow function
const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++; // update score 
        userScorePara.innerText = userScore; // user win tu user score update 
        // console.log("you win!"); 
        msg.innerText = "you win"; // text baty ga win ha ya lose 
        msg.style.color = "green";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        // console.log("you lose"); 
        msg.innerText = "you lose";
        msg.style.color = "red";
    }
};

//generate user choice 
const playGame = (userChoice) => {
    // console.log("user choice =", userChoice); 

    // Generate computer choice
    const compChoice = getCompChoice();
    // console.log("comp choice =", compChoice); 
    //use if else condition who was the win this game
    if (userChoice === compChoice) {
        //draaw game
        drawGame(); //cal function in draw games
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            //scissors,paper
            userWin = compChoice === "paper" ? false : true; // ternary operater 
        } else if (userChoice === "paper") {
            //rock,scissors
            userWin = compChoice === "scissors" ? false : true;
        } else {
            //rock , paper
            userWin = compChoice === "rock" ? false : true;

        }
        showWinner(userWin);
    }

};

// Use event listener
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        // console.log("choice was clicked");

        playGame(userChoice);
    });
});
let newGame = document.querySelector("#newGame");

newGame.addEventListener("click", () => {

    userScore = 0;
    compScore = 0;

    userScorePara.innerText = 0;
    compScorePara.innerText = 0;

    msg.innerText = "New Game Started!";
    msg.style.color = "black";

});