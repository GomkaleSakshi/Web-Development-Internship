
import { useState, useEffect } from "react";
import type { ChangeEvent } from "react";

interface Employee {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
  website: string;
}

function UserList() {
  const [search, setSearch] = useState<string>("");
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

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

        const data: Employee[] = await response.json();
        setEmployees(data);
      } 
      catch (error: unknown)
       {
        if (error instanceof Error && error.name !== "AbortError") {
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
  return (
    <p role="status" aria-live="polite">
      Loading employees...
    </p>
  );
}

 if (error) {
  return (
    <p className="error-message" role="alert">
      {error}
    </p>
  );
}

  function handleSearch(event: ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  return (
    <div className="employee-section">
      <h2 className="employee-heading">Employee List</h2>

      <input
        className="employee-search"
        type="text"
        placeholder="Search employee..."
        value={search}
        onChange={handleSearch}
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
