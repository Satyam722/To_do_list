//// Step 1: Get references to our HTML elements

const taskInput =document.getElementById('taskInput');
const addBtn=document.getElementById('addBtn');
const taskList =document.getElementById('taskList');

// Step 2 create an array to store our task

let tasks=[];

//step 3: function to add new task
function addTask(){
  // Get the text from input field and remove extra spaces
const taskText =taskInput.ariaValueMax.trim();

 // check if the input is empty 
  if(taskText===''){
    alert('Please enter a task');
    return ;
  }
  const newTask={
    id:Date.now(),//Unique ID using current timestamp
    text: taskText,
    completed:false
  };
     // Add the new task to our tasks array
     tasks.push(newTask);

     //clear the input field
       taskInput.value = '';
    
    // Update the display
    renderTasks();
}

// Step 4: Function to display tasks
function renderTasks() {
    // Clear the current list
    taskList.innerHTML = '';
    
    // Loop through each task and create HTML for it
    tasks.forEach(task => {
        const taskItem = document.createElement('li');
        taskItem.innerHTML = `
            <span>${task.text}</span>
            <button onclick="deleteTask(${task.id})">Delete</button>
        `;
        taskList.appendChild(taskItem);
    });
}

// Step 5: Function to delete a task
function deleteTask(id) {
    // Filter out the task with the matching ID
    tasks = tasks.filter(task => task.id !== id);
    
    // Update the display
    renderTasks();
}

// Step 6: Make the button work
addBtn.addEventListener('click', addTask);

// Step 7: Also allow pressing Enter key to add tasks
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }

});
