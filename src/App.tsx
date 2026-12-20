
import { useState } from "react";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import SummaryCard from "./components/SummaryCard";
import UserList from "./components/UserList";
import "./App.css";

interface Employee {
  id: number;
  name: string;
  department: string;
  isActive: boolean;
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

  function handleClick() {
    setCompletedTasks(completedTasks + 1);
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

            <button onClick={handleClick}>
              Completed Tasks: {completedTasks}
            </button>
          </div>

          <UserList />
        </div>
      </div>
    </div>
  );
}

export default App;
