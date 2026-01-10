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