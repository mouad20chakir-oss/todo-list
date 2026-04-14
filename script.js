const darkMode = document.getElementsByClassName('dark');
const addTask = document.getElementById('add-btn');
const input = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const delet = document.getElementsByClassName('dlt');



darkMode[0].addEventListener('click', () => {    document.body.classList.toggle('dark-mode');
});

addTask.addEventListener('click', () => {
    let task = input.value;
    taskList.innerHTML += `<li><input type="checkbox"> ${task} <button class="dlt">🚮</button></li>`;
    input.value = '';
})

delet[0].addEventListener('click', () => {    taskList.innerHTML = '';
});