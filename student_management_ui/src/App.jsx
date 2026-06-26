// import { useState } from 'react';
// import './App.css'
// import Login from './pages/login';
// import Dashboard from './pages/Dashboard';
// import Register from './pages/Register';

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddStudent from "./pages/AddStudent";
import ViewStudents from "./pages/ViewStudents";
import EditStudent from "./pages/EditStudent";
import NavBar from "./components/NavBar";
import Layout from "./components/Layout";

// let istudents = [{ name: "CVR1", age: 20, grade: "S" }, { name: "CVR2", age: 21, grade: "A+" }, { name: "CVR3", age: 22, grade: "A+" }, { name: "CVR4", age: 20, grade: "S" }, { name: "CVR5", age: 20, grade: "A" }];

// function App() {
//     let [students, setStudents] = useState(istudents);
//     let [formData, setFormData] = useState({ name: "", age: "", grade: "" });
//     let [editIdx, setEditIdx] = useState(null);
//     let [search, setSearch] = useState("");
//     let [ascending, setAscending] = useState(true);

//     const handleEdit = (idx) => {
//         setFormData(students[idx]);
//         setEditIdx(idx);
//     }
//     const handleUpdate = () => {
//         students[editIdx] = formData;
//         setStudents(students);
//         setFormData({ name: "", age: "", grade: "" });
//         setEditIdx(null);
//     }
//     const handleDelete = (idx) => {
//         console.log(idx);
//         let updated = students.filter((s, index) => idx != index);
//         setStudents(updated);
//     }
//     const handleChange = (e) => {
//         setFormData({ ...formData, [e.target.name]: e.target.value });
//     }
//     const handleAdd = () => {
//         setStudents([...students, formData]);
//         setFormData({ name: "", age: "", grade: "" });
//     }
//     let filtered = students.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()));
//     let sorted = filtered.sort((a, b) => ascending ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));

//     return (
//         <div className="App text-center">
//             <Register />
//             <Login />
//             <Dashboard />
//             <div className='form d-flex flex-column justify-content-center mx-5 my-4 gap-3'>
//                 {editIdx == null ? <h3>Add Student</h3> : <h3>Update Student</h3>}
//                 <input type="text" name="name" id="name" placeholder='Name' value={formData.name} onChange={handleChange} />
//                 <input type="number" name='age' id='age' placeholder='Age' value={formData.age} onChange={handleChange} />
//                 <input type="text" name='grade' id='grade' placeholder='Grade' value={formData.grade} onChange={handleChange} />
//                 {editIdx == null ?
//                     <button className='btn btn-secondary' onClick={() => handleAdd()}>Add</button> :
//                     <button className='btn btn-secondary' onClick={() => handleUpdate()}>Update</button>
//                 }
//             </div>
//             <h2>View Students</h2>
//             <input className="d-block ms-auto mb-3 me-4" type="text" placeholder='Search...' id='search' value={search} onChange={(e) => setSearch(e.target.value)} />
//             <table className='table table-bordered'>
//                 <thead className='table table-dark'>
//                     <tr>
//                         <th onClick={() => setAscending(!ascending)}>Name<i className={ascending ? "bi bi-sort-down" : "bi bi-sort-up"}></i></th>
//                         <th>Age</th>
//                         <th>Grade</th>
//                         <th>Actions</th>
//                     </tr>
//                 </thead>
//                 <tbody className='table table-secondary'>
//                     {sorted.map((s, idx) =>
//                         <tr>
//                             <td>{s.name}</td><td>{s.age}</td><td>{s.grade}</td>
//                             <td>
//                                 <button className='btn btn-primary' onClick={() => handleEdit(idx)}>Edit</button>
//                                 <button className='ms-2 btn btn-danger' onClick={() => handleDelete(idx)}>Delete</button>
//                             </td>
//                         </tr>
//                     )}
//                 </tbody>
//             </table>
//         </div>
//     )
// }

// export default App


function App(){
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login/>} />
                <Route path="/register" element={<Register/>} />

                <Route element={<Layout/>}>
                    <Route path="/dashboard" element={<Dashboard/>} />

                    <Route path="add-student" element={<AddStudent/>} />
                    <Route path="view-students" element={<ViewStudents/>} />
                    <Route path="edit-student/:id" element={<EditStudent/>} />
                </Route>
            </Routes>
        </BrowserRouter>
        
    )
}

export default App;