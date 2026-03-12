let userScore=0;
let compScore=0;
const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");
 
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const genCompChoice= ()=>{
    const options=["rock","paper","scissors"];
    const randIdx=Math.floor(Math.random()*3);
     return options[randIdx] ;
}

const drawGame=()=>{
    console.log("game was draw.");
     msg.innerText="game was draw play again";
}

const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){console.log("you win");
        userScore++;
        userScorePara.innerText=userScore;
        msg.innerText=`you win!${userChoice} beats ${compChoice} `;
        msg.computedStyleMap.backgroundColor="green";//very good syntax this makes changes in styling
    }
    else{console.log("you lose");
        compScore++
        compScorePara.innerText=compScore;
        msg.innerText=`you lose! ${compChoice} beats ${userChoice}`;
        msg.computedStyleMap.backgroundColor="red";
    }
};

const playGame =(userChoice)=>{
console.log("user choice=", userChoice);
const compChoice=genCompChoice();
console.log("comp choice=",compChoice);
if(userChoice===compChoice){
    //draw game
    drawGame();
}else{
    let userWin=true;
    if(userChoice==="rock"){
        //either computer may genrate paper or scissors
        userWin=compChoice=== "paper"?false:true ;
    }
    else if(userChoice === "paper"){
        userWin=compChoice=== "scissors"?false:true ;
    }
    else{
         userWin=compChoice=== "rock"?false:true ;
    }
    showWinner(userWin ,userChoice,compChoice);
}
};


choices.forEach((choice)=> {
    choice.addEventListener("click",()=>{
const userChoice= choice.getAttribute("id");
playGame(userChoice);
    });
});