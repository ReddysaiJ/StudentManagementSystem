import { useState } from 'react';
import './App.css'

let istudents = [{name: "CVR1", age: 20, grade: "S"}, {name: "CVR2", age: 21, grade: "A+"}, {name: "CVR3", age: 22, grade: "A+"}, {name: "CVR4", age: 20, grade: "S"}, {name: "CVR5", age: 20, grade: "A"}];

function App() {
    let [students, setStudents] = useState(istudents);
    let [formData, setFormData] = useState({name: "", age: "", grade: ""});
    let [editIdx, setEditIdx] = useState(null);
    let [search, setSearch] = useState("");
    let [ascending, setAscending] = useState(true);

    const handleEdit = (idx) => {
        setFormData(students[idx]);
        setEditIdx(idx);
    }
    const handleUpdate = () => {
        students[editIdx] = formData;
        setStudents(students);
        setFormData({name: "", age: "", grade: ""});
        setEditIdx(null);
    }
    const handleDelete = (idx) => {
        console.log(idx);
        let updated = students.filter((s, index) => idx != index);
        setStudents(updated);
    }
    const handleChange = (e) => {
        setFormData({...formData, [e.target.name] : e.target.value});
    }
    const handleAdd = () => {
        setStudents([...students, formData]);
        setFormData({name: "", age: "", grade: ""});
    }
    let filtered = students.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()));
    let sorted = filtered.sort((a, b) => ascending? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));

    return (
        <div className="App text-center">
            <div className='form d-flex flex-column justify-content-center mx-5 my-4 gap-3'>
                {editIdx == null ? <h3>Add Student</h3> : <h3>Update Student</h3>}
                <input type="text" name="name" id="name" placeholder='Name' value={formData.name} onChange={handleChange}/>
                <input type="number" name='age' id='age' placeholder='Age' value={formData.age} onChange={handleChange}/>
                <input type="text" name='grade' id='grade' placeholder='Grade' value={formData.grade} onChange={handleChange}/>
                {editIdx == null ?
                    <button className='btn btn-secondary' onClick={() => handleAdd()}>Add</button> :
                    <button className='btn btn-secondary' onClick={() => handleUpdate()}>Update</button>
                }
            </div>
            <h2>View Students</h2>
            <input className="d-block ms-auto mb-3 me-4" type="text" placeholder='Search...' id='search' value={search} onChange={(e) => setSearch(e.target.value)}/>
            <table className='table table-bordered'>
                <thead className='table table-dark'>
                    <tr>
                        <th onClick={() => setAscending(!ascending)}>Name<i className={ascending? "bi bi-sort-down" : "bi bi-sort-up"}></i></th>
                        <th>Age</th>
                        <th>Grade</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody className='table table-secondary'>
                    {sorted.map((s, idx) => 
                        <tr>
                            <td>{s.name}</td><td>{s.age}</td><td>{s.grade}</td>
                            <td>
                                <button className='btn btn-primary' onClick={() => handleEdit(idx)}>Edit</button>
                                <button className='ms-2 btn btn-danger' onClick={() => handleDelete(idx)}>Delete</button>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}

export default App
