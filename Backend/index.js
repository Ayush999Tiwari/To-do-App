const { todo } = require('./db'); // imported todo from db
const { createtodo , updatetodo} = require('./types');// imported these files from from type folder
const express = require('express'); // imported express library 
const app = express();
const cors = require('cors');
app.use(express.json());
app.use(cors());
app.post("/todo", async function(req , res){ // for getting and creating datas
    try{
        const createpayload = req.body; // requsting inputs from body
        // by using safeparse input validation is done otherwise zod will throw error 
        const parsedpayload = createtodo.safeParse(createpayload);
        if(!parsedpayload.success){
            res.status(411).json({
                msg:"Please give right inputs",
            });
            return;
        }
        const newtodo = await todo.create({
            title: createpayload.title,
            description: createpayload.description,
            completed: false
        });
        res.json({
            msg: "Todo created",
            todo : newtodo
        });
    }
    catch (error) {
        console.error('Error in creating todod', error)
        res.status(500).jaon({
            msg: " Interval servor error"
        });

    }
});
app.get("/todo", async function(req,res){ // for getting requests
    const todos = await todo.find({})
        res.json({
            todos: todos
        })
    
});
app.put("/completed", async function(req,res){ // for updating todo as marking done or not
    const updatepayload = req.body;
    const parsedpayload = updatetodo.safeParse(updatepayload);
    if(!parsedpayload.success){
        res.status(411).json({
            msg : "You sent the wrong input",
        })
        return;
    }
    await todo.updateOne({
        id: req.body.id
    },{
        completed : true
    })
    res.json({
        msg : "Todo mark as completed"
    })
})
app.listen(3000,() => {
  console.log("Server is running on port 3000");
});
