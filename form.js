let students=[];
function showmessage(){
    let number=document.getElementById("number").value;
    let i=0;
    while(i<number){
    let name=document.getElementById("name").value;
let c=document.getElementById("class").value;
let roll=document.getElementById("rollnumber").value;
let mark=document.getElementById("mark").value;
    let student={
        name,
        c,
        roll,
        mark

    }
    students.push(student)
    i++;
}
}
function display(){
    for(let i=0;i<students.length;i++){
        document.write("name:"+students[i].name);
        document.write("<br>");
        document.write("class:"+students[i].c);
        document.write("<br>");
        document.write("rollnumber:"+students[i].roll);
        document.write("<br>");
        document.write("marks"+students[i].mark);
    }
}

