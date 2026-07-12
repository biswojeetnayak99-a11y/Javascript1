let gamenumber=25;
let guess=prompt("guess a number");
if(gamenumber==guess){
    console.log("wow nice guess unbelieave,guess number is %d",gamenumber);

//    gamenumber= prompt("if you want to play again set guessnumber by someone else enter any negative value");
//    if(gamenumber <0){
//    console.log("closing...");
//    }

}
else{
while(gamenumber !=guess){
    guess=prompt("o no guess again");
}
}