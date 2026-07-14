import { useState } from "react";
import "./index.css";

type FormDataInpur = {
  username: string;
  password: string;
};

function LoginForm() {
  const [formData, setFormData] = useState<FormDataInpur>({
    username: "",
    password: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(() =>
      e.target.ariaLabel === "username"
        ? { ...formData, username: e.target.value }
        : { ...formData, password: e.target.value },
    );
  };
  return (
    <form>
      <h2>Login Form</h2>
      <label htmlFor="username">username</label>
      <input
        type="text"
        value={formData.username}
        onChange={handleInputChange}
        aria-label="username"
        id="username"
      />
      <label htmlFor="password">password</label>
      <input
        type="password"
        value={formData.password}
        onChange={handleInputChange}
        aria-label="password"
        id="password"
      />
      <button type="submit">Login</button>
    </form>
  );
}

export default LoginForm;
