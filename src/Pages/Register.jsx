import { useDispatch, useSelector } from "react-redux";
import { register } from "../features/auth/authSlice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, isRegistered } = useSelector(state => state.auth);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    password: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(register(form));
  };

  if (isRegistered) {
    navigate("/login");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>

      <input
        placeholder="First Name"
        onChange={e => setForm({ ...form, firstName: e.target.value })}
      />
      <input
        placeholder="Last Name"
        onChange={e => setForm({ ...form, lastName: e.target.value })}
      />
      <input
        placeholder="Username"
        onChange={e => setForm({ ...form, username: e.target.value })}
      />
      <input
        type="password"
        placeholder="Password"
        onChange={e => setForm({ ...form, password: e.target.value })}
      />

      <button type="submit">
        {loading ? "Registering..." : "Register"}
      </button>
    </form>
  );
}
