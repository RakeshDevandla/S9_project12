import { useState } from "react";
import "./App.css";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  return (
    <>
      <div className="mainButtons">
        <button
          onClick={() => {
            setIsOpen(true);
            setIsLogin(true);
          }}
        >
          Open Login Part
        </button>

        <button
          onClick={() => {
            setIsOpen(true);
            setIsLogin(false);
          }}
        >
          Open Registration Part
        </button>
      </div>

      {isOpen && (
        <div className="overlay">
          <div className="modal">

            {isLogin && (
              <>
                <h2>Login</h2>
                <input type="text" placeholder="Username" /><br></br>
                <input type="password" placeholder="Password" />

                
              </>
            )}

            {!isLogin && (
              <>
                <h2>Registration</h2>
                <input type="text" placeholder="Full Name" /><br></br>
                <input type="email" placeholder="Email" /><br></br>
                <input type="text" placeholder="Username" /><br></br>
                <input type="password" placeholder="Password" />
              </>
            )}

  <div className="actions">
  <button onClick={() => setIsOpen(false)}>Cancel</button>
  <button>{isLogin ? "Login" : "Register"}</button>
</div>

          </div>
        </div>
      )}
    </>
  );
}

export default App;