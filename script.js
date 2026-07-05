let students = JSON.parse(localStorage.getItem("students")) || [];
displayStudents();

function addStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let course = document.getElementById("course").value;

    if (name === "" || roll === "" || course === "") {
        alert("Please fill all fields");
        return;
    }

    students.push({ name, roll, course });

    localStorage.setItem("students", JSON.stringify(students));

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("course").value = "";

    displayStudents();
    document.getElementById("message").innerHTML = "✅ Student Added Successfully!";

setTimeout(function () {
    document.getElementById("message").innerHTML = "";
}, 2000);
}

function displayStudents() {
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach((student, index) => {
        table.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>${student.course}</td>
            <td>
                <button onclick="deleteStudent(${index})">Delete</button>
            </td>
        </tr>`;
        document.getElementById("count").innerText = students.length;
    });
}

function deleteStudent(index) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
}
function logout() {
    if (confirm("Do you want to logout?")) {
        window.location.href = "login.html";
    }
}