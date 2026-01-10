
    const promise2=new Promise((resolve,reject)=>
    {
        //here you can write any server realted or aync function

        setTimeout(() => {
            console.log("your settime out executed");
            resolve({username:"Saad",email:"saad@gmail.com"}); //this will actually connnect to the .then() and here we can also pass the response (that we get from async function)
        }, 1000);
    });

    promise2.then((data)=>{console.log("you get the following data",data);})
            .catch((err)=>console.log(err));

