const todoService = require('./../service/TodoService');

async function getAllTodos(req, res,next)
{
 //   console.log('User ',req.user);
    let todos = await todoService.getAllToDos();
    console.log('getAllTodos', todos);
    res.json(todos);
}
async function getToDoById(req, res, next)
{
   let todoId = req.params.id;
   try
   {
       let todo = await todoService.getToDoById(todoId);
       if(!todo)
       {
           res.status(400).json({
               error:'ToDo not found',
           });
       }
       else
       {
           res.json(todo);
       }
   }
   catch(e)
   {
       res.status(400).json({
           error:'ToDo not found',
       });
   }
}
async function createTodo(req, res, next){
    console.log('ToDo Routers post', req.body);
    try{
        const todo = await todoService.saveTodo(req.body);
        if(!todo) throw Error('Cannot save todo');
        await res.status(201).json(todo);
    }
    catch(err)
    {
        console.log(err);
        await res.status(400).json({message: err})
    }
}
module.exports = {
    getAllTodos,
    getToDoById,
    createTodo,
};