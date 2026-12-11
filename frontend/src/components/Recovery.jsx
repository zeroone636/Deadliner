import { useState } from "react";
import "./recovery.css";
import loginIcon from "../img/login.svg";

export default function Login({ onRegisterNavigate, onLoginNavigate }) {
  const [loginOrEmail, setLoginOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    onLogin?.({
      username: loginOrEmail.trim(),
    });
  };

  return (
    <div className="lg__page">
      <div className="lg__logo">DeadLiner</div>

      <main className="lg__center">
        <div className="lg__wrapper">
          <div className="lg__head">
            <h1 className="lg__title">Восстановить пароль</h1>
            <img
              className="lg__headIcon"
              src={loginIcon}
              alt="иконка входа"
            />
          </div>

          <form onSubmit={handleSubmit}>
            <section className="lg__card">
                Чтобы получить код подтверждения, введите ваш логин или почту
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
              <div className="lg__links">
                <div className="lg__prompt">
                  У вас нету аккаунта?{" "}
                  <button
                    type="button"
                    className="lg__link lg__link--register"
                    onClick={onRegisterNavigate}
                  >
                    Зарегистрироваться.
                  </button>
                </div>
                <div className="rg__loginPrompt lg__prompt">
                Вспомнили пароль от аккаунта?{" "}
                <button
                  type="button"
                  className="rg__loginLink"
                  onClick={onLoginNavigate}
                >
                  Войти.
                </button>
              </div>
              </div>
            </section>
            

            <div className="lg__actions">
              <button type="submit" className="lg__btnRecovery">
                Далее
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}