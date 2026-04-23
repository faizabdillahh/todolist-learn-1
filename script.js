const input_task = document.querySelector('.input-task');
const add_task_btn = document.querySelector('.btn-add');
const task_list = document.querySelector('.task-list');
let tasks = [];

/* add_task_btn.addEventListener('click', function () {
    value = input_task.value.trim();
    if (value === '') {
        alert('Please enter a task');
        return;
    }
    const task_item = document.createElement('li');
    task_item.classList.add('task-item');
    task_item.append(value);
    task_list.appendChild(task_item);
    input_task.value = '';

    const delete_btn = document.createElement('button');
    delete_btn.classList.add('btn-delete');
    delete_btn.append('Delete');
    task_item.appendChild(delete_btn);
    delete_btn.addEventListener('click', function () {
        task_list.removeChild(task_item);
    });

    done_btn = document.createElement('button');
    done_btn.classList.add('btn-done');
    done_btn.append('Done');
    task_item.appendChild(done_btn);
    done_btn.addEventListener('click', function () {
        task_item.classList.toggle('done');
    });
});
 */
/* // function addTask() {
//     const value = input_task.value.trim();
//     if (value === '') {
//         alert('Please enter a task');
//         return;
//     }
//     createTaskElement(value);
//     input_task.value = '';
//     createDeleteButton(task_list.lastChild);
//     createDoneButton(task_list.lastChild);

// }
// function createTaskElement(value) {
//     const task_item = document.createElement('li');
//     task_item.classList.add('task-item');
//     task_item.append(value);
//     task_list.appendChild(task_item);
// }
// function createDeleteButton(task_item) {
//     const delete_btn = document.createElement('button');
//     delete_btn.classList.add('btn-delete');
//     delete_btn.append('Delete');
//     task_item.appendChild(delete_btn);
//     delete_btn.addEventListener('click', function () {
//         task_list.removeChild(task_item);
//     });
//     return delete_btn;
// }
// function createDoneButton(task_item) {
//     const done_btn = document.createElement('button');
//     done_btn.classList.add('btn-done');
//     done_btn.append('Done');
//     task_item.appendChild(done_btn);
//     done_btn.addEventListener('click', function () {
//         task_item.classList.toggle('done');
//     });
//     return done_btn;
// }
// add_task_btn.addEventListener('click', addTask);
 */
function addTask() {
    const value = input_task.value.trim();
    if (value === '') {
        alert('please enter a task');
        return;
    }
    tasks.push({
        id: Date.now(),
        name: value,
        done: false
    });
    input_task.value = '';
    renderTasks();
}
function renderTasks() {
    task_list.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.classList.add('task-item');
        
        if (task.done) {
            li.classList.add('done');
        }
        
        const delete_btn = document.createElement('button');
        delete_btn.classList.add('btn-delete');
        delete_btn.textContent = 'Delete';
        delete_btn.addEventListener('click', function(){
            deleteTask(task.id);
        });

        const done_btn = document.createElement('button');
        done_btn.classList.add('btn-done');
        done_btn.textContent = 'Done';
        done_btn.addEventListener('click', function(){
            toggleDone(task.id);
        });

        const span = document.createElement('span');
        span.textContent = task.name;

        li.append(span, delete_btn, done_btn);
        task_list.appendChild(li);
    });
}
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}
function toggleDone(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return {
                ...task,
                done: !task.done
            };
        }
        return task;
    });
    renderTasks();
}
add_task_btn.addEventListener('click', addTask);