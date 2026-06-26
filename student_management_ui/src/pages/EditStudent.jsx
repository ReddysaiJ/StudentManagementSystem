import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditStudent() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [rollNumber, setRollNumber] = useState("");
    const [name, setName] = useState("");
    const [branch, setBranch] = useState("");
    const [cgpa, setCgpa] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        const getStudent = async () => {
            try {
                const response = await fetch(
                    `http://localhost:8080/students/${id}`, {
                        method: "Get",
                        credentials: 'include'
                    }
                );

                const student = await response.json();

                if (!student) {
                    setError("Student not found");
                    return;
                }

                setRollNumber(student.rollNumber);
                setName(student.name);
                setBranch(student.branch);
                setCgpa(student.cgpa);

            } catch (err) {
                console.error(err);
            }
        };

        getStudent();
    }, [id]);

    const edit = async (event) => {
        event.preventDefault();
        setError("");

        if (!/^[0-9A-Z]{10}$/i.test(rollNumber)) {
            setError("Roll Number should be of length 10.");
            return;
        }

        if (!/^[a-zA-Z]+([a-zA-Z\s]*[a-zA-Z]+)?$/.test(name)) {
            setError("Name should contain only alphabets.");
            return;
        }

        if (!/(IT|CS|CSE|CSD|CSM|CSC|AIML|AIDS|ECE|Civil|MECH)/i.test(branch)) {
            setError("Branch Unknown.");
            return;
        }

        if (!/^([0-9](\.[0-9]{0,2})?|(10(\.[0]{0,2})?))$/.test(cgpa)) {
            setError("Invalid CGPA.");
            return;
        }

        const student = {
            id,
            rollNumber,
            name,
            branch,
            cgpa,
        };

        try {
            const response = await fetch(
                "http://localhost:8080/students",
                {
                    method: "PUT",
                    credentials: 'include',
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(student),
                }
            );

            if (response.ok) {
                navigate("/view-students");
            } else {
                setError("Failed to update data");
            }
        } catch (err) {
            console.error(err);
            setError("Network error");
        }
    };

    return (
        <div className="container mt-5">
            <h2>Edit Student</h2>

            <form onSubmit={edit}>
                <div className="form-floating mb-3">
                    <input
                        className="form-control"
                        id="rollNumber"
                        placeholder="Roll Number"
                        value={rollNumber}
                        onChange={(e) => setRollNumber(e.target.value)}
                    />
                    <label htmlFor="rollNumber">Roll Number</label>
                </div>

                <div className="form-floating mb-3">
                    <input
                        className="form-control"
                        id="name"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <label htmlFor="name">Name</label>
                </div>

                <div className="form-floating mb-3">
                    <input
                        className="form-control"
                        id="branch"
                        placeholder="Branch"
                        value={branch}
                        onChange={(e) => setBranch(e.target.value)}
                    />
                    <label htmlFor="branch">Branch</label>
                </div>

                <div className="form-floating mb-3">
                    <input
                        className="form-control"
                        id="cgpa"
                        placeholder="CGPA"
                        value={cgpa}
                        onChange={(e) => setCgpa(e.target.value)}
                    />
                    <label htmlFor="cgpa">CGPA</label>
                </div>

                {error && <div className="alert alert-danger">{error}</div>}

                <button className="btn btn-primary">
                    Update Student
                </button>
            </form>
        </div>
    );
}

export default EditStudent;