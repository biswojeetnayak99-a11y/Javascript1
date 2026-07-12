let arr=[250,645,300,900,50];
let discount=0;
for(let i=0;i<5;i++){
    discount=arr[i]-(0.1*arr[i]);
    arr[i]=discount;
}

for(let i=0;i<5;i++){
  console.log(arr[i]); 
   
}
