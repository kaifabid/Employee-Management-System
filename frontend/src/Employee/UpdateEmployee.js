import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function UpdateEmployee() {
    const {id} = useParams();

    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [email, setEmail] = useState('');
    const [gender, setGender] = useState('');
    const [mobile, setMobile] = useState('');
    const [department, setDepartment] = useState('');
    const [salary, setSalary] = useState('');
    const [status, setStatus] = useState('');

    const genders = ["Male", "Female", "Others"];
    const departments = ["IT", "HR", "Finance", "Marketing"];

    useEffect(() => {
        axios.get(`http://localhost:8080/employee/${id}`)
        .then(res =>{
            setName(res.data.name);
            setAge(res.data.age);
            setEmail(res.data.email);
            setGender(res.data.gender);
            setMobile(res.data.mobile);
            setDepartment(res.data.department);
            setSalary(res.data.salary);
            setStatus(res.data.status);
        })
        .catch(err => console.log(err));
    }, []);

    const navigate = useNavigate();

    const submit = () => {
        const employee = {id : Number(id), name, age, email, gender, mobile, department, status, salary};
        axios.put("http://localhost:8080/employee", employee)
        .then(res => navigate("/readAll"))
        .catch(err => console.log(err));
    };

    return (<>
        <h1>Update Employee</h1>
        <center>
            <table>
            <tr>
                <td><b>Name</b>:</td>
                <td><input type="text" value={name} onChange={e => setName(e.target.value)}/></td>
            </tr>
            <tr>
                <td><b>Age</b>:</td>
                <td><input type="number" value={age} onChange={e => setAge(e.target.value)}/></td>
            </tr>
            <tr>
                <td><b>Email</b>:</td>
                <td><input type="email" value={email} onChange={e => setEmail(e.target.value)}/></td>
            </tr>
            <tr>
                <td><b>Gender</b>:</td>
                <td>{genders.map(g => <><input type="radio" name="gender" value={g} checked={gender === g} onChange={e => setGender(e.target.value)}/>{g} &nbsp;</>)}</td>
            </tr>
            <tr>
                <td><b>Mobile</b>:</td>
                <td><input type="tel" value={mobile} onChange={e => setMobile(e.target.value)}/></td>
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
                <td><input type="number" value={salary} onChange={e => setSalary(e.target.value)}/></td>
            </tr>
            <tr>
                <td><b>Status</b>:</td>
                <td> <select onChange={e => setStatus(e.target.value)}>
                    <option value= "Active">Active</option>
                    <option value= "Inactive">Inactive</option>
                </select></td>
            </tr>
        </table>

        <button onClick={submit}>Update</button> &nbsp;
        <button onClick={() => navigate("/readAll")}>Back</button>
        </center>
    </>)
}