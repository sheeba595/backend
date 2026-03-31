import "./LoginModal.css"
import { FcGoogle } from "react-icons/fc";
import axios from "axios";
import { FaFacebookF } from "react-icons/fa";
import { useState } from "react";
function LoginModal({ closeModal,type }){
   const [showRegister, setShowRegister] = useState(type === "register");
   
       // Login form state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Register form state
  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");

  const [loading, setLoading] = useState(false);

// Login
const handleLogin = async () => {
  setLoading(true);

  if (!loginEmail || !loginPassword) {
    alert("All fields are required!");
    setLoading(false);
    return;
  }

  try {
    const res = await axios.post("http://127.0.0.1:8000/api/login/", {
      email: loginEmail.trim(),
      password: loginPassword.trim()
    });

    localStorage.setItem("accessToken", res.data.access);
    localStorage.setItem("refreshToken", res.data.refresh);

    alert("Login successful!");
    closeModal();
  } catch (err) {
    console.error(err.response?.data || err);
    alert("Login failed: " + (err.response?.data?.error || "Unknown error"));
  } finally {
    setLoading(false);
  }
};

// Register
const handleRegister = async () => {
  if (!registerName || !registerEmail || !registerPassword) {
    alert("All fields are required!");
    return;
  }

  try {
    const res = await axios.post("http://127.0.0.1:8000/api/register/", {
      username: registerName.trim(),
      email: registerEmail.trim().toLowerCase(),
      password: registerPassword
    });

    alert("Registered successfully! Please login.");
    setShowRegister(false); // show login form
  } catch (err) {
    console.error(err.response?.data || err);
    alert("Registration failed: " + (err.response?.data?.error || "Unknown error"));
  }
};
    return(
        <>
        
{!showRegister ? (

  /* 🔹 LOGIN UI (your same code) */
  <div className="login-overlay" onClick={closeModal}>
    <div 
      className="login-container"
      onClick={(e) => e.stopPropagation()}  // 🔥 IMPORTANT FIX
    >
      <h2 className="h-2">
        Log In 
        <span className="close-btn" onClick={closeModal}>×</span>
      </h2>

      <div className="login-box">
        <img src="/images/b6.jpg" alt="login-img" className="login-img" />

        <div className="login-form">
          <label>Email Id</label>
       <input
  type="text"
  placeholder="Enter Email"
  value={loginEmail}
  onChange={(e) => setLoginEmail(e.target.value)}
/>

          <label>Password</label>
          
<input
  type="password"
  placeholder="Enter Password"
  value={loginPassword}
  onChange={(e) => setLoginPassword(e.target.value)}
/>

          <p className="forget">Forget Password</p>

       <button className="log-in" onClick={handleLogin} disabled={loading}>
  {loading ? "Logging in..." : "Log In"}
</button>

          <p id="center">
            Don't have an account? 
            <span className="red" onClick={() => setShowRegister(true)}>
              Register
            </span>
          </p>

          <div className="line">
            <hr /> Or <hr />
          </div>

          <div className="google">
            Continue with Google <FcGoogle />
          </div>

          <div className="fb">
            Continue with Facebook <FaFacebookF />
          </div>
        </div>
      </div>
    </div>
  </div>

) : (

  /* 🔹 REGISTER UI */
  <div className="login-overlay" onClick={closeModal}>
    <div 
      className="login-container"
      onClick={(e) => e.stopPropagation()}
    >
      <h2 className="h-2">
        Register
        <span className="close-btn" onClick={closeModal}>×</span>
      </h2>

      <div className="login-box">
        <img src="/images/circle.jpg" alt="login-img" className="login-img" />

        <div className="login-form">
          <label>Name</label>
        <input
  type="text"
  placeholder="Enter Name"
  value={registerName}
  onChange={(e) => setRegisterName(e.target.value)}
/>

          <label>Email Id</label>
        <input
  type="text"
  placeholder="Enter Email"
  value={registerEmail}
  onChange={(e) => setRegisterEmail(e.target.value)}
/>

          <label>Password</label>
        <input
  type="password"
  placeholder="Enter Password"
  value={registerPassword}
  onChange={(e) => setRegisterPassword(e.target.value)}
/>
 <br />
       <button className="log-in" onClick={handleRegister}>Register</button>

          <p id="center">
            Already have an account? 
            <span className="red" onClick={() => setShowRegister(false)}>
              Login
            </span>
          </p>
            <div className="line">
            <hr /> Or <hr />
          </div>

          <div className="google">
            Continue with Google <FcGoogle />
          </div>
<br />
          <div className="fb">
            Continue with Facebook <FaFacebookF />
          </div>
        </div>
      </div>
    </div>
  </div>

)}
        </>
    )
}

export default LoginModal;