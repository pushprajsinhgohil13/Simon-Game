let input=document.querySelector("#nameinput");
let heading=document.querySelector("#heading");

input.addEventListener("input",function(){
let validName=input.value.replace(/[^a-zA-Z]/g,"");
input.value=validName;
heading.innerHTML=validName;
});