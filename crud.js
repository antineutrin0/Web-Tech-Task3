const { LocalStorage } = require("node-localstorage");
const localStorage = new LocalStorage("./scratch");

const addtask=async (req, res) => {
    const {id,title,description,status}=req.body;
    const task = {
        id: id,
        title: title,
        description: description,
        status: status
    };
    try {
        let tasks=localStorage.getItem("tasks")||"[]";
        tasks=JSON.parse(tasks);
        tasks.push(task);
        localStorage.setItem("tasks", JSON.stringify(tasks));
        res.status(201).json({ message: "Task added successfully" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}

const getalltask=async(req,res)=>{
    try {
        let tasks=localStorage.getItem("tasks")||"[]";
        tasks=JSON.parse(tasks);
        res.status(201).json(tasks);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}

const getsingletask=async(req,res)=>{
    const id=req.params.id;
    let tasks=localStorage.getItem("tasks")||"[]";
    tasks=JSON.parse(tasks);
    const task=tasks.find((task)=>task.id==id); 
    try {
        res.status(201).json(task);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}

const updatetask=async(req,res)=>{
    const id=req.params.id;
    const {title,description,status}=req.body;
    let tasks=localStorage.getItem("tasks")||"[]";
    tasks=JSON.parse(tasks);
    tasks.map((task)=>{
        if(task.id==id){
            task.title=title;
            task.description=description;
            task.status=status;
        }
    });
   try { 
    localStorage.setItem("tasks", JSON.stringify(tasks));
    res.status(201).json({message:"Task updated successfully"});
   } catch (err) {
    res.status(400).json({ message: err.message });
   }
}

const deletetask=async(req,res)=>{
    const id=req.params.id;
    let tasks=localStorage.getItem("tasks")||"[]";
    tasks=JSON.parse(tasks);
    tasks=tasks.filter((task)=>task.id!=id);
    try {
        localStorage.setItem("tasks", JSON.stringify(tasks));
        res.status(201).json({message:"Task deleted successfully"});
    } catch (err) {
        res.status(400).json({ message: err.message });
    } 
}  


module.exports={addtask,getalltask,getsingletask,updatetask,deletetask};