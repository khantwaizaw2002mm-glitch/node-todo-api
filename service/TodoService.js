let Todos =require('../model/ToDo');
async function getAllToDos()
{
    return Todos.find();
}
async function getToDoById(id)
{
    let todo= await Todos.findById(id);
    console.log('get Todo by id',todo);
    return todo;
}
async function saveTodo(todo)
{
    let newToDo = new Todos(todo);
    return newToDo.save();
}

module.exports = {
    getAllToDos,
    getToDoById,
    saveTodo,
}