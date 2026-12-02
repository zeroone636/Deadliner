import React, { useState } from "react";
import "./profile.css";
import lightning from '../img/lightning.svg'
import folder from '../img/folder.svg'
import calendar from '../img/calendar.svg'
import setting from '../img/setting.svg'
import coolicon from '../img/coolicon.svg'
import user from '../img/user.svg'
import search from '../img/search-normal.svg'
import notifications from '../img/notification_outline_dot.svg'
import plus from '../img/plus.svg'

function Profile() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [nav, setNav] = useState("settings");
    const [query, setQuery] = useState("");
    const handleLogout = () => {
        console.log("Выход из аккаунта");
    };

    const handleAvatarChange = () => {
        console.log("Изменить аватар");
    };

    return (
    <div className="app">
      {/* Боковое меню */}
      <aside className={`sidebar ${menuOpen ? "is-open" : ""}`}>
              <div className="sidebar__top">
                <div className="logo">DeadLiner</div>
                <button
                  className="burger"
                  aria-label="Меню"
                  onClick={() => setMenuOpen(!menuOpen)}
                >
                  <span></span>
                  <span></span>
                  <span></span>
                </button>
              </div>
      
              <nav className="nav">
                <button
                  className={`cats__item ${nav === "catalog" ? "is-active" : ""}`}
                  onClick={() => { setNav("catalog"); setMenuOpen(false); }}
                >
                  <img src={folder} alt="иконка папки" />
                  Каталог
                </button>
      
                <button
                  className={`cats__item ${nav === "reminders" ? "is-active" : ""}`}
                  onClick={onNotifications}
                >
                  <img src={coolicon} alt="иконка напоминаний" />
                  Напоминания
                </button>
      
                <button
                  className={`cats__item ${nav === "calendar" ? "is-active" : ""}`}
                  onClick={() => { setNav("calendar"); setMenuOpen(false); }}
                >
                  <img src={calendar} alt="иконка календаря" />
                  Календарь
                </button>
      
                <button
                  className={`cats__item ${nav === "settings" ? "is-active" : ""}`}
                  onClick={() => { setNav("settings"); setMenuOpen(false); }}
                >
                  <img src={setting} alt="иконка настроек" />
                  Настройки
                </button>
              </nav>
      
              <div className="promo">
                <img className="promo__bolt" src={lightning} alt="Картиинка молнии" />
                <span className="promo__muted">Следите за сроками</span>
                <strong>И будьте спокойны</strong>
              </div>
            </aside>

      {/* Основная часть */}
      <main className="main">
        <header className="topbar">
                  <label className="search">
                    <input
                      type="search"
                      placeholder="Поиск документов..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                    <img src={search} alt="картинка поиска" />
                  </label>
        
                  <div className="topbar__right">
                    <button className="AddDocument" aria-label="добавление документа" onClick={onAdd}>
                      <span className="AddDocument__dot">
                        <img src={plus} alt="картинка плюса" />
                      </span>
                    </button>
                    <button className="bell" onClick={onNotifications} aria-label="Уведомления">
                      <img src={notifications} alt="картинка уведомлений" />
                      <span className="bell__dot" />
                    </button>
                    {currentUser ? (
                      <>
                        {currentUser.username}
                        <button
                          type="button"
                          onClick={onLogout}
                          disabled={loggingOut}
                        >
                          {loggingOut ? "Выходим…" : "Выйти"}
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        className="avatar"
                        aria-label="Войти в аккаунт"
                        onClick={onRegister}
                      >
                        <span className="avatar__circle">
                          <img src={user} alt="" />
                        </span>
                      </button>
                    )}
                  </div>
                </header>

        {/* Заголовок */}
        <section className="page-heading">
          <div>
            <h1>Профиль</h1>
          </div>
        </section>

        {/* Информация аккаунта */}
        <section className="settings-content">

          <div className="profile-card">
            <img className="profile-avatar" src={user} alt="Аватар" />

            <button
              className="avatar-button"
              onClick={handleAvatarChange}
            >
              Изменить аватар
            </button>
          </div>

          <div className="account-card">
            <div className="field">
              <label>Логин</label>
              <input
                type="text"
              />
            </div>

            <div className="field">
              <label>Email</label>
              <input
                type="email"
              />
            </div>
          </div>

        </section>
        <section className="bottom-actions">
          <button
            className="logout-button"
            onClick={handleLogout}
          >
            Выйти из аккаунта
          </button>
        </section>

      </main>
    </div>
  );
}

export default Profile;
