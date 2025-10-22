import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

export default function ReadEmployee() {
    const {id} = useParams();
    const [employee, setEmployee] = useState({});
    useEffect(() => {
        axios.get(`http://localhost:8080/employee/${id}`)
        .then(res => setEmployee(res.data))
        .catch(err => console.log(err));
    }, []);

    const navigate = useNavigate();

    return (<>
        <h1>Employee Details</h1>
        <table>
            <tr>
                <td><b>Name :</b></td>
                <td>{employee.name}</td>
            </tr>
            <tr>
                <td><b>Age :</b></td>
                <td>{employee.age}</td>
            </tr>
            <tr>
                <td><b>Email :</b></td>
                <td>{employee.email}</td>
            </tr>
            <tr>
                <td><b>Gender :</b></td>
                <td>{employee.gender}</td>
            </tr>
            <tr>
                <td><b>Mobile :</b></td>
                <td>{employee.mobile}</td>
            </tr>
            <tr>
                <td><b>Department :</b></td>
                <td>{employee.department}</td>
            </tr>
            <tr>
                <td><b>salary :</b></td>
                <td>{employee.salary}</td>
            </tr>
            <tr>
                <td><b>Status :</b></td>
                <td>{employee.status}</td>
            </tr>
        </table>

        <button onClick={() => navigate(`/update/${id}`)}>Edit</button> &nbsp;
        <button onClick={() => navigate("/readAll")}>Back</button>
    </>)
}