let express = require("express");
const checktokenForHome = require("./authentication");
let app = express();
require("dotenv").config();
app.use(express.json()); //this is default middleware

//now we are going to create our own middle ware
let mytoken="12345";
let checktoken=(req,res,next)=>
{
    if(req.query.token=="" || req.query.token==undefined)
    {
        res.send(
            {
                status:0,
                msg:"please get the token first\n"
            }
        );
    }
    if(req.query.token!=mytoken)
    {
        res.send(
            {
                status:0,
                msg:"please enter the correct token first\n"
            }
        );
    }
    next(); //if token is correct then it can access
}
//app.use(checktoken); //now the app will use the token for authentication 

app.get('/',checktokenForHome, (req, res) => { //here the token is imported and authentication is applied on the home
    res.send("Welcome to Home Page");
});

app.post('/news', (req, res) => {
    console.log(req.body);
    res.json({
        message: "Welcome to News page",
        data: req.body
    });
});

app.post('/query', (req, res) => {
    res.send
        (
            
            {
                status:1,
                msg:"Login Api",
                queryData:req.query
            }

        );
});

app.listen(process.env.PORT, () => console.log("Server is running on localhost:3000"));
