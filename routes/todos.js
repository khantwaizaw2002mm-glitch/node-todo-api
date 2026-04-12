var express = require('express');
const path = require('path');
const todos = require('../controller/TodoController');
var router = express.Router();


router.get('/',todos.getAllTodos);
router.get('/completed',todos.getAllCompletedTodos);
router.get('/:id',todos.getToDoById);
router.post('/',todos.createTodo);
router.put('/:id',todos.updateTodo);
router.delete('/:id',todos.deleteTodo);
/*
router.get('/download', (req, res,next) => {
    res.download('./public/data.txt');
});
router.get('/end', (req, res,next) => {
    res.send('End method');
    res.end();

});
router.get('/link', (req, res,next) => {
res.links({
    next: 'http://api.example.com/users?page=2',
    last: 'http://api.example.com/users?page=5'
    })
    res.end();
});
router.get('/location', (req, res,next) => {
    res.location('http://example.com');
    res.json({
        message: 'location in header'
    });
    res.end();
});

router.get('/admin', (req, res,next) => {
    res.redirect('./../../');
});
router.get('/custom-header', (req, res,next) => {
    res.set('Content-Type', 'text/html');
    res.set('Custom', 'something');
    res.send('Hello World');

});
router.get('/example/b', (req, res,next) => {
    console.log('the response will be sent by the next function...')
    next();
}, (req,res) =>{
    res.send('Hello world');
})*/
module.exports = router;