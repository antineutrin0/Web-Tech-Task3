const express=require('express');
const router=express.Router();
const {addtask,getalltask,getsingletask,updatetask,deletetask}=require('./crud');
const app=express();
const port=8080;

app.use(express.json());
router.post('/addtask', addtask);
router.put('/updatetask/:id', updatetask);
router.get('/getsingletask/:id', getsingletask);
router.get('/getalltask', getalltask);
router.delete('/deletetask/:id', deletetask);

app.use('/', router);  

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});
