const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://ayvsht999:ayush999@cluster0.wrgswkq.mongodb.net/');
const todoSchema = new mongoose.Schema({
    title : String,
    description : String,
    completed : Boolean
});
const todo = mongoose.model('todoapp', todoSchema);
module.exports = {
   todo :  todo
}    
