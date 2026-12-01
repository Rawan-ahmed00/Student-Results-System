
class Student {

    #subject1;
    #subject2;
    #subject3;
    #attendance;

    constructor(name, subject1, subject2, subject3, attendance) {

        this.name = name;

        this.subject1 = subject1;
        this.subject2 = subject2;
        this.subject3 = subject3;
        this.attendance = attendance;
    }

    set subject1(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("Subject 1 must be between 0 and 100");
        }

        this.#subject1 = Number(value);
    }

    set subject2(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("Subject 2 must be between 0 and 100");
        }

        this.#subject2 = Number(value);
    }

    set subject3(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("Subject 3 must be between 0 and 100");
        }

        this.#subject3 = Number(value);
    }

    set attendance(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("Attendance must be between 0 and 100");
        }

        this.#attendance = Number(value);
    }

    get subject1() {
        return this.#subject1;
    }

    get subject2() {
        return this.#subject2;
    }

    get subject3() {
        return this.#subject3;
    }

    get attendance() {
        return this.#attendance;
    }

    getAverage() {
        return (this.#subject1 + this.#subject2 + this.#subject3) / 3;
    }

}
    


let studentsList = [];


let studentName = document.getElementById("studentName");
let subject1 = document.getElementById("subject1");
let subject2 = document.getElementById("subject2");
let subject3 = document.getElementById("subject3");
let attendance = document.getElementById("attendance");

let addStudentBtn = document.getElementById("addStudent");
let errorMessage = document.getElementById("errorMessage");
let studentsContainer = document.getElementById("studentsList");
let mercyBtn = document.getElementById("mercyBtn");
let report = document.getElementById("report");



addStudentBtn.onclick = function() {

    try {

        errorMessage.style.display = "none";

        let student = new Student(
            studentName.value,
            subject1.value,
            subject2.value,
            subject3.value,
            attendance.value
        );

        studentsList.push(student);

        studentsContainer.innerHTML += `
            <li class="list-group-item">
                ${student.name}
            </li>
        `;

        studentName.value = "";
        subject1.value = "";
        subject2.value = "";
        subject3.value = "";
        attendance.value = "";

    } catch (error) {

        errorMessage.style.display = "block";
        errorMessage.textContent = error.message;

    }

};



mercyBtn.onclick = function() {

    // Get students who have an average between 40 and 49
    let weakStudents = studentsList.filter(function(student) {
        return student.getAverage() >= 40 && student.getAverage() <= 49;
    });

    // Add 5 mercy marks to each student
    let updatedStudents = weakStudents.map(function(student) {
        return {
            name: student.name,
            newAverage: student.getAverage() + 5
        };
    });

    // Calculate the general average
    let totalAverage = updatedStudents.reduce(function(total, student) {
        return total + student.newAverage;
    }, 0);

    let generalAverage = 0;

    if (updatedStudents.length > 0) {
        generalAverage = totalAverage / updatedStudents.length;
    }



    if (updatedStudents.length === 0) {

        report.innerHTML = `
            <p class="text-danger">
                No students are eligible for the mercy committee.
            </p>
        `;

    } else {

        report.innerHTML = `
            <h5>Mercy Committee Results</h5>

            <p>
                Number of students:
                ${updatedStudents.length}
            </p>

            <h6>Students:</h6>

            <ul>
                ${updatedStudents.map(function(student) {
                    return `
                        <li>
                            ${student.name} -
                            New Average: ${student.newAverage.toFixed(2)}
                        </li>
                    `;
                }).join("")}
            </ul>

            <p>
                General Average After Mercy:
                <strong>${generalAverage.toFixed(2)}</strong>
            </p>
        `;

    }


};

console.log(mercyBtn);