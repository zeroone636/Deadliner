import { useState } from "react";
import "./login.css";
import loginIcon from "../img/login.svg";
import { api } from "../../api/axios";

export default function Login({ onRegisterNavigate, onLogin }) {
  const [loginOrEmail, setLoginOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setError("");
    try {
      const { data } = await api.post("/api/users/login", { username: loginOrEmail.trim(), password });
      onLogin?.(data.user);
    } catch (err) {
      setError(err.response?.data?.message ?? "Не удалось связаться с сервером");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="lg__page">
      <div className="lg__logo">DeadLiner</div>

      <main className="lg__center">
        <div className="lg__wrapper">
          <div className="lg__head">
            <h1 className="lg__title">Войти</h1>
            <img className="lg__headIcon" src={loginIcon} alt="иконка входа" />
          </div>

          <form onSubmit={handleSubmit}>
            <section className="lg__card">
              <div className="lg__field">
                <label className="lg__label" htmlFor="lg-login">
                  Логин / email
                </label>
                <input
                  id="lg-login"
                  className="lg__input"
                  type="text"
                  placeholder="Введите ваш логин / email"
                  value={loginOrEmail}
                  onChange={(e) => setLoginOrEmail(e.target.value)}
                  required
                />
              </div>

              <div className="lg__field">
                <label className="lg__label" htmlFor="lg-password">
                  Пароль
                </label>
                <div className="lg__passwordBox">
                  <input
                    id="lg-password"
                    className="lg__input lg__inputPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="Введите ваш пароль"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="lg__toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Скрыть" : "Показать"}
                  </button>
                </div>
              </div>

              <div className="lg__links">
                {/* <div className="lg__prompt">
                  Забыли пароль?{" "}
                  <button
                    type="button"
                    className="lg__link lg__link--reset"
                    // onClick={() => onNavigate?.("reset-password")}
                  >
                    Восстановить
                  </button>
                </div> */}

                <div className="lg__prompt">
                  У вас нету аккаунта?
                  <button
                    type="button"
                    className="lg__link lg__link--register"
                    onClick={onRegisterNavigate}
                  >
                    Зарегистрироваться.
                  </button>
                </div>
              </div>
            </section>

            <div className="lg__actions">
              <button type="submit" disabled={saving} className="lg__btnLogin">
                Войти
              </button>
            </div>
            {error && <p role="alert">{error}</p>}
          </form>
        </div>
      </main>
    </div>
  );
}
