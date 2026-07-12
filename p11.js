let companies=["bloomberg","microsoft","uber","google","ibm","netflix"];
companies.shift();
for(let i=0;i<companies.length;i++){
    console.log(companies[i]);
}
console.log("\n")
companies.splice(2,0,"ola");
for(let i=0;i<companies.length;i++){
    console.log(companies[i]);
}

console.log("\n")
companies.push("amazon");
for(let i=0;i<companies.length;i++){
    console.log(companies[i]);
}