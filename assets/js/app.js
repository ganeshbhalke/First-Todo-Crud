const cl = console.log;

const todoForm=document.getElementById('todoForm')
const todoItem=document.getElementById('todoItem')
const addTodoBtn=document.getElementById('addTodoBtn')
const updateTodoBtn=document.getElementById('updateTodoBtn')

const todoArr=[

{
	todoItem:"Angular",
	todoId:123
},
{
	todoItem:"Javascript",
	todoId:1234
},
{
	todoItem:"CSS",
	todoId:12345
}
]


const createLists=(arr)=>{
	let result="";
	arr.forEach((todo)=>{
		result +=` <li class="list-group-item d-flex justify-content-between" id="${todo.todoId}">
		<strong>${todo.todoItem}</strong>
		<div>
		<i class="fa-solid fa-pen-to-square text-success" onclick="onEdit(this)"></i>
	      <i class="fa-solid fa-trash text-danger" onclick="onRemove(this)"></i>
		</div>
		</li>
		`
	})
	todoList.innerHTML=result
	}
	createLists(todoArr)

function onRemove(ele){
	let REMOVE_ID=ele.closest('li').id
	cl(REMOVE_ID)
	let conformation=confirm(`Are you sure Remove this Todo with Id ${REMOVE_ID}`)
	
	if(conformation){
	let gana=todoArr.findIndex(t => t.todoId === REMOVE_ID)
	// cl(gana)
	
	todoArr.splice(gana,1)
	ele.closest('li').remove()
	
	 Swal.fire({
		 title:"Removed todoList Successfully!!!",
		 icon:"success",
		 timer:1500
	 })
}
}

let EDIT_ID="";
function onEdit(ele){
	EDIT_ID=ele.closest('li').id
	
	let ganaobj = todoArr.find(t => t.todoId === +EDIT_ID)
	if(!ganaobj)return;
	
	todoItem.value = ganaobj.todoItem
	
	updateTodoBtn.classList.remove('d-none')
	addTodoBtn.classList.add('d-none')
}


function onupdateTodo(ele){
   let UPDATE_TODO={
	   todoItem:todoItem.value,
	   todoId:+EDIT_ID
   }
   
   let ganaindex=todoArr.findIndex(t =>{
	   return t.todoId === +EDIT_ID
   })
   
   todoArr[ganaindex] =UPDATE_TODO
   
   updateTodoBtn.classList.add('d-none')
   addTodoBtn.classList.remove('d-none')
   let li=document.getElementById(EDIT_ID).firstElementChild
   li.innerText=UPDATE_TODO.todoItem
   
    Swal.fire({
		 title:"Updated todoList Successfully!!!",
		 icon:"success",
		 timer:1500
	 })
	 todoForm.reset()
}


function onSubEve(eve){
	eve.preventDefault()
	// cl(eve
	
	let TODOOBJ={
		todoItem:todoItem.value,
		todoId:Date.now().toString()
	}
	
	todoForm.reset()
	todoArr.push(TODOOBJ)
	createLists(todoArr)
	
	let li=document.createElement('li').id
	li.id=todoItem.TODOOBJ
	
	li.className=`list-group-item d-flex justify-content-between`
	
	li.innerHTML=`
	 <strong>JS</strong>
	 <div>
	 <i class="fa-solid fa-pen-to-square" onclick="onEdit(this)"></i>
	 <i class="fa-solid fa-trash" onclick="onRemove(this)"></i>
	 </div>
	 `
	 todoList.append(li)
	 
	 Swal.fire({
		 title:"Add New Todo Successfully!!!",
		 icon:"success",
		 timer:1500
	 })
	
}











updateTodoBtn.addEventListener('click',onupdateTodo)
todoForm.addEventListener('submit',onSubEve)