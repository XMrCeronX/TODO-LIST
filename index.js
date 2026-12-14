var todoList = []
var comdoList = [];
var remList = [];
var addButton = document.getElementById("add-button")
var todoInput = document.getElementById("todo-input")
var deleteAllButton = document.getElementById("delete-all")
var allTodos = document.getElementById("all-todos");
var deleteCompletedButton = document.getElementById("delete-completed")


// Добавление слушателей для кнопок 

addButton.addEventListener("click", add)
deleteAllButton.addEventListener("click", deleteAll)
deleteCompletedButton.addEventListener("click", deleteCompleted)


// Глобальный слушатель для щелчка мыши

document.addEventListener('click', (e) => {
    if (e.target.className.split(' ')[0] == 'complete' || e.target.className.split(' ')[0] == 'ci') {
        completeTodo(e);
    }
    if (e.target.className.split(' ')[0] == 'delete' || e.target.className.split(' ')[0] == 'di') {
        deleteTodo(e);
    }
    if (e.target.id == "all") {
        viewAll();
    }
    if (e.target.id == "rem") {
        viewRemaining();
    }
    if (e.target.id == "com") {
        viewCompleted();
    }

})

// Обработка нажатия enter

todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        add();
    }
});

// Обновляет все списки

function update() {

    comdoList = todoList.filter((ele) => {
        return ele.complete
    })

    remList = todoList.filter((ele) => {
        return !ele.complete
    })

    document.getElementById("r-count").innerText = todoList.length.toString();
    document.getElementById("c-count").innerText = comdoList.length.toString();

}

// Добавление задачи

function add() {
    var value = todoInput.value.trim();

    if (value === '') {
        alert("😮😮😮 Задача не должна быть с пустым текстом! 😮😮😮")
        return;
    }

    todoList.push({
        task: value,
        id: Date.now().toString(),
        complete: false,
    });

    todoInput.value = "";

    update();
    addinmain(todoList);
}

// Рендер главного списка элементов

function addinmain(todoList) {
    allTodos.innerHTML = ""
    todoList.forEach(element => {
        var x = `<li id=${element.id} class="todo-item">
    <p id="task"> ${element.complete ? `<strike>${element.task}</strike>` : element.task} </p>
    <div class="todo-actions">
                <button class="complete btn btn-success">
                    <i class=" ci bx bx-check bx-sm"></i>
                </button>

                <button class="delete btn btn-error" >
                    <i class="di bx bx-trash bx-sm"></i>
                </button>
            </div>
        </li>`
        allTodos.innerHTML += x
    });
}

// Удаление задачи по id

function deleteTodo(e) {
    // поиск id задачи
    var deleted = e.target.parentElement.parentElement.getAttribute('id');
    todoList = todoList.filter((ele) => {
        return ele.id != deleted
    })

    update();
    addinmain(todoList);

}

// Сделать задачу выполненной

function completeTodo(e) {
    var completed = e.target.parentElement.parentElement.getAttribute('id');
    todoList.forEach((obj) => {
        if (obj.id == completed) {
            if (obj.complete == false) {
                obj.complete = true
                e.target.parentElement.parentElement.querySelector("#task").classList.add("line");
            } else {
                obj.complete = false
                e.target.parentElement.parentElement.querySelector("#task").classList.remove("line");
            }
        }
    })

    update();
    addinmain(todoList);
}

// Удалить все задачи

function deleteAll(todo) {

    todoList = []

    update();
    addinmain(todoList);

}

// Удалить выполенные задачи

function deleteCompleted(todo) {

    todoList = todoList.filter((ele) => {
        return !ele.complete;
    })

    update();
    addinmain(todoList);

}

// Функции фильтрации

function viewCompleted() {
    addinmain(comdoList);
}

function viewRemaining() {
    addinmain(remList);
}

function viewAll() {
    addinmain(todoList);
}
