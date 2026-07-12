class person{
    constructor(firstname,lastname){
        this.firstname=firstname;
        this.lastname=lastname;
    }
    fullname(f,l){
        let a=f+l;
        return  a;
    }
}
let p1=new person("biswojeet","nayak");
let p2=new person("subhashree","nayak");
console.log(p1.firstname+" weds "+p2.firstname);
b=p1.fullname("biswojeet","nayak");
console.log(b);