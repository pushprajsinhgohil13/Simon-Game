let Button=document.getElementById("btn");
let color=["red","yellow","blue","green"];

Button.onclick=function()
{
    let random=Math.floor(Math.random()*color.length);
    document.body.style.backgroundColor=color[random];

}