let userScore = 0;
let compScore = 0;
let choices = document.querySelectorAll(".choice");
let user = document.querySelector(".user");
let comp = document.querySelector(".comp");
let btn = document.querySelector(".msg");
let newbtn = document.querySelector(".msg-cont");

function drawGame(){
    console.log("Game was draw");
    btn.innerText = "Game Draw";
    newbtn.style.backgroundColor = "#facc15";
}
function genComp(){
    let options = ['rock', 'paper', 'scissor'];
    let randomIdx = Math.floor(Math.random()*3);
    return options[randomIdx];
}
function winner(userWin){
    if (userWin){
        userScore++;
        user.innerText = userScore;
        btn.innerText = "Congratulation, you win!";
        newbtn.style.backgroundColor = "green";
        console.log("Congratulation, you win", userScore);
    }
    else{
        compScore++;
        comp.innerText = compScore;
        btn.innerText = "Sorry, you lose please try again!";
        newbtn.style.backgroundColor = "red";
        console.log("Computer win", compScore);
    }
}
function playGame(userChoice){
    console.log("User choice", userChoice);
    let compChoice = genComp();
    console.log("Computer choice", compChoice);
    if (userChoice === compChoice){
        drawGame();
    }
    else {
    let userWin = true;
    if(userChoice==="rock"){
        userWin = compChoice == "paper" ? false: true;
    }
    else if(userChoice=="paper"){
        userWin = compChoice == "scissor" ? false: true;
    }
    else {
        userWin = compChoice == "rock" ? false: true;
    }
    winner(userWin);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        let userChoice = choice.getAttribute("id");
        //console.log("choice was clicked", userChoice);
        playGame(userChoice);
    });
});