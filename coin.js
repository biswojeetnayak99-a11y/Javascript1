var coin;
function flip(userchoice){
coin=document.getElementById('coin');
coin.classList.add('rotate');
setTimeout(()=>{
 computer_choice=Math.random()>0.5?"Head":"Tail";
 if(computer_choice=="Head"){
    document.getElementById('coin').innerHTML="H";
 }
 else{
     document.getElementById('coin').innerHTML="T";
 }
 if( computer_choice==userchoice){
    document.getElementById('mess').innerHTML="You Won";
 }
 else{
    document.getElementById('mess').innerHTML="You lose";
 }
    coin.classList.remove('rotate');
},1000)
}