import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login, register } from "../api";

function AuthForm({ mode }) {
  const isRegister = mode === "register";
  const navigate = useNavigate();
  const [form, setForm] = useState({ full_name: "", email: "", password: "", role: "client" });
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    try {
      await (isRegister ? register(form) : login(form));
      navigate("/bookings");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="auth-page">
      <img src={isRegister ? "/images/register.jpg" : "/images/login.jpg"} alt="" />
      <form className="panel auth" onSubmit={submit}>
      <h1>{isRegister ? "Регистрация" : "Вход"}</h1>
      {isRegister && <input name="full_name" placeholder="Имя и фамилия" value={form.full_name} onChange={change} required />}
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required />
      <input name="password" type="password" placeholder="Пароль (от 8 символов)" value={form.password} onChange={change} required />
      {isRegister && (
        <select name="role" value={form.role} onChange={change}>
          <option value="client">Я клиент</option>
          <option value="master">Я мастер</option>
        </select>
      )}
      {error && <p className="error">{error}</p>}
      <button className="btn">{isRegister ? "Зарегистрироваться" : "Войти"}</button>
      {isRegister
        ? <p>Уже есть аккаунт? <Link to="/login">Войти</Link></p>
        : <p>Нет аккаунта? <Link to="/register">Регистрация</Link></p>}
      </form>
    </div>
  );
}

export const Login = () => <AuthForm mode="login" />;
export const Register = () => <AuthForm mode="register" />;
