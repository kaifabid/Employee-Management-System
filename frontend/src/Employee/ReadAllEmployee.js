import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ReadAllEmployee.css";

export default function ReadAllEmployee() {
    const [employees, setEmployees] = useState([]);
    const [dupEmployees, setDupEmployees] = useState([]);
    const [key, setKey] = useState('');

    const [nameasc, setNameasc] = useState(true);
    const [ageasc, setAgeasc] = useState(true);
    const [salaryasc, setSalaryasc] = useState(true);
    const [departmentasc, setDepartmentasc] = useState(true);


    const navigate = useNavigate();
    useEffect(() => {
        axios.get("http://localhost:8080/employee/all")
        .then(res => {
            setEmployees(res.data);
            setDupEmployees(res.data);
        })
        .catch(error => console.log(error));
    }, []);

    
    const sortByName = () => {
        let employee = [...employees];
        if (nameasc) {
            employee.sort((a, b) => a.name?.localeCompare(b.name));
        } else {
            employee.sort((b, a) => a.name?.localeCompare(b.name));
        }
        setEmployees(employee);
        setNameasc(!nameasc);
    }

    const sortByAge = () => {
        let employee = [...employees];
        if (ageasc) {
            employee.sort((a, b) => a.age - b.age);
        } else {
            employee.sort((b, a) => a.age - b.age);
        }
        setEmployees(employee);
        setAgeasc(!ageasc);
    }


    const sortBySalary = () => {
        const employee = [...employees];
        if (salaryasc) {
            employee.sort((a,b) => a.salary - b.salary);
        } else {
            employee.sort((b, a) => a.salary - b.salary);
        }
        setEmployees(employee);
        setSalaryasc(!salaryasc);
    }


    const sortByDepartment = () => {
        const employee = [...employees];
        if (departmentasc) {
            employee.sort((a, b) => a.department?.localeCompare(b.department));
        } else {
            employee.sort((b, a) => a.department?.localeCompare(b.department));
        }
        setEmployees(employee);
        setDepartmentasc(!departmentasc);
    }

    const normalData = () => {
        setEmployees(dupEmployees);
    }


    const search = (text) => {
        let employee = [...dupEmployees];
        if (key == "name") {
            setEmployees(employee.filter((word) => word.name?.toLowerCase().includes(text.toLowerCase())));
        } else if (key == "department") {
            setEmployees(employee.filter((word) => word.department?.toLowerCase().includes(text.toLowerCase())));
        } else if (key == "email") {
            setEmployees(employee.filter((word) => word.email?.toLowerCase().includes(text.toLowerCase())));
        } else if (key == "mobile") {
            setEmployees(employee.filter((word) => word.mobile?.toString().toLowerCase().includes(text.toLowerCase())));
        }
    }

    const logout = () => {
        if (window.confirm("Are you sure to logout?")) {
            navigate("/");
        }
    }
    

    return (<>
       <header id="header"><h1>Employee Management System</h1></header>
       <nav className="navbar">
            <div id="title">Employees</div>
            <div id="bars">
                SearchBy: <select onChange={e => setKey(e.target.value)}>
                <option value="">--Select--</option>
                <option value="name">Name</option>
                <option value="email">Email</option>
                <option value="department">Department</option>
                <option value="mobile">Mobile</option>
                </select> &
                Search: <input type="text" placeholder="Search here" onChange={e => search(e.target.value)}/> &nbsp; &nbsp;  &nbsp;
                SortBy: <select onChange={e =>{
                                        if (e.target.value == "Name") {
                                            sortByName();
                                        } else if (e.target.value == "Age") {
                                            sortByAge();
                                        } else if (e.target.value == "Salary") {
                                            sortBySalary();
                                        } else if(e.target.value == "Department") {
                                            sortByDepartment();
                                        } else {
                                            normalData();
                                        }
                                    }}>
                            <option value="">--Select--</option>
                            <option value="Name">Name</option>
                            <option value="Age">Age</option>
                            <option value="Salary">Salary</option>
                            <option value="Department">Department</option>
                        </select>
            </div>
            <div>
                <button onClick={() => navigate("/create")}>Add Employee</button>
            </div>
            <div id="logout"><button onClick={logout}>Logout</button></div>
       </nav>
        <article className="main-content">
            <table border="2">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Email</th>
                        <th>Gender</th>
                        <th>Mobile</th>
                        <th>Department</th>
                        <th>Status</th>
                        <th>Salary</th>
                        <th>View</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((e, index) => 
                        <tr>
                            <td><b>{index + 1}</b></td>
                            <td><b>{e.name}</b></td>
                            <td><b>{e.age}</b></td>
                            <td><b>{e.email}</b></td>
                            <td><b>{e.gender}</b></td>
                            <td><b>{e.mobile}</b></td>
                            <td><b>{e.department}</b></td>
                            <td><b>{e.status}</b></td>
                            <td><b>{e.salary}</b></td>
                            <td><button onClick={() => navigate(`/read/${e.id}`)}>View</button></td>
                            <td><button onClick={() => navigate(`/update/${e.id}`)}>Edit</button></td>
                            <td><button onClick={() => navigate(`/delete/${e.id}`)}>Delete</button></td>
                        </tr>
                    )}
                </tbody>
            </table>
        </article>
        <footer>
            <p>@Developed by  Md kaif</p>
        </footer>
    </>)
}