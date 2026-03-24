let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll('.choice');

const msg = document.querySelector('#msg');

const userScorePara = document.querySelector('#user-score');
const compScorePara = document.querySelector('#comp-score');

const genCompChoice = () => {
    const options = ['rock', 'paper', 'scissor'];
    const randomNum = Math.floor(Math.random() * 3);
    return options[randomNum];
}

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin) {
        userScore++;
        userScorePara.textContent = `User Score: ${userScore}`;
        console.log("you win!");
        msg.textContent = `You win! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else {
        compScore++;
        compScorePara.textContent = `Computer Score: ${compScore}`;
        console.log("you lose!");
        msg.textContent = `You lose! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice) => {
    console.log("user choice = ", userChoice);
    const compChoice = genCompChoice();
    console.log("computer choice = ", compChoice);

    if(userChoice === compChoice) {
        console.log("It's a tie!");
        msg.textContent = "Game is draw! play again!";
        msg.style.backgroundColor = "grey";

        return;
    }else{
        let userWin = true;
        if(userChoice === 'rock'){
            userWin = compChoice === 'paper' ? false : true;
        }else if(userChoice === 'paper'){
            userWin = compChoice === 'scissor' ? false : true;
       }else{
            userWin = compChoice === 'rock' ? false : true;
       }
       showWinner(userWin , userChoice , compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener('click', () => {
        const userChoice = choice.getAttribute('id');
        console.log("choice was clicked" , userChoice);
        playGame(userChoice);
    });
});