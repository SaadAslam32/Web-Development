
    const promise2=new Promise((resolve,reject)=>
    {
        //here you can write any server realted or aync function

        setTimeout(() => {
            console.log("your settime out executed");
            let error=true;
            if(!error)
            resolve({username:"Saad",email:"saad@gmail.com"}); //this will actually connnect to the .then() and here we can also pass the response (that we get from async function)
            else
            {
                reject("something went wrong\n")
            }
        }, 1000);
    });

    promise2.then((data)=>{console.log("you get the following data",data);})
            .catch((err)=>console.log(err)).finally(()=>console.log("either your promise resolved or your promise failed\n"));

