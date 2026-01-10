//yeh masla hum ko async programming mai aata hy jb hum callback function k ander dosra call back krty hein
//means nested call back sy
//yeh code ko mushkl kr deta hy 
//



/*function getdata(id)
{
    setTimeout
    (
        ()=>{
            console.log('id',id);
        },1000
    )
}

getdata(5);

getdata(4); 

*/

//agar is ko is tarah krein gy tou bacause it is async the getdata(4)will not wait for the first getdata to complete so we have to make a call here 


function getdata(id ,callback)
{
    setTimeout
    (
        ()=>{
            console.log('id',id);

            callback();
        },1000
    )
}

//yahan py hum call back krna hy matlb function ko as a argument pass krna hy tou q k hamary pass function jo call hoga wo bhe dobara getdata ka hy
//but getdata need arguments so we will define an arrow function here which will call the getdata insdie it
getdata(4,()=>
{
    getdata(5,()=>
    {
        getdata(6,()=>
        {
            getdata(7,()=>{});
        });
    });
})

//ab dekhein tou yeh aik bahot hee complex shape bann gayi hy aur code ko samjha mushkil hy
//basically isi ko kehty hein callback hell

//is problem ko pyramid of dom bhe kehty hein

//acha ab is k solution k liay hum use krty hein promise aur promise chaining 
//visit to promises