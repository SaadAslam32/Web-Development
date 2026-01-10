function getdata(id) {
    return new Promise((resolve, reject) => {
        setTimeout
            (
                () => {
                    console.log('id', id);

                    //callback();
                    resolve(`id ${id} executed successfully\n`);
                }, 1000
            )
    })

}
//ab yeh function hum ko aik promise object return kr raha hy

//call back ki is mai zrorat nahi hy
//x = getdata(1);

//x ko ab aik promise milay ga is ko hum .then sy dekhein gy k koi kam hum ny krwana hy promise k resolve honay py tou

//x.then(()=>console.log('promise resolve\n'));

//last time callback mai hum calls backs use kr rahy thay lkn yahan py chainig kr sakty hein

/*x.then(() => {
    let y = getdata(2);

    y.then(()=>
    {
        let z=getdata(3);
        z.then(()=>{});
    })
}
)*/


//even more simple
/*getdata(5).then((data)=>
{
    console.log(data);
    getdata(4).then((data)=>
    {
        console.log(data);
        getdata(3).then((data)=>
        {
            console.log(data);
        })
    })
})*/

//it is more simple then callback hell

//even even simpler

getdata(5).then(()=>
{
    return getdata(4); //yeh promise return krey ga jis ko agla .then handle kr ley ga
}).then(()=>
{
    return getdata(3)
}).then(()=>{});