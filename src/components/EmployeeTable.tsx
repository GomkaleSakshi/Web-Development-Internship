interface Employee {
  id: number;
  name: string;
  department: string;
}

interface EmployeeTableProps {
  employees: Employee[];
}

function EmployeeTable(props: EmployeeTableProps) {
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Department</th>
        </tr>
      </thead>

      <tbody>
        {props.employees.map((employee) => (
          <tr key={employee.id}>
            <td>{employee.id}</td>
            <td>{employee.name}</td>
            <td>{employee.department}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default EmployeeTable;