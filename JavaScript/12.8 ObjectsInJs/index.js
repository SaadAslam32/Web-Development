let obj={
    name:
    {
        firstname:"Saad",
        lastname:"Aslam"
    },
    "Roll no":"23L0992",
    "email":"saad@gmail.com"

}

//console.log(obj["name"]); //can access this way

//console.log(obj.name);

const obj1={
    "address":"lahore",
    "Lover":"tea lover"
}

const objet2={...obj,...obj1}; //this is separator function that combines the objects 

//console.log(objet2);
//also
const obj2=Object.assign({},obj,obj1); //here the first one is the target and other are asssigned to the project
console.log(obj2); 

arr=[
    {name:"Saad",
    class:"2nd year",

    },
    {
        friend:"noone",
        
    }
];

//console.log(arr[0].name)

                    //here we are defining the function for the objects
obj.greeting=()=>{return "hello saad"};

//console.log(obj.greeting());


//destructire the object (used in react and backend)

const {name:myname}=obj;
//console.log(myname);


//we can print the keys and also the values of the objects by some way 

console.log(Object.keys(obj)); //this return the keys in the array format

console.log(Object.values(obj));