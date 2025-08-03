import React, { useReducer, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "./UserContext";

const initialState = {
  email: "",
  password: "",
  confirm: "",
  error: "",
  passwordValid: true,
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_FIELD":
      return { ...state, [action.field]: action.value };
    case "SET_ERROR":
      return { ...state, error: action.error };
    case "SET_PASSWORD_VALID":
      return { ...state, passwordValid: action.passwordValid };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

function Register() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const navigate = useNavigate();
  const { savedUsers, setSavedUsers } = useContext(UserContext);

  useEffect(() => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    dispatch({
      type: "SET_PASSWORD_VALID",
      passwordValid: regex.test(state.password) || state.password === "",
    });
  }, [state.password]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!state.email || !state.password || !state.confirm) {
      dispatch({ type: "SET_ERROR", error: "Please fill all fields." });
      return;
    }
    if (!state.passwordValid) {
      dispatch({
        type: "SET_ERROR",
        error:
          "Password must be at least 8 characters and include uppercase, lowercase, number, and special character.",
      });
      return;
    }
    if (state.password !== state.confirm) {
      dispatch({ type: "SET_ERROR", error: "Passwords do not match." });
      return;
    }
    dispatch({ type: "SET_ERROR", error: "" });
    setSavedUsers((prev) => [...prev, { email: state.email, password: state.password }]);
    alert(`Registered as: ${state.email}`);
    navigate("/");
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto", padding: 20, border: "1px solid #ccc", borderRadius: 8 }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 16, display: "flex", alignItems: "center" }}>
          <label style={{ minWidth: 120, textAlign: "left" }}>Email:</label>
          <input
            type="email"
            value={state.email}
            onChange={e => dispatch({ type: "SET_FIELD", field: "email", value: e.target.value })}
            style={{ flex: 1, padding: 8, marginLeft: 8 }}
            required
          />
        </div>
        <div style={{ marginBottom: 16, display: "flex", alignItems: "center" }}>
          <label style={{ minWidth: 120, textAlign: "left" }}>Password:</label>
          <input
            type="password"
            value={state.password}
            onChange={e => dispatch({ type: "SET_FIELD", field: "password", value: e.target.value })}
            style={{ flex: 1, padding: 8, marginLeft: 8 }}
            required
          />
        </div>
        {!state.passwordValid && (
          <div style={{ color: "orange", fontSize: 12, marginBottom: 8 }}>
            Password must be at least 8 characters and include uppercase, lowercase, number, and special character.
          </div>
        )}
        <div style={{ marginBottom: 16, display: "flex", alignItems: "center" }}>
          <label style={{ minWidth: 120, textAlign: "left" }}>Confirm Password:</label>
          <input
            type="password"
            value={state.confirm}
            onChange={e => dispatch({ type: "SET_FIELD", field: "confirm", value: e.target.value })}
            style={{ flex: 1, padding: 8, marginLeft: 8 }}
            required
          />
        </div>
        {state.error && <div style={{ color: "red", marginBottom: 16 }}>{state.error}</div>}
        <button type="submit" style={{ width: "50%", padding: 10 }}>Register</button>
      </form>
      <div style={{ marginTop: 16, textAlign: "center" }}>
        <span>Already have an account? </span>
        <Link to="/">Login</Link>
      </div>
    </div>
  );
}

export default Register;