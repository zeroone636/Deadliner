import { useState } from "react";
import "./guarantee.css";
import lightning from "../img/lightning.svg";
import folder from "../img/folder.svg";
import calendar from "../img/calendar.svg";
import setting from "../img/setting.svg";
import coolicon from "../img/coolicon.svg";
import notification from "../img/notification_outline_dot.svg";
import search from "../img/search-normal.svg";
import plus from "../img/plus.svg";
import user from "../img/user.svg";
import file from "../img/file.svg"

const MOCK_DOCS = [
  {
    id: 1,
    title: "Гарантия на телефон",
    description: "Гарантийный талон на телефон.",
    createdAt: "16.11.2026",
    expiresAt: "16.11.2027",
  },
  {
    id: 2,
    title: "Гарантия на телефон",
    description: "Гарантийный талон на телефон.",
    createdAt: "16.11.2026",
    expiresAt: "16.11.2027",
  },
  {
    id: 3,
    title: "Гарантия на телефон",
    description: "Гарантийный талон на телефон.",
    createdAt: "16.11.2026",
    expiresAt: "16.11.2027",
  },
];

export default function Catalog({
  onAdd,
  onRegister,
  onNotification,
  user: currentUser,
  loggingOut,
  onLogout,
  authError,
  onCalendar,
  onSettings,
}) {
  const [nav, setNav] = useState("catalog");
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredDocs = MOCK_DOCS.filter(
    (doc) =>
      doc.title.toLowerCase().includes(query.toLowerCase()) ||
      doc.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="app">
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
            onClick={() => {
              setNav("catalog");
              setMenuOpen(false);
            }}
          >
            <img src={folder} alt="иконка папки" /> Каталог
          </button>
          <button
            className={`cats__item ${nav === "reminders" ? "is-active" : ""}`}
            onClick={onNotification}
          >
            <img src={coolicon} alt="иконка напоминаний" /> Напоминания
          </button>
          <button
            className={`cats__item ${nav === "calendar" ? "is-active" : ""}`}
            onClick={onCalendar}
          >
            <img src={calendar} alt="иконка календаря" /> Календарь
          </button>
          <button
            className={`cats__item ${nav === "settings" ? "is-active" : ""}`}
            onClick={onSettings}
          >
            <img src={setting} alt="иконка настроек" /> Настройки
          </button>
        </nav>

        <div className="promo">
          <img className="promo__bolt" src={lightning} alt="Картиинка молнии" />
          <span className="promo__muted">Следите за сроками</span>
          <strong>И будьте спокойны</strong>
        </div>
      </aside>

      <div className="main">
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
            <button
              className="AddDocument"
              aria-label="добавление документа"
              onClick={onAdd}
            >
              <span className="AddDocument__dot">
                <img src={plus} alt="картинка плюса" />
              </span>
            </button>
            <button
              className="bell"
              onClick={onNotification}
              aria-label="Уведомления"
            >
              <img src={notification} alt="картинка уведомлений" />
              <span className="bell__dot" />
            </button>

            {currentUser ? (
              <>
                <span>{currentUser.username}</span>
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

        <main className="content">
          {authError && (
            <p role="alert" className="auth-error">
              {authError}
            </p>
          )}

          <div className="content__head">
            <div className="classPageAndSubtitle">
              <h1 className="classPage">Гарантии</h1>
              <p className="subtitle">
                Документы этой категории и сроки их завершения
              </p>
            </div>
          </div>

          <section className="docs-section">
            <div className="docs-section__header">
              <h2 className="docs-section__title">Документы категории</h2>
              <span className="docs-section__badge">
                {filteredDocs.length} документ
              </span>
            </div>

            <div className="docs-list">
              {filteredDocs.length > 0 ? (
                filteredDocs.map((doc) => (
                  <article key={doc.id} className="doc-card">
                    <div className="doc-card__head">
                      <span>Название</span>
                      <span>Описание</span>
                      <span>Дата создания</span>
                      <span>Дата завершения</span>
                    </div>

                    <div className="doc-card__body">
                      <div className="doc-name-wrap">
                       <img className="doc-icon" src={file} alt="" />
                        <span className="doc-title">{doc.title}</span>
                      </div>

                      <p className="doc-desc">{doc.description}</p>
                      <span className="doc-date">{doc.createdAt}</span>
                      <span className="doc-date">{doc.expiresAt}</span>
                    </div>
                  </article>
                ))
              ) : (
                <p className="empty">Документы не найдены</p>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}