import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import LoginForm from "./components/LoginForm/LoginForm";

function App() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <LoginForm />
    </div>
  );
}

export default App;
