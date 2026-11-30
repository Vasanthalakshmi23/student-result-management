import { useState } from "react";
function App() {

    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");

    const [name, setName] = useState("");
    const [roll, setRoll] = useState("");
    const [marks, setMarks] = useState(["", "", "", "", ""]);
    const [editIndex, setEditIndex] = useState(-1);

    function calculate() {

        let total = 0;

        for (let i = 0; i < 5; i++) {
            total += Number(marks[i]);
        }

        let percentage = total / 5;

        let grade;

        if (percentage >= 90)
            grade = "A+";
        else if (percentage >= 80)
            grade = "A";
        else if (percentage >= 70)
            grade = "B";
        else if (percentage >= 60)
            grade = "C";
        else
            grade = "F";

        let student = {
            name: name,
            roll: roll,
            total: total,
            percentage: percentage,
            grade: grade
        };

        if (editIndex === -1) {
            setStudents([...students, student]);
        } else {
            let updated = [...students];
            updated[editIndex] = student;
            setStudents(updated);
            setEditIndex(-1);
        }

        setName("");
        setRoll("");
        setMarks(["", "", "", "", ""]);
    }

    function editStudent(index) {

        let student = students[index];

        setName(student.name);
        setRoll(student.roll);

        setEditIndex(index);
    }

    function deleteStudent(index) {

        let updated = students.filter((_, i) => i !== index);

        setStudents(updated);
    }

    function printResult(student) {

        let report =
            "Student Result Report\n\n" +
            "Student Name: " + student.name + "\n" +
            "Roll Number: " + student.roll + "\n" +
            "Total Marks: " + student.total + "\n" +
            "Percentage: " + student.percentage + "%\n" +
            "Grade: " + student.grade;

        let newWindow = window.open("", "", "width=600,height=500");

        newWindow.document.write("<pre>" + report + "</pre>");
        newWindow.print();
    }

    let filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <h2>Student Result Management</h2>

            <h3>Student Details</h3>

            <input
                placeholder="Student Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <br /><br />

            <input
                placeholder="Roll Number"
                value={roll}
                onChange={(e) => setRoll(e.target.value)}
            />

            <h3>Enter Marks</h3>

            {marks.map((mark, index) => (
                <div key={index}>
                    <input
                        placeholder={"Subject " + (index + 1)}
                        value={mark}
                        onChange={(e) => {
                            let newMarks = [...marks];
                            newMarks[index] = e.target.value;
                            setMarks(newMarks);
                        }}
                    />
                    <br /><br />
                </div>
            ))}

            <button onClick={calculate}>
                {editIndex === -1 ? "Calculate Result" : "Update Result"}
            </button>

            <h3>Search Student</h3>

            <input
                placeholder="Search by name"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <h3>Student Results</h3>

            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Roll Number</th>
                        <th>Total</th>
                        <th>Percentage</th>
                        <th>Grade</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredStudents.map((student, index) => (
                        <tr key={index}>
                            <td>{student.name}</td>
                            <td>{student.roll}</td>
                            <td>{student.total}</td>
                            <td>{student.percentage}%</td>
                            <td>{student.grade}</td>

                            <td>
                                <button onClick={() => editStudent(index)}>
                                    Edit
                                </button>

                                {" "}

                                <button onClick={() => deleteStudent(index)}>
                                    Delete
                                </button>

                                {" "}

                                <button onClick={() => printResult(student)}>
                                    Print
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}

export default App;
