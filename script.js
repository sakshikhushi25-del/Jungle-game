function show(){
let name = prompt("Enter your name:");
if (name == ""){
    alert("First enter your name");
} else {
    alert("welcome " + name + "! You lost in jungle.");
}

let health = 100;
let score = 0;

let choice1 = prompt("Choose: \n Search Food \n Explore \n Take rest");

if(choice1 == "Search Food"){
    health += 20; 
    score += 10;
    alert("health is " + health + " score is " + score);
} else if(choice1 == "Explore") {
    result = Math.floor(Math.random()*8);
    if(result < 4) {
        health -= 50;
        alert("snack attack \n " + "Your health is decreased by - " + health);
    } else {
        health += 10;
        alert("find water \n " + "Your health is increased by + " + health);
    }
} else {
    health += 5;
    alert("health is" + health)
} 

if(health <= 0) {
    alert("End game");
} else {
    alert("Health is good so continue");
}

let choice2 = prompt("choose: \n Drink water \n Ignore \n Follow river");
if(choice2 == "Drink water"){
    health += 5;
    alert("Your health is " + health);
} else if(choice2 == "Ignore"){
    alert("Nothing happens");
} else {
    number = Math.floor(Math.random()*11);
    alert("random number is " + number);
    if(number > 5) {
    result = "escaped";
    alert("Escape and you won");
} else {
    alert("continue");
}
}

let choice3 = prompt("choose: \n Run \n Hide \n Fight");
if(choice3 == "Run") {
    health -= 10;
    alert("You lose your - " + health + "health")
} else if(choice3 == "Hide") {
    score += 5;
    alert("You are safe and your score is " + score);
} else {
    condition = Math.floor(Math.random()*6);
    if(condition > 3){
        alert("You won the game!");
    } else {
        alert("You lose the game.");
    }
}

if(health <= 0) {
    result = "Game over";
    alert("Game over");
} else {
    result = "Survived";
    alert("Player survives")
}

alert("Player name: " + name + "\n Final score: " + score + "\n result: " + result);
}

let end = prompt("Do you want to play again ?");
if(end == "yes"){
    show();
} else {
    alert("Game is over!")
}