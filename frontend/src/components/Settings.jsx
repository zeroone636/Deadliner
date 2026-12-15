import { api } from "../../api/axios";
import { useState } from "react";
import "../index.css";
import "./settings.css";

import setting from "../img/setting.svg";
import search from "../img/search-normal.svg";
import notifications from "../img/notification_outline_dot.svg";
import { Sidebar } from "./Sidebar";

export default function Settings({
  accountMenu,
  onCatalog,
  onNotification,
  onCalendar,
  onSettings,
}) {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordNotice, setPasswordNotice] = useState("");
  const [changingPassword, setChangingPassword] = useState(false);

  function closePasswordModal() {
    if (changingPassword) return;

    setShowPasswordModal(false);
    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordError("");
  }

  async function handlePasswordChange(event) {
    event.preventDefault();
    setPasswordError("");
    setPasswordNotice("");

    if (!oldPassword || !newPassword || !confirmPassword) {
      setPasswordError("Заполните все поля.");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError("Новый пароль должен содержать не менее 8 символов.");
      return;
    }

    if (newPassword.length > 72) {
      setPasswordError("Новый пароль слишком длинный.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("Новые пароли не совпадают.");
      return;
    }

    if (oldPassword === newPassword) {
      setPasswordError("Новый пароль должен отличаться от старого.");
      return;
    }

    setChangingPassword(true);

    try {
      const { data } = await api.post("/api/users/change-password", {
        oldPassword,
        newPassword,
      });

      setPasswordNotice(data.message || "Пароль успешно изменён.");
      setShowPasswordModal(false);
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      setPasswordError(
        error.response?.data?.message ||
          "Не удалось изменить пароль. Попробуйте ещё раз.",
      );
    } finally {
      setChangingPassword(false);
    }
  }

  return (
    <div className="app">
      <Sidebar
        onCatalog={onCatalog}
        onCalendar={onCalendar}
        onNotification={onNotification}
        onSettings={onSettings}
      />
      <div className="main">
        <header className="topbar">
          <label className="search">
            <input
              type="search"
              placeholder="Поиск документов..."
              aria-label="Поиск документов"
            />
            <img src={search} alt="" />
          </label>
          <div className="topbar__right">
            <button
              className="bell"
              type="button"
              aria-label="Уведомления"
              onClick={onNotification}
            >
              <img src={notifications} alt="" />
              <span className="bell__dot" />
            </button>
            {accountMenu}
          </div>
        </header>

        <main className="content">
          <div className="content__head st__head">
            <div className="st__heading">
              <img className="st__headingIcon" src={setting} alt="" />
              <div>
                <h1 className="classPage">Настройки</h1>
                <p className="subtitle">
                  Управление уведомлениями и безопасностью аккаунта
                </p>
              </div>
            </div>
          </div>

          <section className="st__settingsList">
            <div className="st__card st__passwordRow">
              <div className="st__rowText">
                <strong>Безопасность аккаунта</strong>
                <span>Изменение пароля для входа в аккаунт</span>
              </div>
              <button
                className="st__passwordButton"
                type="button"
                onClick={() => {
                  setPasswordNotice("");
                  setPasswordError("");
                  setShowPasswordModal(true);
                }}
              >
                Изменить пароль
              </button>
            </div>

            <section className="st__card st__notificationRow">
              <div className="st__rowText">
                <strong>Уведомления</strong>
                <span>Получать уведомления о скором окончании сроков</span>
              </div>
              <button
                className={`st__toggle ${notificationsEnabled ? "is-on" : ""}`}
                type="button"
                role="switch"
                aria-checked={notificationsEnabled}
                aria-label="Уведомления о сроках"
                onClick={() => setNotificationsEnabled(!notificationsEnabled)}
              >
                <span></span>
              </button>
            </section>
          </section>

          {passwordNotice && (
            <p className="st__success" role="status">
              {passwordNotice}
            </p>
          )}
        </main>
      </div>

      {showPasswordModal && (
        <div className="st__modalBackdrop" onClick={closePasswordModal}>
          <section
            className="st__modal st__passwordModal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="st-password-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="st__modalClose"
              type="button"
              aria-label="Закрыть окно"
              onClick={closePasswordModal}
              disabled={changingPassword}
            >
              ×
            </button>

            <h2 id="st-password-title">Изменить пароль</h2>
            <p>Для смены пароля сначала введите текущий пароль.</p>

            <form className="st__passwordForm" onSubmit={handlePasswordChange}>
              <label className="st__field">
                <span>Старый пароль</span>
                <input
                  type="password"
                  autoComplete="current-password"
                  value={oldPassword}
                  onChange={(event) => setOldPassword(event.target.value)}
                  placeholder="Введите старый пароль"
                  required
                />
              </label>

              <label className="st__field">
                <span>Новый пароль</span>
                <input
                  type="password"
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  placeholder="Минимум 8 символов"
                  minLength={8}
                  maxLength={72}
                  required
                />
              </label>

              <label className="st__field">
                <span>Подтвердите новый пароль</span>
                <input
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder="Повторите новый пароль"
                  minLength={8}
                  maxLength={72}
                  required
                />
              </label>

              {passwordError && (
                <p className="st__formError" role="alert">
                  {passwordError}
                </p>
              )}

              <div className="st__modalActions">
                <button
                  className="st__cancel"
                  type="button"
                  onClick={closePasswordModal}
                  disabled={changingPassword}
                >
                  Отмена
                </button>
                <button
                  className="st__confirm"
                  type="submit"
                  disabled={changingPassword}
                >
                  {changingPassword ? "Сохранение…" : "Сохранить пароль"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
