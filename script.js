let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");


choices.forEach((choice) => {

    choice.addEventListener("click", () => {

        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})


const playGame = (userChoice) => {
    const compChoice = genCompChoice();
    
    console.log("userChoice", userChoice);
    console.log("compChoice", compChoice);


    if(userChoice === compChoice){
        // draw
        draw();

    } else{
        let isUserWin = false;

        if(userChoice === "rock"){
            // paper, scissors
            isUserWin = compChoice === "paper" ? false : true;
        }
        else if(userChoice === "paper"){
            //rock, scissors
            isUserWin = compChoice === "rock" ? true : false;
        }
        else {
            //rock, paper
            isUserWin = compChoice === "rock" ? false : true;
        }

        showWinner(isUserWin);
    }

}

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const ranIdx = Math.floor(Math.random() * 3);

    return options[ranIdx];
}



const draw = () => {
    console.log("draw");
    msg.innerText = "bkk, draw ho gy";
    msg.style.backgroundColor = "#081b31"
}

const showWinner = (isUserWin) => {
    if(isUserWin){
        userScore++;
        userScorePara.innerText = userScore;

        console.log("win");
        msg.innerText = "hehe, Jeet gy bhadwa";
        msg.style.backgroundColor = "green";

    } else {
        compScore++;
        compScorePara.innerText = compScore;

        console.log("lose");
        msg.innerText = "chii bhai, yha bhi haar gy";
        msg.style.backgroundColor = "crimson";
    }
}
