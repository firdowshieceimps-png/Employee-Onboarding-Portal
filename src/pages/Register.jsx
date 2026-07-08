import { useState } from "react";
import "./Register.css";

function Register() {
  const [employee, setEmployee] = useState({
    name: "",
    employeeId: "",
    email: "",
    department: "",
    designation: "",
    joiningDate: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });

    // Remove error when user starts typing
    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const validate = () => {
    let newErrors = {};

    if (employee.name.trim() === "") {
      newErrors.name = "Employee Name is required";
    } else if (employee.name.length < 3) {
      newErrors.name = "Name must contain at least 3 characters";
    }

    if (employee.employeeId.trim() === "") {
      newErrors.employeeId = "Employee ID is required";
    }

    if (employee.email.trim() === "") {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(employee.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (employee.department === "") {
      newErrors.department = "Select Department";
    }

    if (employee.designation.trim() === "") {
      newErrors.designation = "Designation is required";
    } else if (employee.designation.length < 3) {
      newErrors.designation = "Minimum 3 characters required";
    }

    if (employee.joiningDate === "") {
      newErrors.joiningDate = "Select Joining Date";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    alert("Employee Registered Successfully!");

    console.log(employee);

    setEmployee({
      name: "",
      employeeId: "",
      email: "",
      department: "",
      designation: "",
      joiningDate: "",
    });

    setErrors({});
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>

        <h2>Employee Registration</h2>

        <label>Employee Name</label>
        <input
          type="text"
          name="name"
          value={employee.name}
          onChange={handleChange}
        />
        <span className="error">{errors.name}</span>

        <label>Employee ID</label>
        <input
          type="text"
          name="employeeId"
          value={employee.employeeId}
          onChange={handleChange}
        />
        <span className="error">{errors.employeeId}</span>

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={employee.email}
          onChange={handleChange}
        />
        <span className="error">{errors.email}</span>

        <label>Department</label>
        <select
          name="department"
          value={employee.department}
          onChange={handleChange}
        >
          <option value="">Select Department</option>
          <option>HR</option>
          <option>IT</option>
          <option>Finance</option>
          <option>Marketing</option>
          <option>Sales</option>
        </select>
        <span className="error">{errors.department}</span>

        <label>Designation</label>
        <input
          type="text"
          name="designation"
          value={employee.designation}
          onChange={handleChange}
        />
        <span className="error">{errors.designation}</span>

        <label>Joining Date</label>
        <input
          type="date"
          name="joiningDate"
          value={employee.joiningDate}
          onChange={handleChange}
        />
        <span className="error">{errors.joiningDate}</span>

        <button type="submit">Register Employee</button>

      </form>
    </div>
  );
}

export default Register;