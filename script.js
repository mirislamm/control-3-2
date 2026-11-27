
let students = [
    { id: 1, name: "Алина", score: 95 },
    { id: 2, name: "Бекзат", score: 72 },
    { id: 3, name: "Даниэль", score: 48 }
];

let nextId = 4;


function addStudent() {
    const nameInput = document.getElementById("name");
    const scoreInput = document.getElementById("score");

    const name = nameInput.value.trim();
    const score = Number(scoreInput.value);

    if (name === "") {
        alert("Введите имя студента!");
        return;
    }

    if (
        scoreInput.value === "" ||
        !Number.isFinite(score) ||
        score < 0 ||
        score > 100
    ) {
        alert("Введите балл от 0 до 100!");
        return;
    }

    students.push({
        id: nextId++,
        name: name,
        score: score
    });

    nameInput.value = "";
    scoreInput.value = "";

    showMessage();
    ren();
}


function deleteStudent(id) {
    students = students.filter(function (student) {
        return student.id !== id;
    });

    ren();
}

function ren() {
    const list = document.getElementById("list");
    const search = document
        .getElementById("search")
        .value
        .trim()
        .toLowerCase();

    const sortSelect = document.getElementById("sort");
    const sortId = sortSelect.options[sortSelect.selectedIndex].id;

    list.innerHTML = "";

    let filtered = students.filter(function (student) {
        return student.name.toLowerCase().includes(search);
    });

    if (sortId === "sortHigh") {
        filtered.sort(function (a, b) {
            return b.score - a.score;
        });
    }

    if (sortId === "sortLow") {
        filtered.sort(function (a, b) {
            return a.score - b.score;
        });
    }

    filtered.forEach(function (student) {
        const div = document.createElement("div");

        div.className = "student";

        div.innerHTML = `
                <span>
                    ${student.name} - ${student.score} баллов
                </span>

                <button class="delete" data-student-id="${student.id}">
                    Удалить
                </button>
            `;

        list.append(div);
    });

    update();
}

function update() {
    document.getElementById("count").textContent =
        students.length;

    const total = students.reduce(function (sum, student) {
        return sum + student.score;
    }, 0);

    let average = 0;

    if (students.length > 0) {
        average = total / students.length;
    }

    document.getElementById("average").textContent =
        average.toFixed(1);
}

function showMessage() {
    const message = document.getElementById("message");

    message.textContent = "Студент успешно добавлен!";

    setTimeout(function () {
        message.textContent = "";
    }, 3000);
}

function updateClock() {
    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleString("ru-RU");
}

document.getElementById("addBtn")
    .addEventListener("click", addStudent);

document.getElementById("search")
    .addEventListener("input", renderStudents);

document.getElementById("sort")
    .addEventListener("change", renderStudents);

document.getElementById("list")
    .addEventListener("click", function (event) {
        const deleteBtn = event.target.closest(".delete");

        if (deleteBtn) {
            deleteStudent(Number(deleteBtn.dataset.studentId));
        }
    });

setInterval(updateClock, 1000);

function cr() {
    let id = 0;

    return function () {
        return ++id;
    };
}

const minScore = min => student => student.score >= min;

function sumScores(arr, index = 0) {
    if (index === arr.length) {
        return 0;
    }

    return arr[index] + sumScores(arr, index + 1);
}

updateClock();
renderStudents();

