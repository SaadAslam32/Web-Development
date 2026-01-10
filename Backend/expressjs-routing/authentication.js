let mytoken1="12345";
let checktokenForHome=(req,res,next)=>
    {
        if(req.query.token1=="" || req.query.token1==undefined)
        {
            res.send(
                {
                    status:0,
                    msg:"please get the home token first\n"
                }
            );
        }
        if(req.query.token1!=mytoken1)
        {
            res.send(
                {
                    status:0,
                    msg:"please enter the correct home token first\n"
                }
            );
        }
        next(); //if token is correct then it can access
    }

    module.exports=checktokenForHome