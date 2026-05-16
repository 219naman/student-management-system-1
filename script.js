const studentName = document.getElementById("studentName");
const studentMarks = document.getElementById("studentMarks");
const addBtn = document.getElementById("addBtn");
const tableBody = document.getElementById("tableBody");

let students = [];

addBtn.addEventListener("click", addStudent);

function addStudent() {

    const name = studentName.value.trim();
    const marks = studentMarks.value.trim();

    if (name === "" || marks === "") {
        alert("Please fill all fields");
        return;
    }

    const studentData = {
        name: name,
        marks: marks
    };

    students.push(studentData);

    displayStudents();

    studentName.value = "";
    studentMarks.value = "";
}

function displayStudents() {

    tableBody.innerHTML = "";

    students.forEach((student, index) => {

        const row = `
            <tr>
                <td>${student.name}</td>
                <td>${student.marks}</td>
                <td>
                    <button class="delete-btn"
                    onclick="deleteStudent(${index})">
                    Delete
                    </button>
                </td>
            </tr>
        `;

        tableBody.innerHTML += row;
    });
}

function deleteStudent(index) {

    students.splice(index, 1);

    displayStudents();
}