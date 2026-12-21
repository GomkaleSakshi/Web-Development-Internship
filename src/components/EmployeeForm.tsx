import { useState } from "react";

interface EmployeeFormProps {
  onSubmit: (name: string, email: string) => void;
}

function EmployeeForm(props: EmployeeFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !email.trim()) {
      setError("Please fill all fields");
      return;
    }

    setError("");
    props.onSubmit(name, email);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="form-name">Employee Name</label>
      <input
        id="form-name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <label htmlFor="form-email">Employee Email</label>
      <input
        id="form-email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />

      {error && <p role="alert">{error}</p>}

      <button type="submit">Submit Employee</button>
    </form>
  );
}

export default EmployeeForm;