
    const promise1=new Promise((resolve,reject)=>
    {
        //here you can write any server realted or aync function

        setTimeout(() => {

            let error=false;
            if(!error)
            resolve({name:"Saad",email:"saadcadet98@gmail.com"}); //this will actually connnect to the .then() and here we can also pass the response (that we get from async function)
            else
            {
                reject("something went wrong\n");
            }
        }, 1000);
    });

    // promise1.then(()=>{console.log("your promise run successfully\n")})
    //         .catch((err)=>console.log(err));

    let Result= async function () 
    {
        try
        {
            const data=await promise1; //an object not function
            const {name}=data;
            // console.log(name);
            // console.log(data);
            return data;

        }
        catch(err)
        {
            console.log(err);
        }
    }
    Result();
    // Result().then((data)=>{console.log(data)});// because Result will get promise return data will give promise we can handle it using .then() same as chaining
    
    //chaining
    promise1.then((data)=>data.name)
            .then((name)=>console.log(name))
            .catch((err)=>console.log(err));