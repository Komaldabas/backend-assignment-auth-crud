const express = require("express");
const router = express.Router();
const Task= require("../models/Task");
const {verifyToken}=require("./middleware");

//1. CREATE A TASK(POST/api/tasks)
router.post("/",verifyToken,async(req ,res)=>{
    try {
        const{ title, description}= req.body;
        const newTask= new Task({
            title,
            description,
            user: req.user.id,
});
const savedTask=await newTask.save();
res.status(201).json(savedTask);
}catch(err){
    res.status(500).json({error:err.message});
}
});
//2. GET ALL TASKS (User can see themselves, admin can see anyone)
router.get ("/",verifyToken,async(req ,res)=>{
    try{
        if( req.user.role==="admin"){
            const allTasks=await Task.find().populate("user","username email");
            return res.json(allTasks);

        }
        const userTasks=await Task.find({user:req.user.id});
        res.json(userTasks);
    } catch (err){
        res.status(500).json({error: err.message});

    }

});
// 3. UPDATE A TASK(PUT /api/tasks/:id)
router.put("/:id", verifyToken, async(req ,res)=>{
    try{
        const task= await Task.findById(req.params.id);
        if (!task) return res.status(404).json({message:"Task not found"});

        //check if owner or admin
        if(task.user.toString() !==req.user.id && req.user.role !=="admin") {
            return res.status(403).json({message: "Not authorized to update this task"});
 }
        const updatedTask= await Task.findByIdAndUpdate(req.params.id,req.body,{new: true});
        res.json(updatedTask);
    } catch (err){
     res.status(500).json({error:err.message});
    }
});


//4. DELETE A TASK(DELETE/api/tasks/:id)
router.delete("/:id",verifyToken,async(req ,res)=> {
    try{
        const task=await Task.findById(req.params.id);
        if (!task) return res.status(404).json({message:"Task not found"});
        
            
            //Check if owner or admin
if ( task.user.toString() !==req.user.id && req.user.role !=="admin"){
    return res.status(403).json({message: "Not authorized to delete this task"});
}
await Task.findByIdAndDelete(req.params.id);
   res.json({message:"Task deleted successfully"});
} catch (err){
 res.status(500).json({error: err.message});
        }
    });
    module.exports=router;