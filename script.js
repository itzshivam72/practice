const addBtn =document.getElementById("add-btn")
const todoInput = document.getElementById("todo-input");

const todoItemsContainer = document.getElementById("todo-item");

addBtn.addEventListener("click", ()=>{
    const value = todoInput.value;
    console.log(value);


const li = document.createElement("li");
li.innerText = value;
console.log(li);

const delbutton = document.createElement("button");
delbutton.innerText = "X";

li.appendChild(delbutton);

todoItemsContainer.appendChild(li);

delbutton.addEventListener("click", ()=>{
    li.remove();
});
});
