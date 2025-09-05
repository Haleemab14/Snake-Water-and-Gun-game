console.log("Lets play snake,water and gun game.")
let askuser;
const guessed = ['s','w','g']; let randoms;
let randomguess;let stop = true;let userscore = 0;
let computerscore = 0;
while(stop){
    askuser = prompt("enter s for snake,w for water or g for gun");
    randoms = Math.floor(Math.random()*3);randomguess = guessed[randoms];
    if(askuser === randomguess){
        alert('draw');
    }
    else if(askuser === 's'){
        snake(randomguess);
    }
    else if(askuser === 'w'){
      water(randomguess);
    }
    else if(askuser === 'g'){
      gun(randomguess);
    }
    else{console.log("you have input wrong alphabet.");}
    stop = confirm("do you wanted to play again or stop the game?");
}
if(userscore > computerscore){
    alert("Congratulations! You won the entire game from computer");
}
else{
    alert("Better luck next time! You lose the entire game from computer");
}
function snake(guesses){
    if(guesses === 'w'){
        alert('you win as snake drinks all water');userscore++;
        alert('your score: '+userscore+' vs computer score: '+computerscore);
    }
    else{
        alert('you lose as gun shoot the snake');computerscore++;
        alert('your score: '+userscore+' vs computer score: '+computerscore)
    }
}
function water(guesses){
    if(guesses === 'g'){
        alert('you win as water drowns the gun');userscore++;
        alert('your score: '+userscore+' vs computer score: '+computerscore);
    }
    else{
        alert('you lose snake drinks all water');computerscore++;
        alert('your score: '+userscore+' vs computer score: '+computerscore)
    }
}
function gun(guesses){
    if(guesses === 's'){
        alert('you win as gun shoot the snake');userscore++;
        alert('your score: '+userscore+' vs computer score: '+computerscore);
    }
    else{
        alert('you lose water drowns the gun');computerscore++;
        alert('your score: '+userscore+' vs computer score: '+computerscore)
    }
}
