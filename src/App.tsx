
import { useState } from "react";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import SummaryCard from "./components/SummaryCard";
import UserList from "./components/UserList";
import Button from "./components/Button";
import Input from "./components/Input";
import EmployeeTable from "./components/EmployeeTable";
import "./App.css";

interface Employee {
  id: number;
  name: string;
  department: string;
  isActive: boolean;
}

interface EmployeeTableData {
  id: number;
  name: string;
  department: string;
}

type EmployeeRole = "Developer" | "Designer" | "Manager";

function App() {
  const [completedTasks, setCompletedTasks] = useState(85);
  
  const employee: Employee = {
    id: 1,
    name: "Rahul",
    department: "IT",
    isActive: true
  };

  const employeeId: number | string = 101;
  const employeeStatus: "active" | "inactive" | "on-leave" = "active";
  const employeeRole: EmployeeRole = "Developer";

const employees: EmployeeTableData[] = [
  { id: 101, name: "Rahul", department: "IT" },
  { id: 102, name: "Priya", department: "HR" },
  { id: 103, name: "Amit", department: "Finance" }
];

  function handleAddEmployee() {
  alert("Employee Added Successfully!");
}

  return (
    <div className="dashboard">
      <Header />

      <div className="main">
        <Navigation />

        <div className="content">
          <h2>Dashboard Overview</h2>

          <div className="cards">
           <SummaryCard title="👥 Total Employees" value="250" />
            <SummaryCard title="📋 Total Tasks" value="120" />
             <SummaryCard title="✅ Completed Tasks" value={completedTasks} />
           </div>

          <div className="employee-profile-card">
            <div className="profile-header">
              <div className="profile-avatar">
                {employee.name.charAt(0)}
              </div>

              <div className="profile-title">
                <h2>{employee.name}</h2>
                <p>{employee.department} Department</p>
              </div>

              <span className="status-badge">
                {employee.isActive ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="profile-details">
              <div className="profile-info">
                <span>Employee ID</span>
                <strong>{employeeId}</strong>
              </div>

              <div className="profile-info">
                <span>Status</span>
                <strong>{employeeStatus}</strong>
              </div>

              <div className="profile-info">
                <span>Role</span>
                <strong>{employeeRole}</strong>
              </div>
            </div>

          <Button
            title="Add Employee"
            onClick={handleAddEmployee}
           />

          <Input
            id="employee-name"
             label="Employee Name"
             placeholder="Enter employee name"
            />

          <Input
           id="employee-email"
           label="Employee Email"
           placeholder="Enter employee email"
           />

             <EmployeeTable employees={employees} />
           
          </div>
          <UserList />
        </div>
      </div>
    </div>
  );
}

export default App;
