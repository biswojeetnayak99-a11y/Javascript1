function bmi(){
    a=document.getElementById("weight").value;
    b=document.getElementById("height").value;
    bmi=a/(b*b);
    c=document.getElementById("result");
    maintainace_calorie=a*30;
    c.innerHTML="BMI ="+bmi;
    e=document.getElementById("w").value;
    f=e*7700;
    h=document.getElementById("c").value;
    req=f/h;
    d=document.getElementById("result1");
    d.innerHTML="MAINTANCE CALORIE="+maintainace_calorie;
    g=document.getElementById("result2");
    g.innerHTML="CALORIES TO BURN="+f;
    i=document.getElementById("result3");
    i.innerHTML="YOUR FAT WILL BURN WITHIN "+req+" DAYS";
  
}