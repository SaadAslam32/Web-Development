
    const promise1=new Promise((resolve,reject)=>
    {
        //here you can write any server realted or aync function

        setTimeout(() => {
            console.log("your settime out executed");
            resolve(); //this will actually connnect to the .then() and here we can also pass the response (that we get from async function)
        }, 1000);
    });

    promise1.then(()=>{console.log("your promise run successfully\n")})
            .catch((err)=>console.log(err));

