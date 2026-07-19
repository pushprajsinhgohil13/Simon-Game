
let count =0;
let heading=document.getElementById("count");
document.getElementById("plus").onclick=function()
{
    count++;
    heading.textContent=count;
}
document.getElementById("minus").onclick=function()
{
    count--;
    heading.textContent=count;
}
document.getElementById("reset").onclick=function()
{
    count=0;
    heading.textContent=count;
}

