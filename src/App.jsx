import { useState } from "react";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import SummaryCard from "./components/SummaryCard";
import UserList from "./components/UserList";
import "./App.css";

function App() {

  const [completedTasks, setCompletedTasks] = useState(85);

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
            <SummaryCard title="Total Employees" value="250" />
            <SummaryCard title="Total Tasks" value="120" />
            <SummaryCard title="Completed Tasks" value={completedTasks} />          </div>

          <button onClick={handleClick}> Click Me</button>
          <UserList />
          
        </div>
      </div>
    </div>
  );
}

export default App;