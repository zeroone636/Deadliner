import { useState } from "react";
import "./registration.css";
import loginIcon from "../img/login.svg";

export default function Registration({
  onNavigate,
  onRegister,
  onLogin,
  onNotification,
  onCalendar,
  onSettings,
}) {
  const [nav, setNav] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const [login, setLogin] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = (event) => {
    event.preventDefault();

    onRegister?.({
      username: login.trim(),
      email: email.trim(),
    });
  };

  return (
    <div className="rg__page">
      <div className="rg__logo">DeadLiner</div>

      <nav className="nav">
        <button
          className={`cats__item ${nav === "catalog" ? "is-active" : ""}`}
          onClick={() => goTo("catalog")}
        >
          <img src={folder} alt="иконка папки" />
          Каталог
        </button>

        <button
          className={`cats__item ${nav === "reminders" ? "is-active" : ""}`}
          onClick={onNotification}
        >
          <img src={coolicon} alt="иконка напоминаний" />
          Напоминания
        </button>

        <button
          className={`cats__item ${nav === "calendar" ? "is-active" : ""}`}
          onClick={onCalendar}
        >
          <img src={calendar} alt="иконка календаря" />
          Календарь
        </button>

        <button
          className={`cats__item ${nav === "settings" ? "is-active" : ""}`}
          onClick={onSettings}
        >
          <img src={setting} alt="иконка настроек" />
          Настройки
        </button>
      </nav>

      <button
        className={`cats__item ${nav === "settings" ? "is-active" : ""}`}
        onClick={onSettings}
      >
        <img src={setting} alt="иконка настроек" />
        Настройки
      </button>
      <aside>
        <div className="promo">
          <img className="promo__bolt" src={lightning} alt="Картинка молнии" />
          <span className="promo__muted">Следите за сроками</span>
          <strong>И будьте спокойны</strong>
        </div>
      </aside>

      <div className="main">
        <header className="topbar1">
          <div className="topbar__right">
            <button
              className="bell"
              onClick={onNotification}
              aria-label="Уведомления"
            >
              <img src={notifications} alt="картинка уведомлений" />
              <span className="bell__dot" />
            </button>
            <button className="avatar" aria-label="Профиль">
              <span className="avatar__circle">
                <img src={user} alt="картинка пользователя" />
              </span>
            </button>
          </div>
        </header>

        <main className="content">
          <div className="rg__head">
            <h1 className="rg__title">Регистрация</h1>
            <img className="rg__headIcon" src={loginIcon} alt="иконка входа" />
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
                  onClick={() => onNavigate?.("login")}
                >
                  Войти.
                </button>
              </div>
            </section>

            <div className="rg__actions">
              <button type="submit" className="rg__btnRegister">
                Зарегистрироваться
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
