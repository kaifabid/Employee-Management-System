import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import CreateEmployee from './Employee/CreateEmployee';
import DeleteEmployee from './Employee/DeleteEmployee';
import ReadAllEmployee from './Employee/ReadAllEmployee';
import ReadEmployee from './Employee/ReadEmployee';
import UpdateEmployee from './Employee/UpdateEmployee';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
    {path: "/", element: <App/>},
    {path: "/create", element: <CreateEmployee/>},
    {path: "/readAll", element: <ReadAllEmployee/>},
    {path: "/read/:id", element: <ReadEmployee/>},
    {path: "/update/:id", element: <UpdateEmployee/>},
    {path: "/delete/:id", element: <DeleteEmployee/>},
])

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={router}/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
