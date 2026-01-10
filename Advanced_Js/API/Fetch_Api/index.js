
   
    // let Result= async function () 
    // {
    //     try
    //     {
    //         const data=await fetch("https://api.github.com/users/hiteshchoudhary");
    //         const d=await data.json();
            
    //         console.log(d);

    //     }
    //     catch(err)
    //     {
    //         console.log(err);
    //     }
    // }
 
    // Result();
   
    fetch("https://api.github.com/users/hiteshchoudhary").then((data)=>data.json())
                                                         .then((data)=>console.log(data))
                                                         .catch((err)=>console.log(err));