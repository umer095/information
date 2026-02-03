import express from 'express'
const app = express();

app.set('view engine','ejs')
app.get("/users",(req,resp)=>{
   resp.render('user');
});

app.listen(3100);
console.log("servar is run")


