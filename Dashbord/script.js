// STUDENT SAMPLE DATA

const sampleStudents = [
    { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
    { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
    { id: 3, name: "Priya", subject: "Physics", mark: 76 },
    { id: 4, name: "Arun", subject: "Computer Science", mark: 65 },
    { id: 5, name: "Meena", subject: "Chemistry", mark: 88 },
    { id: 6, name: "Karthik", subject: "Mathematics", mark: 95 }
];

let students = sampleStudents.map(student => ({ ...student }));

// 1. FUNCTIONS

function getGrade(mark) {
    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";
    return "Needs Practice";
}

function getAverage() {
    if (students.length === 0) return 0;

    const total = students.reduce((sum, student) => sum + student.mark, 0);

    return (total / students.length).toFixed(1);
}

function getHighestMark() {
    if (students.length === 0) return 0;

    return Math.max(...students.map(student => student.mark));
}

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// 2. ARRAYS AND OBJECTS

function updateDashboard() {
    document.getElementById("totalStudents").textContent = students.length;

    document.getElementById("averageMarks").textContent = getAverage();

    document.getElementById("highestMark").textContent = getHighestMark();

    const subjects = [...new Set(students.map(student => student.subject))];

    document.getElementById("totalSubjects").textContent = subjects.length;

    updateSubjectFilter();
    displayStudents();
    displayAnalytics();
}

// 3. STRING METHODS AND SEARCH

function displayStudents() {
    const table = document.getElementById("studentTable");

    const query = document.getElementById("searchInput").value.trim().toLowerCase();

    const selectedSubject = document.getElementById("subjectFilter").value;

    const filteredStudents = students.filter(student => {
        const matchesSearch =
            student.name.toLowerCase().includes(query) ||
            student.subject.toLowerCase().includes(query);

        const matchesSubject =
            selectedSubject === "all" || student.subject === selectedSubject;

        return matchesSearch && matchesSubject;
    });

    table.innerHTML = "";

    if (filteredStudents.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;padding:30px;color:#999;">
                    No student records found.
                </td>
            </tr>
        `;
    }

    filteredStudents.forEach(student => {
        const row = document.createElement("tr");

        const cells = [
            { value: "STU" + String(student.id).padStart(3, "0"), className: "student-id" },
            { value: student.name, className: "student-name" },
            { value: student.subject },
            { value: student.mark + " / 100" }
        ];

        cells.forEach(cell => {
            const td = document.createElement("td");
            td.textContent = cell.value;
            if (cell.className) td.className = cell.className;
            row.appendChild(td);
        });

        const gradeCell = document.createElement("td");
        const gradeBadge = document.createElement("span");
        gradeBadge.className = "grade";
        gradeBadge.textContent = getGrade(student.mark);
        gradeCell.appendChild(gradeBadge);
        row.appendChild(gradeCell);

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteStudent(student.id));

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        table.appendChild(row);
    });

    document.getElementById("recordCount").textContent =
        `Showing ${filteredStudents.length} of ${students.length} records`;
}

// SUBJECT FILTER

function updateSubjectFilter() {
    const filter = document.getElementById("subjectFilter");

    const currentValue = filter.value;

    const subjects = [...new Set(students.map(student => student.subject))];

    filter.innerHTML = '<option value="all">All Subjects</option>';

    subjects.forEach(subject => {
        const option = document.createElement("option");
        option.value = subject;
        option.textContent = subject;
        filter.appendChild(option);
    });

    filter.value = subjects.includes(currentValue) ? currentValue : "all";
}

// ADD STUDENT

function openAddForm() {
    document.getElementById("add-student").scrollIntoView({
        behavior: "smooth"
    });

    document.getElementById("studentName").focus();
}

document.getElementById("studentForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const subject = document.getElementById("studentSubject").value.trim();
    const mark = Number(document.getElementById("studentMark").value);

    if (!name || !subject || !Number.isInteger(mark) || mark < 0 || mark > 100) {
        showToast("Please enter valid student details.");
        return;
    }

    const newStudent = {
        id: students.length > 0
            ? Math.max(...students.map(student => student.id)) + 1
            : 1,
        name: name,
        subject: subject,
        mark: mark
    };

    students.push(newStudent);

    this.reset();

    updateDashboard();

    showToast("Student record added successfully!");
});

// DELETE STUDENT

function deleteStudent(id) {
    const confirmDelete = confirm("Are you sure you want to delete this student?");

    if (!confirmDelete) return;

    students = students.filter(student => student.id !== id);

    updateDashboard();

    showToast("Student record deleted successfully!");
}

// ANALYTICS

function displayAnalytics() {
    const chart = document.getElementById("gradeChart");

    const grades = ["A+", "A", "B", "C", "D", "Needs Practice"];

    chart.innerHTML = "";

    grades.forEach(grade => {
        const count = students.filter(student => getGrade(student.mark) === grade).length;

        const percentage = students.length
            ? (count / students.length) * 100
            : 0;

        const row = document.createElement("div");
        row.className = "grade-row";

        const label = document.createElement("span");
        label.textContent = grade;

        const track = document.createElement("div");
        track.className = "grade-track";

        const fill = document.createElement("div");
        fill.className = "grade-fill";
        fill.style.width = percentage + "%";

        track.appendChild(fill);

        const countLabel = document.createElement("span");
        countLabel.textContent = count;

        row.append(label, track, countLabel);

        chart.appendChild(row);
    });
}

// SEARCH EVENTS

document.getElementById("searchInput").addEventListener("input", displayStudents);

document.getElementById("subjectFilter").addEventListener("change", displayStudents);

// 4. FILE HANDLING - EXPORT JSON

function exportData() {
    if (students.length === 0) {
        showToast("No records available to export.");
        return;
    }

    const jsonText = JSON.stringify(students, null, 2);

    const blob = new Blob([jsonText], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "student-records.json";

    link.click();

    URL.revokeObjectURL(url);

    showToast("Student records exported successfully!");
}

// IMPORT JSON

document.getElementById("importFile").addEventListener("change", async function(event) {
    const file = event.target.files[0];

    if (!file) return;

    try {
        const text = await file.text();

        const records = JSON.parse(text);

        if (!Array.isArray(records)) {
            throw new Error("Invalid format");
        }

        const validRecords = records.every(student =>
            student &&
            Number.isSafeInteger(student.id) &&
            student.id > 0 &&
            typeof student.name === "string" &&
            student.name.trim().length > 0 &&
            student.name.length <= 50 &&
            typeof student.subject === "string" &&
            student.subject.trim().length > 0 &&
            student.subject.length <= 50 &&
            Number.isInteger(student.mark) &&
            student.mark >= 0 &&
            student.mark <= 100
        );

        const uniqueIds = new Set(records.map(student => student.id));

        if (!validRecords || uniqueIds.size !== records.length) {
            throw new Error("Invalid student records");
        }

        students = records.map(student => ({
            ...student,
            name: student.name.trim(),
            subject: student.subject.trim()
        }));

        updateDashboard();

        showToast("Student records imported successfully!");

    } catch (error) {
        showToast("Invalid JSON file. Please select a valid file.");
    }

    event.target.value = "";
});

// RESET DATA

function resetData() {
    const confirmReset = confirm("Restore the original sample student records?");

    if (!confirmReset) return;

    students = sampleStudents.map(student => ({ ...student }));

    document.getElementById("searchInput").value = "";

    document.getElementById("subjectFilter").value = "all";

    updateDashboard();

    showToast("Sample student records restored!");
}

// DATE

document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

// INITIALIZE APPLICATION

updateDashboard();
