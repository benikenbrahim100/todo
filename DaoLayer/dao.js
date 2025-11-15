const {users}           = require('../DataLayer/users');
const {authorizedUsers} = require('../DataLayer/authorizedUsers');

function connectDB() {
  return TodoSingleton.getTodoInstance();
}

function disconnectDB() {
  return null;
}

function createTodo(todo) {
  var db = connectDB();
  db.addTodo(todo);
  db = disconnectDB();
}

function readTodo() {
  return ;
}
 
function readAllTodos() {
  var db = connectDB();
  const result = db.getTodos();
  db = disconnectDB();
  return result;
}

function updateTodo() {
  return ;
}

function deleteTodo() {
  return ;
}

function findUser(username) {
  return users.find(user => user.username === username);
}

function findUserById(id) {
  return users.find(user => user.id === id);
}

function userHasRole(user) {
  if (authorizedUsers.includes(user.role))
     return true;
  return false;
}

module.exports = { createTodo, readTodo, readAllTodos, updateTodo, deleteTodo, 
                   findUser, findUserById, userHasRole };
