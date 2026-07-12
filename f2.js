function count(str){
    let length=str.length;
    let c=0;
    for(let i=0;i<length;i++){
        if(str[i]=="a"||str[i]=="e"||str[i]=="i"||str[i]=="o"||str[i]=="u"){
       c++;
        }
    }
    return c;
}
let a=count("biswojeet nayak");
document.write(a);