//is mai hum function k ander function ko as argument pass karte hain
//aur phir function ke andar us function ko call karte hain
//is ko hum callback function kehte hain

function add(a,b)
{
    return a+b;
}

function calculate(a,b,Operation)
{
   return Operation(a,b) //yahan py hum operation ko as an argument pass kr rahy hein aur phir us ko ander call kr rahy hein
}

//yahan hum call krein gy calculate ko
//is mai 2 params tou koi digit hoon gy aur next koi bhe function hoga

//third parameter ksii bhe function ka hum refernece pass kr saktt hein ya ussi function ko deifne bhe kr sakty hein

//passing as reference of add

x=calculate(2,3,add);
console.log(x);

//here defining the function

x=calculate(3,4,function(a,b)
                {
                    return a-b;
                });
console.log(x);  

//more simple by arrow function if not want to define the whole shit

x=calculate(5,4,(a,b)=>
{
    return a*b;
});

 console.log(x);