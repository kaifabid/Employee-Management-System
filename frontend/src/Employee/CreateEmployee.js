import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateEmployee() {

    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [email, setEmail] = useState('');
    const [gender, setGender] = useState('');
    const [mobile, setMobile] = useState('');
    const [department, setDepartment] = useState('');
    const [salary, setSalary] = useState('');
    const [status, setStatus] = useState('');

    const genders = ["Male", "Female", "Others"];
    const departments = ["--Select--", "IT", "HR", "Finance", "Marketing"];

    const navigate = useNavigate();

    const submit = () => {
        if (!name || !age || !email || !gender || !mobile || !department || !status || !salary) {
            alert("Please fill all the details");
            return;
        }
        const employee = {name, age, email, gender, mobile, department, status, salary};
        axios.post("http://localhost:8080/employee", employee)
        .then(res => navigate("/readAll"))
        .catch(err => console.log(err));
    }

    return (<>
        <h1>Employee Form</h1>
        <center>
            <table>
            <tr>
                <td><b>Name</b>:</td>
                <td><input type="text" placeholder="Enter Name" onChange={e => setName(e.target.value)}/></td>
            </tr>
            <tr>
                <td><b>Age</b>:</td>
                <td><input type="number" placeholder="Enter Age" onChange={e => setAge(e.target.value)}/></td>
            </tr>
            <tr>
                <td><b>Email</b>:</td>
                <td><input type="email" placeholder="Enter Email" onChange={e => setEmail(e.target.value)}/></td>
            </tr>
            <tr>
                <td><b>Gender</b></td>
                <td>{genders.map(gender => <>
                <input type="radio" name="gender" value={gender} onChange={e => setGender(e.target.value)}/>{gender} &nbsp;
            </>)}</td>
            </tr>
            <tr>
                <td><b>Mobile</b>:</td>
                <td><input type="tel" placeholder="Enter Mobile" onChange={e => setMobile(e.target.value)}/></td>
            </tr>
            <tr>
                <td><b>Department</b>:</td>
                <td><select onChange={e => setDepartment(e.target.value)}>
                    {departments.map(d => 
                        <option value={d}>{d}</option>
                    )}
                </select></td>
            </tr>
            <tr>
                <td><b>Salary</b>:</td>
                <td><input type="number" placeholder="Enter salary" onChange={e => setSalary(e.target.value)}/></td>
            </tr>
            <tr>
                <td><b>Status</b>:</td>
                <td> <select onChange={e => setStatus(e.target.value)}>
                    <option value="">--Select--</option>
                    <option value= "Active">Active</option>
                    <option value= "Inactive">Inactive</option>
                </select></td>
            </tr>

        </table>
        <button onClick={submit}>Upload Employee</button> &nbsp;
        <button onClick={() => navigate("/readAll")}>Back</button>
        </center>
    </>)

}