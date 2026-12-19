
import { useState, useEffect } from "react";

function UserList() {
  const [search, setSearch] = useState("");
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchEmployees() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch employees");
        }

        const data = await response.json();
        setEmployees(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchEmployees();

    return () => {
      controller.abort();
    };
  }, []);

  const filteredEmployees = employees.filter(
    (employee) =>
      employee.name.toLowerCase().includes(search.trim().toLowerCase()) ||
      employee.email.toLowerCase().includes(search.trim().toLowerCase())
  );

  if (loading) {
    return <p>Loading employees...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="employee-section">
      <h2 className="employee-heading">Employee List</h2>

      <input
        className="employee-search"
        type="text"
        placeholder="Search employee..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

<p className="employee-count">
  Total Employees Found: {filteredEmployees.length}
</p>

      {filteredEmployees.length > 0 ? (
        <div className="table-container">
          <table className="employee-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Employee Name</th>
                <th>Email</th>
                <th>Company</th>
                <th>Website</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>{employee.company.name}</td>
                  <td>{employee.website}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No employees found.</p>
      )}
    </div>
  );
}

export default UserList;
