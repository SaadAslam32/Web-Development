const obj=
{
   "adjective":{
    "first":"crazy",
    "second":"amazing",
    "third":"Fire"
   },
   "shop name":{
    "first":"engine",
    "second":"food",
    "third":"Garments"
   },
   "AnotherWord":
   {
    "first":"Bros",
    "second":"Limited",
    "third":"Hub"
   }
}

let r1=Math.random()*100;
let r2=Math.random()*100;
let r3=Math.random()*100;

r1%=3;
r2%=3;
r3%=3;
let s="";
if(r1<=1)
{
    s+=obj["adjective"]["first"];
}
else if(r1>1 && r1<=2)
{
    s+=obj["adjective"]["second"];
}
else
{
    s+=obj["adjective"]["third"];
}

if(r2<=1)
{
    s+=obj["shop name"]["first"];
}
else if(r1>1 && r1<=2)
{
    s+=obj["shop name"]["second"];
}
else
{
    s+=obj["shop name"]["third"];
}

if(r1<=1)
{
    s+=obj["AnotherWord"]["first"];
}
else if(r1>1 && r1<=2)
{
    s+=obj["AnotherWord"]["second"];
}
else
{
    s+=obj["AnotherWord"]["third"];
}

console.log(s);