import { useEffect, useState } from "react";
import { getUsers, addUser, updateUser, deleteUser } from "../services/UserService";
import  "./UserCrud.css";

function UserCrud() {
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    mobileNumber: "",
    salary: "",
    active: false,
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    getUsers().then((res) => setUsers(res.data));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  
  const validateForm = () => {
    const newErrors = {};
    
    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Invalid email format";
    }
   
    if (form.mobileNumber) {
      if (!/^[6-9][0-9]{9}$/.test(form.mobileNumber)) {
        newErrors.mobileNumber =
          "Mobile must be 10 digits and start with 6–9";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (editId) {
      updateUser(editId, form).then(() => {
        resetForm();
        loadUsers();
      });
    } else {
      addUser(form).then(() => {
        resetForm();
        loadUsers();
      });
    }
  };

  const handleEdit = (user) => {
    setEditId(user.id);
    setForm({
      name: user.name || "",
      email: user.email || "",
      age: user.age || "",
      mobileNumber: user.mobileNumber || "",
      salary: user.salary || "",
      active: user.active || false,
    });
    setErrors({});
  };

  const handleDelete = (id) => {
    deleteUser(id).then(() => loadUsers());
  };

  const resetForm = () => {
    setEditId(null);
    setErrors({});
    setForm({
      name: "",
      email: "",
      age: "",
      mobileNumber: "",
      salary: "",
      active: false,
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>User CRUD</h2>

  <form className="crud-form" onSubmit={handleSubmit}>
  <div className="form-grid">
    <input
      name="name"
      placeholder="Name"
      value={form.name}
      onChange={handleChange}
      required
    />

    <input
      name="email"
      placeholder="Email"
      value={form.email}
      onChange={handleChange}
      required
    />

    <input
      name="age"
      type="number"
      placeholder="Age"
      value={form.age}
      onChange={handleChange}
    />

    <input
      name="salary"
      type="number"
      placeholder="Salary"
      value={form.salary}
      onChange={handleChange}
    />

    <input
      name="mobileNumber"
      type="number"
      placeholder="Mobile Number"
      value={form.mobileNumber}
      onChange={handleChange}
    />
  </div>

  {errors.email && <p className="error">{errors.email}</p>}
  {errors.mobileNumber && (
    <p className="error">{errors.mobileNumber}</p>
  )}

  <div className="checkbox-group">
    <label>
      <input
        name="active"
        type="checkbox"
        checked={form.active}
        onChange={handleChange}
      />{" "}
      Active
    </label>
  </div>

  <div className="form-actions">
    <button className="btn btn-primary" type="submit">
      {editId ? "Update" : "Add"}
    </button>

    <button
      className="btn btn-secondary"
      type="button"
      onClick={resetForm}
    >
      Clear
    </button>
  </div>
</form>

      <hr />

      <h3>User List</h3>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Mobile</th>
            <th>Salary</th>
            <th>Active</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.age}</td>
              <td>{u.mobileNumber}</td>
              <td>{u.salary}</td>
              <td>{u.active ? "Yes" : "No"}</td>
              <td>
                <button onClick={() => handleEdit(u)}>Edit</button>
                <button onClick={() => handleDelete(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserCrud;
