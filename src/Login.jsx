import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
        "http://localhost:8080/api/auth/login",
        {
          email,
          password
        }
      );

      if (response.data === "Login Success") {

        localStorage.setItem("userEmail", email);

        alert("Login Success");

        navigate("/dashboard");

      } else {

        alert(response.data);

      }

    } catch (error) {

      console.log(error);

      alert("Login Failed");

    }
  };

  return (
    <div className="container">

      <form onSubmit={handleLogin}>

        <h2>Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button type="submit">Login</button>

        <br /><br />

        <Link to="/signup">Signup</Link>

      </form>

    </div>
  );
}

export default Login;