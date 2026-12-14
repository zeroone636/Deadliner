import { api } from "../../api/axios";
import { useState } from "react";
import "./registration.css";
import loginIcon from "../img/login.svg";

export default function Registration({ onLoginNavigate, onRegister }) {
  const [login, setLogin] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleRegister(event) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setError("");
    try {
      const { data } = await api.post("/api/users/register", { username: login.trim(), email: email.trim(), password });
      onRegister?.(data.user);
    } catch (err) {
      setError(err.response?.data?.message ?? "Не удалось связаться с сервером");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="rg__page">
      <div className="rg__logo">DeadLiner</div>

      <main className="rg__center">
        <div className="rg__wrapper">
          <div className="rg__head">
            <h1 className="rg__title">Регистрация</h1>
            <img
              className="rg__headIcon"
              src={loginIcon}
              alt="иконка входа"
            />
          </div>

          <form onSubmit={handleRegister}>
            <section className="rg__card">
              <div className="rg__field">
                <label className="rg__label" htmlFor="rg-login">
                  Логин
                </label>
                <input
                  id="rg-login"
                  className="rg__input"
                  type="text"
                  placeholder="Придумайте ваш логин"
                  value={login}
                  onChange={(e) => setLogin(e.target.value)}
                  required
                />
              </div>

              <div className="rg__field">
                <label className="rg__label" htmlFor="rg-email">
                  Email
                </label>
                <input
                  id="rg-email"
                  className="rg__input"
                  type="email"
                  placeholder="Введите вашу почту"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="rg__field">
                <label className="rg__label" htmlFor="rg-password">
                  Пароль
                </label>
                <div className="rg__passwordBox">
                  <input
                    id="rg-password"
                    className="rg__input rg__inputPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="Придумайте ваш пароль"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="rg__toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Скрыть" : "Показать"}
                  </button>
                </div>
              </div>

              <div className="rg__loginPrompt">
                У вас есть аккаунт?{" "}
                <button
                  type="button"
                  className="rg__loginLink"
                  onClick={onLoginNavigate}
                >
                  Войти.
                </button>
              </div>
            </section>

            <div className="rg__actions">
              <button type="submit" disabled={saving} className="rg__btnRegister">
                Зарегистрироваться
              </button>
            </div>
            {error && <p role="alert">{error}</p>}
          </form>
        </div>
      </main>
    </div>
  );
}