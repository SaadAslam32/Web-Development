var num1=Math.floor(Math.random() * 6) + 1;

let image1=document.querySelectorAll('img')[0];


let newimage="images/dice"+num1+".png";

image1.setAttribute("src",newimage);


var num2=Math.floor(Math.random() * 6) + 1;

let image2=document.querySelectorAll('img')[1];


let newimage1="images/dice"+num2+".png";

image2.setAttribute("src",newimage1);

let h=document.querySelector('h1');
if(num1==num2)
{
   h.innerText='Math Draw';
}
else if(num1>num2)
{
    h.innerText='Player1 Wins';
}  
else
{
     h.innerText='Player2 Wins';
}