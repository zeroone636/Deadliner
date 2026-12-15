import { useApiList } from "../../api/useApiList";
import { useState } from "react";
import "./notification.css";
import lightning from '../img/lightning.svg'
import calendar from '../img/calendar.svg'
import setting from '../img/setting.svg'
import coolicon from '../img/coolicon.svg'
import folder from '../img/folder.svg'
import search from '../img/search-normal.svg'
import notifications from '../img/notification_outline_dot.svg'
import plus from '../img/plus.svg'
import file from '../img/file.svg'
import house from '../img/house.svg'
import clock from '../img/clock.svg'
import Profile from "./profile";

export default function Notification({ onBack, accountMenu, onSettings, onCalendar, onAdd }) {
  const [nav, setNav] = useState("reminders");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const { items: reminders, loading, error } = useApiList("/api/notifications", "notifications");

  const filteredReminders = reminders.filter(item =>
    item.title.toLowerCase().includes(searchText.toLowerCase())
  )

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
            onClick={() => { setNav("catalog"); setMenuOpen(false); if (onBack) onBack(); }}
          >
            <img src={folder} alt="иконка папки" />
            Каталог
          </button>

          <button
            className={`cats__item ${nav === "reminders" ? "is-active" : ""}`}
            onClick={() => { setNav("reminders"); setMenuOpen(false); }}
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

        <div className="promo">
          <img className="promo__bolt" src={lightning} alt="Картинка молнии" />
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
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <img src={search} alt="картинка поиска" />
          </label>

          <div className="topbar__right">
            <button className="bell" aria-label="Уведомления">
              <img src={notifications} alt="картинка уведомлений" />
              <span className="bell__dot" />
            </button>
            {accountMenu}
          </div>
        </header>

        <main className="content">
          <div className="nt__head">
            <img className="nt__headIcon" src={coolicon} alt="иконка напоминаний" />
            <h1 className="nt__title">Напоминания</h1>
          </div>

          <div className="nt__body">
            {loading && <p role="status">Загрузка…</p>}
            {error && <p role="alert">{error}</p>}
            <div className="nt__list">
              {filteredReminders.map(item => (
                <article className="nt__card" key={item.id}>
                  <div className="nt__icon">
                    <img src={file} alt="" />
                  </div>

                  <div className="nt__info">
                    <h3>{item.title}</h3>
                    <p>{item.message}</p>
                  </div>

                  <div className="nt__deadline">
                    {new Date(item.scheduled_for).toLocaleString("ru-RU")}
                  </div>

                  <span className="nt__arrow">›</span>
                </article>
              ))}

              {!loading && !error && filteredReminders.length === 0 && (
                <p className="nt__empty">Ничего не найдено</p>
              )}
            </div>

            <button className="nt__add" onClick={onAdd}>
              <img src={plus} alt="иконка плюса" />
              <span>Добавить напоминание</span>
            </button>
          </div>
        </main>
      </div>
    </div>
  )
}
