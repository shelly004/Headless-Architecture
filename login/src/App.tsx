import { useState } from "react";
import { auth } from "./auth/authManager";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const login = async () => {
    try {
      const data = await auth.emailPassword.login(email, password);
      auth.saveToken(data.token);
      setMsg("Logged in successfully!");
    } catch (e: any) {
      setMsg(e.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <br />

      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <br />

      <button onClick={login}>Login</button>

      <p>{msg}</p>
    </div>
  );
}

export default App;
