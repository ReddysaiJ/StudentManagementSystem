import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ViewStudents() {
    const [students, setStudents] = useState([]);

    const getStudents = async () => {
        try {
            const response = await fetch("http://localhost:8080/students", {
                method: "GET",
                credentials: 'include'
            });
            const data = await response.json();
            setStudents(data);
        } catch (error) {
            console.error(error);
        }
    };

    const removeStudent = async (id) => {
        if (!window.confirm("Are you sure you want to delete this student?")) {
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:8080/students/${id}`, { 
                    method: "DELETE",
                    credentials: 'include'
                }
            );

            if (response.ok)
                setStudents((prev) => prev.filter((student) => student.id !== id));

        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        getStudents();
    }, []);

    return (
        <div className="container mt-4">
            <h2>Students</h2>

            <table className="table table-bordered table-striped">
                <thead>
                    <tr>
                        <th>Roll Number</th>
                        <th>Name</th>
                        <th>Branch</th>
                        <th>CGPA</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student) => (
                        <tr key={student.id}>
                            <td>{student.rollNumber}</td>
                            <td>{student.name}</td>
                            <td>{student.branch}</td>
                            <td>{student.cgpa}</td>

                            <td>
                                <Link to={`/edit-student/${student.id}`}>
                                    Edit
                                </Link>
                            </td>

                            <td>
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => removeStudent(student.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ViewStudents;