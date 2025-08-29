const express=require('express');
const { LocalStorage } = require("node-localstorage");
const localStorage = new LocalStorage("./scratch");


const app=express();
const port=8080;

app.use(express.json());

app.use()

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});
