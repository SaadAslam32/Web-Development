//Write a function isPalindrome(str) that returns true if str is a palindrome.

const arr="abba";

let start=0;
let end=arr.length-1;

let flag=true;
while(start<=end)
{
    if(arr[start]!=arr[end])
    {
        flag=false;
        break;
    }
    start++;
    end--;
}
if(flag)
{
    console.log("yes\n");
}
else
{
    console.log("no\n");
}