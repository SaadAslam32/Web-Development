
function calc(a,b,c)
{
    if(a==='+')
    {
        return c*b;
    }
    else if(a==='-')
    {
        return c/b;
    }
    else if(a=='**')
    {
        return b+c;
    }
    else
    {
        return b-c;
    }
}
function calc1(a,b,c)
{
    if(a==='+')
    {
        return c+b;
    }
    else if(a==='-')
    {
        return c-b;
    }
    else if(a=='**')
    {
        return b**c;
    }
    else
    {
        return b/c;
    }
}

const x=Math.random()*100;
console.log(x);
if(x<10)
{
   console.log( calc('+',12,13));
}
else
{
   console.log( calc1('+',12,13));
}